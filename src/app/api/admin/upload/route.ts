import { NextRequest } from 'next/server'
import { randomUUID } from 'crypto'
import sharp from 'sharp'
import { adminError, adminJson, requireAdminSession } from '@/lib/admin-api'
import { getSupabaseAdmin, isSupabaseConfigured } from '@/lib/supabase'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const MAX_BYTES = 10 * 1024 * 1024 // 10MB
const ALLOWED_FORMATS = new Set(['jpeg', 'png', 'webp', 'gif'])
const UPLOAD_BUCKET = process.env.SUPABASE_STORAGE_BUCKET?.trim() || 'uploads'

function isBucketNotFoundError(error: { message?: string; statusCode?: string | number }) {
  const msg = (error.message || '').toLowerCase()
  return (
    msg.includes('bucket not found') ||
    msg.includes('does not exist') ||
    String(error.statusCode) === '404'
  )
}

async function uploadToSupabaseStorage(
  filename: string,
  buffer: Buffer,
  contentType: string
) {
  const supabase = getSupabaseAdmin()

  const attemptUpload = () =>
    supabase.storage.from(UPLOAD_BUCKET).upload(filename, buffer, {
      contentType,
      cacheControl: '31536000',
      upsert: false,
    })

  let { error } = await attemptUpload()

  if (error && isBucketNotFoundError(error)) {
    const { error: createErr } = await supabase.storage.createBucket(
      UPLOAD_BUCKET,
      {
        public: true,
        fileSizeLimit: MAX_BYTES,
        allowedMimeTypes: ['image/webp', 'image/gif', 'image/jpeg', 'image/png'],
      }
    )
    if (createErr && !createErr.message.toLowerCase().includes('already exists')) {
      throw createErr
    }
    const retry = await attemptUpload()
    error = retry.error
  }

  if (error) {
    throw error
  }

  const { data } = supabase.storage.from(UPLOAD_BUCKET).getPublicUrl(filename)
  if (!data?.publicUrl) {
    throw new Error('Failed to generate public URL for uploaded image')
  }

  return data.publicUrl
}

export async function GET() {
  const { response } = await requireAdminSession()
  if (response) return response

  if (!isSupabaseConfigured()) {
    return adminJson({ success: true, data: [] })
  }

  try {
    const supabase = getSupabaseAdmin()
    const { data, error } = await supabase.storage
      .from(UPLOAD_BUCKET)
      .list('', {
        limit: 60,
        sortBy: { column: 'created_at', order: 'desc' },
      })

    if (error) {
      if (isBucketNotFoundError(error)) {
        return adminJson({ success: true, data: [] })
      }
      throw error
    }

    const files = (data ?? [])
      .filter((item) => item.name && !item.name.startsWith('.') && item.id)
      .map((item) => {
        const { data: pub } = supabase.storage
          .from(UPLOAD_BUCKET)
          .getPublicUrl(item.name)
        return {
          name: item.name,
          url: pub?.publicUrl ?? '',
          size: Number((item.metadata as { size?: number } | null)?.size ?? 0),
          createdAt: item.created_at ?? null,
        }
      })
      .filter((f) => Boolean(f.url))

    return adminJson({ success: true, data: files })
  } catch (error) {
    console.error('Upload list error:', error)
    return adminError('Failed to list uploaded media', 500)
  }
}

export async function POST(req: NextRequest) {
  const { response } = await requireAdminSession()
  if (response) return response

  if (!isSupabaseConfigured()) {
    return adminError(
      'Storage is not configured. Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.',
      503
    )
  }

  try {
    const formData = await req.formData()
    const file = formData.get('file')

    if (!(file instanceof File)) {
      return adminError('No file provided', 400)
    }

    if (file.size === 0 || file.size > MAX_BYTES) {
      return adminError('Image must be between 1 byte and 10MB', 400)
    }

    const inputBuffer = Buffer.from(await file.arrayBuffer())

    // Inspect and re-encode via sharp to verify real image content, strip metadata/polyglots, and optimize size
    let metadata: Awaited<ReturnType<ReturnType<typeof sharp>['metadata']>>
    try {
      metadata = await sharp(inputBuffer, { limitInputPixels: 40_000_000 }).metadata()
    } catch {
      return adminError('Invalid or corrupted image file', 400)
    }

    if (!metadata.format || !ALLOWED_FORMATS.has(metadata.format)) {
      return adminError('Unsupported image format. Allowed: JPG, PNG, WebP, GIF.', 400)
    }

    const isAnimatedGif = metadata.format === 'gif' && (metadata.pages ?? 1) > 1
    const outputExt = isAnimatedGif ? 'gif' : 'webp'
    const contentType = isAnimatedGif ? 'image/gif' : 'image/webp'

    const outputBuffer = isAnimatedGif
      ? await sharp(inputBuffer, { animated: true, limitInputPixels: 40_000_000 })
          .gif()
          .toBuffer()
      : await sharp(inputBuffer, { limitInputPixels: 40_000_000 })
          .rotate()
          .resize({ width: 1920, height: 1920, fit: 'inside', withoutEnlargement: true })
          .webp({ quality: 84 })
          .toBuffer()

    const filename = `${randomUUID()}.${outputExt}`
    const publicUrl = await uploadToSupabaseStorage(filename, outputBuffer, contentType)
    const outMeta = await sharp(outputBuffer).metadata().catch(() => metadata)

    return adminJson({
      success: true,
      data: {
        url: publicUrl,
        width: outMeta.width ?? metadata.width ?? null,
        height: outMeta.height ?? metadata.height ?? null,
        size: outputBuffer.length,
      },
    })
  } catch (error) {
    console.error('Upload error:', error)
    const message =
      error instanceof Error && error.message
        ? `Upload failed: ${error.message}`
        : 'Upload failed'
    return adminError(message, 500)
  }
}
