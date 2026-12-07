import { NextRequest } from 'next/server'
import { randomUUID } from 'crypto'
import { writeFile, mkdir } from 'fs/promises'
import { join, resolve, sep } from 'path'
import sharp from 'sharp'
import { adminError, adminJson, requireAdminSession } from '@/lib/admin-api'

const MAX_BYTES = 5 * 1024 * 1024 // 5MB
const ALLOWED_FORMATS = new Set(['jpeg', 'png', 'webp', 'gif'])

export async function POST(req: NextRequest) {
  const { response } = await requireAdminSession()
  if (response) return response

  try {
    const formData = await req.formData()
    const file = formData.get('file')

    if (!(file instanceof File)) {
      return adminError('No file provided', 400)
    }

    if (file.size === 0 || file.size > MAX_BYTES) {
      return adminError('Image must be between 1 byte and 5MB', 400)
    }

    const inputBuffer = Buffer.from(await file.arrayBuffer())

    // Inspect and re-encode via sharp to verify real image content, strip metadata/polyglots, and optimize size
    let metadata: sharp.Metadata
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
    const uploadDir = resolve(process.cwd(), 'public', 'uploads')
    const targetPath = resolve(join(uploadDir, filename))

    if (!targetPath.startsWith(uploadDir + sep)) {
      return adminError('Invalid upload path', 400)
    }

    await mkdir(uploadDir, { recursive: true })
    await writeFile(targetPath, outputBuffer)

    return adminJson({
      success: true,
      data: {
        url: `/uploads/${filename}`,
        width: metadata.width ?? null,
        height: metadata.height ?? null,
        size: outputBuffer.length,
      },
    })
  } catch (error) {
    console.error('Upload error:', error)
    return adminError('Upload failed', 500)
  }
}
