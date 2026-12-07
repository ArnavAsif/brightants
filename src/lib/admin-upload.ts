const MAX_INPUT_BYTES = 10 * 1024 * 1024 // 10MB
// Stay safely below Vercel's 4.5MB serverless function request payload limit
const PRECOMPRESS_THRESHOLD_BYTES = 3.5 * 1024 * 1024
const SERVERLESS_SAFE_MAX_BYTES = 4.2 * 1024 * 1024
const MAX_DIMENSION = 1920

function loadImageElement(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file)
    const img = new Image()
    img.onload = () => {
      URL.revokeObjectURL(objectUrl)
      resolve(img)
    }
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl)
      reject(new Error('Could not read image file'))
    }
    img.src = objectUrl
  })
}

async function compressForUpload(file: File): Promise<File> {
  // Preserve GIFs untouched so animated GIFs do not lose frames
  if (file.type === 'image/gif' || file.size <= PRECOMPRESS_THRESHOLD_BYTES) {
    return file
  }

  if (typeof document === 'undefined') {
    return file
  }

  try {
    const img = await loadImageElement(file)
    const scale = Math.min(
      1,
      MAX_DIMENSION / Math.max(img.naturalWidth || 1, img.naturalHeight || 1)
    )
    const width = Math.max(1, Math.round(img.naturalWidth * scale))
    const height = Math.max(1, Math.round(img.naturalHeight * scale))

    const canvas = document.createElement('canvas')
    canvas.width = width
    canvas.height = height
    const ctx = canvas.getContext('2d')
    if (!ctx) return file

    ctx.drawImage(img, 0, 0, width, height)

    const blob =
      (await new Promise<Blob | null>((resolve) =>
        canvas.toBlob(resolve, 'image/webp', 0.86)
      )) ||
      (await new Promise<Blob | null>((resolve) =>
        canvas.toBlob(resolve, 'image/jpeg', 0.86)
      ))

    if (!blob || blob.size >= file.size) {
      return file
    }

    const ext = blob.type === 'image/webp' ? 'webp' : 'jpg'
    const baseName = file.name.replace(/\.[^.]+$/, '') || 'upload'
    return new File([blob], `${baseName}.${ext}`, { type: blob.type })
  } catch {
    return file
  }
}

export async function uploadAdminImage(file: File): Promise<string> {
  if (file.size === 0 || file.size > MAX_INPUT_BYTES) {
    throw new Error('Image must be between 1 byte and 10MB')
  }

  const preparedFile = await compressForUpload(file)

  if (preparedFile.size > SERVERLESS_SAFE_MAX_BYTES) {
    throw new Error(
      'Image is too large for upload (max ~4MB after compression; animated GIFs must be under 4MB).'
    )
  }

  const formData = new FormData()
  formData.append('file', preparedFile)

  const res = await fetch('/api/admin/upload', {
    method: 'POST',
    body: formData,
  })

  if (res.status === 413) {
    throw new Error(
      'Image exceeds Vercel’s 4.5MB upload limit. Please use a smaller image.'
    )
  }

  let data: { data?: { url?: string }; error?: string } | null = null
  const contentType = res.headers.get('content-type') || ''
  if (contentType.includes('application/json')) {
    try {
      data = await res.json()
    } catch {
      data = null
    }
  }

  if (!res.ok || !data?.data?.url) {
    throw new Error(data?.error || `Upload failed (HTTP ${res.status})`)
  }

  return data.data.url
}
