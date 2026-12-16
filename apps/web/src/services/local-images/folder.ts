import { isLocalReference, normalizePath } from './path'

export function referenceKey(source: string) {
  let path = source.trim().replace(/^<(.+)>$/, '$1').split(/[?#]/, 1)[0]
  try { path = decodeURIComponent(path) }
  catch { /* Literal percent in a filename. */ }
  return path.replace(/\\/g, '/').normalize('NFC').replace(/^(?:\.{1,2}\/)+/, '')
}

// A separately selected image folder has no known Markdown parent.
export function indexImageFolder(files: File[]) {
  const index = new Map<string, File | null>()
  for (const file of files) {
    const path = normalizePath(file.webkitRelativePath || file.name)
    if (!path || !file.size || !(file.type.startsWith('image/') || /\.(?:png|jpe?g|webp|gif|bmp|svg|avif)$/i.test(path)))
      continue
    const parts = path.toLowerCase().split('/')
    while (parts.length) {
      const key = parts.join('/')
      index.set(key, index.has(key) ? null : file)
      parts.shift()
    }
  }
  return (source: string) => {
    if (!isLocalReference(source))
      return undefined
    const parts = referenceKey(source).toLowerCase().split('/')
    while (parts.length) {
      const key = parts.join('/')
      if (index.has(key))
        return index.get(key)
      parts.shift()
    }
    return undefined
  }
}
