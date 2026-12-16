// @vitest-environment jsdom
import { expect, it } from 'vitest'
import { indexImageFolder } from './folder'

function image(path: string) {
  const file = new File(['x'], path.split('/').pop()!)
  return Object.defineProperty(file, 'webkitRelativePath', { value: path })
}

it('distinguishes all 19 original and encoded copy names', () => {
  const files = Array.from({ length: 19 }, (_, i) => image(`图片和附件/poster_${i % 10}${i >= 10 ? ' 1' : ''}.png`))
  const match = indexImageFolder(files)
  for (const file of files)
    expect(match(encodeURI(file.webkitRelativePath))).toBe(file)
  expect(match('poster_9%201.png')).toBeUndefined()
})

it('prefers directory suffixes and refuses ambiguous or remote references', () => {
  const a = image('root/a/x.png')
  const match = indexImageFolder([a, image('root/b/x.png')])
  expect(match('../a/X.png')).toBe(a)
  expect(match('x.png')).toBeNull()
  expect(match('https://example.org/a/x.png')).toBeUndefined()
})
