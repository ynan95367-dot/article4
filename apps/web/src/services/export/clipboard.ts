import { inlineEmojiImagesAsBase64 } from '@/lib/export/inlineEmojiImages'
import { stripUnresolvedAsyncPlaceholders, waitForPreviewReady } from '@/lib/preview/preview-ready'
import { inlineLocalImages } from '@/services/local-images/session'
import { useEditorStore } from '@/stores/editor'
import { usePostStore } from '@/stores/post'
import { useRenderStore } from '@/stores/render'
import { useThemeStore } from '@/stores/theme'
import { useUIStore } from '@/stores/ui'
import { applyWeChatStructureFixes, createEmptyNode, modifyHtmlStructure, promoteSvgHtmlLabels, sanitizeHtmlCssForJuice, solveWeChatImage, stripFontFamilyForJuiceFallback, stripInvalidCssForJuice } from './clipboard-dom'
import { getStylesToAdd } from './share-styles'
import { prepareDiagramSvgsForWeChat, prepareMathFormulasForWeChat, sanitizeSvgsForWeChat } from './wechat-svg'

export { modifyHtmlStructure, solveWeChatImage } from './clipboard-dom'

const JUICE_OPTIONS = {
  inlinePseudoElements: true,
  preserveImportant: true,
  resolveCSSVariables: false,
} as const

async function mergeCss(html: string): Promise<string> {
  const { default: juice } = await import(`juice`)
  const sanitized = sanitizeHtmlCssForJuice(html)
  const attempts = [
    () => juice(sanitized, JUICE_OPTIONS),
    () => juice(sanitized, { ...JUICE_OPTIONS, inlinePseudoElements: false }),
    () => juice(stripFontFamilyForJuiceFallback(sanitized), { ...JUICE_OPTIONS, inlinePseudoElements: false }),
  ]

  for (const attempt of attempts) {
    try {
      return attempt()
    }
    catch (error) {
      console.warn(`WeChat copy: juice failed, trying fallback`, error)
    }
  }

  return sanitized
}

/**
 * Prepare clipboard HTML for WeChat.
 * Diagrams are exported in light theme structure, but dark ink colors are remapped
 * to currentColor so WeChat reader dark mode can follow text color.
 */
export async function processClipboardContent(primaryColor: string) {
  const outputElement = document.getElementById(`output`)
  if (!outputElement) {
    return {
      html: ``,
      plainText: ``,
      hasPendingAsyncContent: false,
    }
  }

  const renderStore = useRenderStore()
  const editorStore = useEditorStore()
  const themeStore = useThemeStore()
  const uiStore = useUIStore()
  const content = editorStore.getContent()
  const localPostId = usePostStore().currentPostId
  const wechatThemeMode = `light` as const
  const rerenderForLight = uiStore.isDark

  if (rerenderForLight)
    renderStore.render(content, { themeMode: wechatThemeMode, force: true })

  const previewReady = await waitForPreviewReady(undefined, { themeMode: wechatThemeMode })

  try {
    if (usePostStore().currentPostId !== localPostId)
      throw new Error(`复制期间文章已切换，请重试`)
    const missing = renderStore.localImageReport?.missing ?? []
    if (missing.length)
      throw new Error(`存在未匹配的本地图片：${missing.slice(0, 5).join('、')}，请补齐素材后再复制`)
    const clipboardDiv = outputElement.cloneNode(true) as HTMLElement

    stripUnresolvedAsyncPlaceholders(clipboardDiv)
    prepareDiagramSvgsForWeChat(clipboardDiv)
    await inlineEmojiImagesAsBase64(clipboardDiv)

    const stylesToAdd = await getStylesToAdd()

    if (stylesToAdd) {
      clipboardDiv.innerHTML = stylesToAdd + clipboardDiv.innerHTML
    }

    stripInvalidCssForJuice(clipboardDiv)
    clipboardDiv.innerHTML = modifyHtmlStructure(await mergeCss(clipboardDiv.innerHTML))

    clipboardDiv.querySelectorAll(`a[href^="#"]`).forEach(a => a.removeAttribute(`href`))

    clipboardDiv.innerHTML = clipboardDiv.innerHTML
      .replace(/([^-])top:(.*?)em/g, `$1transform: translateY($2em)`)
      .replace(/hsl\(var\(--foreground\)\)/g, `#3f3f3f`)
      .replace(/var\(--blockquote-background\)/g, `#f7f7f7`)
      .replace(/var\(--md-primary-color\)/g, primaryColor)
      .replace(/var\(--md-font-family\)/g, themeStore.fontFamily)
      .replace(/var\(--md-font-size\)/g, themeStore.fontSize)
      .replace(/var\(--md-line-height\)/g, themeStore.lineHeight)
      .replace(/var\(--md-block-spacing\)/g, themeStore.blockSpacing)
      .replace(/--md-primary-color:.+?;/g, ``)
      .replace(/--md-font-family:.+?;/g, ``)
      .replace(/--md-font-size:.+?;/g, ``)
      .replace(/--md-line-height:.+?;/g, ``)
      .replace(/--md-block-spacing:.+?;/g, ``)
      .replace(/--md-link-color:.+?;/g, ``)
      .replace(/--md-blockquote-background:.+?;/g, ``)
      .replace(
        /<span class="nodeLabel"([^>]*)><p[^>]*>(.*?)<\/p><\/span>/g,
        `<span class="nodeLabel"$1>$2</span>`,
      )
      .replace(
        /<span class="edgeLabel"([^>]*)><p[^>]*>(.*?)<\/p><\/span>/g,
        `<span class="edgeLabel"$1>$2</span>`,
      )

    solveWeChatImage(clipboardDiv)

    const beforeNode = createEmptyNode()
    const afterNode = createEmptyNode()
    clipboardDiv.insertBefore(beforeNode, clipboardDiv.firstChild)
    clipboardDiv.appendChild(afterNode)

    promoteSvgHtmlLabels(clipboardDiv)
    sanitizeSvgsForWeChat(clipboardDiv)
    prepareMathFormulasForWeChat(clipboardDiv)
    applyWeChatStructureFixes(clipboardDiv)
    if (await inlineLocalImages(clipboardDiv, localPostId))
      toast.info('已自动压缩复制用的大图，原文件保持不变')
    if (usePostStore().currentPostId !== localPostId)
      throw new Error('复制期间文章已切换，请重试')

    return {
      html: clipboardDiv.innerHTML,
      plainText: clipboardDiv.textContent || ``,
      hasPendingAsyncContent: !previewReady,
    }
  }
  finally {
    if (rerenderForLight)
      renderStore.render(content, { themeMode: `dark`, force: true })
  }
}
