// @vitest-environment jsdom
import { expect, it, vi } from 'vitest'
import { applyLocalImages, inlineLocalImages, registerLocalImageSession, removeLocalImageSession } from './session'

it('keeps preview URLs out of rich text and revokes them on removal', async () => {
  const revoke = vi.fn()
  vi.stubGlobal('URL', { createObjectURL: () => 'blob:preview', revokeObjectURL: revoke })
  vi.stubGlobal('Image', class { decode = async () => {} })
  try {
    const file = new File(['GIF89a'], 'a.gif')
    Object.defineProperty(file, 'webkitRelativePath', { value: 'root/img/a.gif' })
    registerLocalImageSession('post', 'root/a.md', [file])
    const preview = applyLocalImages('<img src="img/a.gif"><img src="https://example.org/a.gif"><img src="other/a.gif">', 'post')
    expect(preview.report?.missing).toHaveLength(1)
    const copy = document.createElement('div')
    copy.innerHTML = preview.html
    await inlineLocalImages(copy, 'post')
    expect(copy.innerHTML).toContain('data:image/gif;base64,R0lGODlh')
    expect(copy.innerHTML).toContain('https://example.org/a.gif')
    expect(copy.innerHTML).not.toContain('blob:')
    expect(preview.html).toContain('blob:preview')
  }
  finally {
    removeLocalImageSession('post')
    vi.unstubAllGlobals()
  }
  expect(revoke).toHaveBeenCalledWith('blob:preview')
})
