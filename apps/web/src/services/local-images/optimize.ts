const MiB = 1024 * 1024
export const optimizationThreshold = 32 * MiB

// APNG declares acTL before the first IDAT. Leave unknown PNGs untouched.
async function isStaticPng(file: File) {
  const view = new DataView(await file.slice(0, 65536).arrayBuffer())
  if (view.byteLength < 8 || view.getUint32(0) !== 0x89504E47)
    return false
  for (let pos = 8; pos + 8 <= view.byteLength; pos += 12 + view.getUint32(pos)) {
    const type = view.getUint32(pos + 4)
    if (type === 0x6163544C)
      return false
    if (type === 0x49444154)
      return true
  }
  return false
}

export async function smallerCopy(image: HTMLImageElement, file: File, mime: string, budget: number) {
  if (file.size <= budget || (mime !== 'image/jpeg' && mime !== 'image/png'))
    return
  if (mime === 'image/png' && !await isStaticPng(file))
    return

  const canvas = document.createElement('canvas')
  const { naturalWidth: w, naturalHeight: h } = image
  const scale = Math.min(1, 1920 / w, 8192 / h, Math.sqrt(8000000 / (w * h)))
  canvas.width = Math.max(1, Math.round(w * scale))
  canvas.height = Math.max(1, Math.round(h * scale))
  try {
    const ctx = canvas.getContext('2d')
    if (!ctx)
      return
    ctx.imageSmoothingQuality = 'high'
    ctx.drawImage(image, 0, 0, canvas.width, canvas.height)
    const transparent = mime === 'image/png' && ctx.getImageData(0, 0, canvas.width, canvas.height).data.some((v, i) => i % 4 === 3 && v !== 255)
    const type = transparent ? 'image/png' : 'image/jpeg'
    const blob = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, type, 0.92))
    return blob && blob.size < file.size ? blob : undefined
  }
  finally {
    canvas.width = canvas.height = 0
  }
}
