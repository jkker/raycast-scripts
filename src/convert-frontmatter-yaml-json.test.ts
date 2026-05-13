import { expect, test } from 'vite-plus/test'

import { convert, parseInput, parseTargetFormat } from './convert-frontmatter-yaml-json.ts'

test('parseInput extracts markdown front matter data with gray-matter', () => {
  expect(parseInput('---\ntitle: Home\ntags:\n  - docs\n---\n# Body')).toEqual({
    content: '# Body',
    format: 'frontmatter',
    value: { title: 'Home', tags: ['docs'] },
  })
})

test('convert targets JSON from markdown front matter', () => {
  expect(convert('---\ntitle: Home\n---\n# Body', 'json')).toBe(
    JSON.stringify({ title: 'Home' }, null, 2),
  )
})

test('convert targets JSON from raw YAML', () => {
  expect(convert('title: Home\ndraft: false', 'json')).toBe(
    JSON.stringify({ title: 'Home', draft: false }, null, 2),
  )
})

test('convert targets YAML from JSON', () => {
  expect(convert('{"title":"Home","tags":["docs"]}', 'yaml')).toBe('title: Home\ntags:\n  - docs\n')
})

test('convert targets markdown front matter from JSON', () => {
  expect(convert('{"title":"Home"}', 'frontmatter')).toBe('---\ntitle: Home\n---\n\n')
})

test('convert preserves markdown content when rewriting front matter', () => {
  expect(convert('---\ntitle: Home\n---\n# Body', 'frontmatter')).toBe(
    '---\ntitle: Home\n---\n# Body\n',
  )
})

test('convert rejects non-object values for markdown front matter output', () => {
  expect(() => convert('["one"]', 'frontmatter')).toThrow(
    'Markdown front matter output requires a JSON/YAML object',
  )
})

test('parseTargetFormat accepts Raycast dropdown values', () => {
  expect(parseTargetFormat('json')).toBe('json')
  expect(parseTargetFormat('yaml')).toBe('yaml')
  expect(parseTargetFormat('frontmatter')).toBe('frontmatter')
})

test('parseTargetFormat rejects missing or unknown values', () => {
  expect(() => parseTargetFormat(undefined)).toThrow('Choose a target format')
  expect(() => parseTargetFormat('markdown')).toThrow('Choose a target format')
})
