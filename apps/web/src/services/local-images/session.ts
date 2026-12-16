import { reactive } from 'vue'
import { referenceKey } from './folder'
import { optimizationThreshold, smallerCopy } from './optimize'
import { imageMime, isLocalReference, normalizePath, resolveRelativePath } from './path'

export interface LocalImageReport { pending: number, failed: string[], matched: number, missing: string[] }
interface Asset { file: File, mime: string, url?: string }
interface Session { markdownPath: string, files: Map<string, Asset>, revision: number }
const sessions = new Map<string, Session>()
let revision = 0

export function removeLocalImageSession(postId: string) {
  const session = sessions.get(postId)
  if (!session)
    return
  for (const asset of session.files.values()) {
    if (asset.url)
      URL.revokeObjectURL(asset.url)
  }
  sessions.delete(postId)
}
export function pruneLocalImageSessions(postIds: string[]) {
  for (const id of sessions.keys()) {
    if (!postIds.includes(id))
      removeLocalImageSession(id)
  }
}
export function registerLocalImageSession(postId: string, markdownPath: string, files: File[]) {
  const index = new Map<string, Asset>()
  const ambiguous = new Set<string>()
  for (const file of files) {
    const path = normalizePath(file.webkitRelativePath)
    const mime = path && imageMime(path)
    if (!path || !mime || !file.size)
      continue
    if (index.has(path)) { index.delete(path); ambiguous.add(path) }
    if (!ambiguous.has(path))
      index.set(path, { file, mime })
  }
  removeLocalImageSession(postId)
  sessions.set(postId, { markdownPath, files: index, revision: ++revision })
}
export function registerSelectedImages(postId: string, entries: [string, File][]) {
  const files = new Map<string, Asset>()
  for (const [key, file] of entries) {
    const mime = imageMime(file.name)
    if (mime)
      files.set(key, { file, mime })
  }
  removeLocalImageSession(postId)
  sessions.set(postId, { markdownPath: '', files, revision: ++revision })
}

export function localImageRevision(postId: string) {
  return sessions.get(postId)?.revision ?? 0
}
export function applyLocalImages(html: string, postId: string): { html: string, report: LocalImageReport | null } {
  const session = sessions.get(postId)
  if (!session)
    return { html, report: null }
  // Operate on sanitized rendered HTML, not Markdown regexes or global URL policy.
  const template = document.createElement('template')
  template.innerHTML = html
  const report = reactive<LocalImageReport>({ pending: 0, failed: [], matched: 0, missing: [] })
  template.content.querySelectorAll<HTMLImageElement>('img[src]').forEach((img) => {
    const source = img.getAttribute('src') ?? ''
    if (!isLocalReference(source))
      return
    const path = session.markdownPath ? resolveRelativePath(session.markdownPath, source) : referenceKey(source)
    const asset = path ? session.files.get(path) : undefined
    if (!asset) {
      report.missing.push(source + (!path ? '（路径无效或超出目录）' : '（未找到、路径重复、格式不支持或文件为空）'))
      // Do not issue accidental HTTP requests for unresolved local paths.
      img.removeAttribute('src')
      img.removeAttribute('srcset')
      return
    }
    asset.url ??= URL.createObjectURL(new Blob([asset.file], { type: asset.mime }))
    img.setAttribute('src', asset.url)
    img.removeAttribute('srcset')
    report.matched++
    report.pending++
    validateImage(asset.url).catch(() => report.failed.push(`${source}（解码失败）`)).finally(() => report.pending--)
  })
  return { html: template.innerHTML, report }
}
function dataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => typeof reader.result === 'string' ? resolve(reader.result) : reject(new Error('图片读取失败'))
    reader.onerror = () => reject(reader.error ?? new Error('图片读取失败'))
    reader.onabort = () => reject(new Error('图片读取取消'))
    reader.readAsDataURL(blob)
  })
}
async function validateImage(url: string) {
  const image = new Image()
  image.src = url
  await image.decode()
  return image
}
/** Work only on the clipboard clone; retain original GIF bytes rather than rasterizing. */
export async function inlineLocalImages(root: HTMLElement, postId: string) {
  const session = sessions.get(postId)
  if (!session)
    return
  const assets = new Map<string, Asset>()
  for (const asset of session.files.values()) {
    if (asset.url)
      assets.set(asset.url, asset)
  }
  const tasks = Array.from(root.querySelectorAll<HTMLImageElement>('img[src]')).flatMap((img) => {
    const asset = assets.get(img.getAttribute('src') ?? '')
    return asset ? [{ img, asset }] : []
  })
  const bytes = tasks.reduce((n, task) => n + task.asset.file.size, 0)
  const budget = bytes > optimizationThreshold ? 20 * 1024 * 1024 / tasks.length : Infinity
  const cache = new Map<Asset, { url: string, size: number }>()
  let total = 0
  for (const { img, asset } of tasks) {
    let entry = cache.get(asset)
    let blob: Blob | undefined
    if (!entry) {
      const image = await validateImage(asset.url!).catch(() => {
        throw new Error(`本地图片无法解码：${asset.file.name}`)
      })
      const smaller = await smallerCopy(image, asset.file, asset.mime, budget).catch(() => undefined)
      blob = smaller ?? new Blob([asset.file], { type: asset.mime })
    }
    total += entry?.size ?? blob!.size
    if (total > 96 * 1024 * 1024)
      throw new Error('优化后图片仍超过 96 MiB，请拆分文章或缩小大图后再复制')
    if (!entry) {
      entry = { url: await dataUrl(blob!), size: blob!.size }
      cache.set(asset, entry)
    }
    img.setAttribute('src', entry.url)
    img.removeAttribute('srcset')
  }
  return total < bytes
}
