import { expect, it } from 'vitest'
import { resolveRelativePath } from './path'

it.each([
  ['../图/中文%20图.png', '包/图/中文 图.png'],
  ['..\\图\\a.jpg', '包/图/a.jpg'],
  ['C:\\资料\\包\\图\\a.jpg', '包/图/a.jpg'],
  ['../a/x.gif', '包/a/x.gif'],
  ['../b/x.gif', '包/b/x.gif'],
  ['../../x.gif', null],
  ['https://example.org/x.webp', null],
  ['data:image/png;base64,123', null],
])('resolves %s', (source, expected) => {
  expect(resolveRelativePath('包/文章/a.md', source!)).toBe(expected)
})
