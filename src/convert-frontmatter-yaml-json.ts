import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

import clipboard from 'clipboardy'
import matter from 'gray-matter'
import YAML from 'js-yaml'

type TargetFormat = 'json' | 'yaml' | 'frontmatter'
type SourceFormat = 'frontmatter' | 'json' | 'yaml'

type ParsedInput = {
  content: string
  format: SourceFormat
  value: unknown
}

const targetFormats = ['json', 'yaml', 'frontmatter'] as const

const formatLabels: Record<SourceFormat | TargetFormat, string> = {
  frontmatter: 'Markdown front matter',
  json: 'JSON',
  yaml: 'YAML',
}

function isTargetFormat(value: string): value is TargetFormat {
  return targetFormats.includes(value as TargetFormat)
}

function isFrontMatterData(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function assertUnreachable(_value: never): never {
  throw new Error('Unsupported target format')
}

function parseJson(text: string) {
  try {
    return JSON.parse(text) as unknown
  } catch (error) {
    throw new Error(`Invalid JSON: ${error instanceof Error ? error.message : String(error)}`, {
      cause: error,
    })
  }
}

function parseYaml(text: string) {
  try {
    const value: unknown = YAML.load(text)

    if (value === undefined) throw new Error('YAML is empty')

    return value
  } catch (error) {
    throw new Error(`Invalid YAML: ${error instanceof Error ? error.message : String(error)}`, {
      cause: error,
    })
  }
}

export function parseTargetFormat(value: string | undefined): TargetFormat {
  if (value && isTargetFormat(value)) return value

  throw new Error(`Choose a target format: ${targetFormats.join(', ')}`)
}

export function parseInput(text: string): ParsedInput {
  const trimmed = text.trim()

  if (!trimmed) throw new Error('No text to convert')

  if (matter.test(trimmed)) {
    const file = matter(trimmed)
    const value: unknown = file.data

    return { content: file.content, format: 'frontmatter', value }
  }

  try {
    return { content: '', format: 'json', value: parseJson(trimmed) }
  } catch {
    return { content: '', format: 'yaml', value: parseYaml(trimmed) }
  }
}

export function formatValue(value: unknown, targetFormat: TargetFormat, content = ''): string {
  switch (targetFormat) {
    case 'json':
      return JSON.stringify(value, null, 2)
    case 'yaml':
      return YAML.dump(value, { lineWidth: -1, noRefs: true })
    case 'frontmatter': {
      if (!isFrontMatterData(value))
        throw new Error('Markdown front matter output requires a JSON/YAML object')

      return matter.stringify(content, value)
    }
  }

  return assertUnreachable(targetFormat)
}

export function convert(text: string, targetFormat: TargetFormat): string {
  const { content, value } = parseInput(text)

  return formatValue(value, targetFormat, content)
}

export async function main() {
  const targetFormat = parseTargetFormat(process.argv[2])
  const clipboardText = (await clipboard.read()).trim()

  try {
    const { content, format, value } = parseInput(clipboardText)
    const result = formatValue(value, targetFormat, content)

    await clipboard.write(result)

    console.log(`Converted ${formatLabels[format]} to ${formatLabels[targetFormat]}`)
    process.exit(0)
  } catch (error) {
    console.log(`Error: ${error instanceof Error ? error.message : String(error)}`)
    process.exit(1)
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) void main()
