/** Resolve a relative Markdown image path within the user-selected folder. */
export function normalizePath(value: string): string | null {
  const parts: string[] = []
  for (const segment of value.replace(/\\/g, '/').split('/')) {
    if (!segment || segment === '.')
      continue
    if (segment === '..') {
      if (!parts.length)
        return null
      parts.pop()
    }
    else {
      parts.push(segment.normalize('NFC'))
    }
  }
  return parts.join('/') || null
}

export function isLocalReference(value: string): boolean {
  const path = value.trim()
  return /^[a-z]:[\\/]/i.test(path) || (!!path && !/^(?:[a-z][a-z\d+.-]*:|[/\\#])/i.test(path))
}

export function resolveRelativePath(markdownPath: string, reference: string): string | null {
  if (!isLocalReference(reference))
    return null
  const raw = reference.trim().split(/[?#]/, 1)[0]
  let decoded: string
  try { decoded = decodeURIComponent(raw) }
  catch { decoded = raw }
  if (!isLocalReference(decoded) || /\p{Cc}/u.test(decoded))
    return null
  const base = markdownPath.replace(/\\/g, '/').split('/').slice(0, -1).join('/')
  if (/^[a-z]:[\\/]/i.test(decoded)) {
    const parts = decoded.replace(/\\/g, '/').split('/')
    const rootName = markdownPath.split('/')[0]
    const index = parts.indexOf(rootName)
    if (index < 1 || index !== parts.lastIndexOf(rootName) || parts.includes('..'))
      return null
    return normalizePath(parts.slice(index).join('/'))
  }
  const path = normalizePath(`${base}/${decoded}`)
  // webkitRelativePath includes the selected root: forbid escaping it.
  const root = markdownPath.split('/')[0].normalize('NFC')
  return path && path.startsWith(`${root}/`) ? path : null
}

export const IMAGE_TYPES: Record<string, string> = {
  png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif', webp: 'image/webp',
}
export function imageMime(path: string): string | undefined {
  const ext = path.split('.').pop()?.toLowerCase() ?? ''
  return Object.keys(IMAGE_TYPES).includes(ext) ? IMAGE_TYPES[ext] : undefined
}
