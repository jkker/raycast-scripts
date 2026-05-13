import { expect, test } from 'vite-plus/test'

import {
  convert,
  detectFormat,
  parseMarkdown,
  parseTargetFormat,
} from './convert-json-yaml-markdown.ts'

test('detectFormat identifies supported clipboard formats', () => {
  expect(detectFormat('["one"]')).toBe('json')
  expect(detectFormat('- one\n- two')).toBe('markdown')
  expect(detectFormat('- one\n- two\n')).toBe('markdown')
})

test('parseMarkdown extracts bullet text', () => {
  expect(parseMarkdown('- one\n* two\n• three')).toEqual(['one', 'two', 'three'])
})

test('convert targets JSON explicitly', () => {
  expect(convert('- one\n- two', 'json')).toBe(JSON.stringify(['one', 'two'], null, 2))
})

test('convert targets YAML explicitly', () => {
  expect(convert('["one","two"]', 'yaml')).toBe('- one\n- two\n')
})

test('convert targets Markdown explicitly', () => {
  expect(convert('!!seq [one, two]', 'markdown')).toBe('- one\n- two')
})

test('parseTargetFormat accepts Raycast dropdown values', () => {
  expect(parseTargetFormat('markdown')).toBe('markdown')
  expect(parseTargetFormat('json')).toBe('json')
  expect(parseTargetFormat('yaml')).toBe('yaml')
})

test('parseTargetFormat rejects missing or unknown values', () => {
  expect(() => parseTargetFormat(undefined)).toThrow('Choose a target format')
  expect(() => parseTargetFormat('toml')).toThrow('Choose a target format')
})
