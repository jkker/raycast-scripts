import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

import clipboard from 'clipboardy'
import YAML from 'js-yaml'

type Format = 'json' | 'yaml' | 'markdown'
type ParsedList = {
  format: Format
  items: string[]
}

const formatLabels: Record<Format, string> = {
  json: 'JSON array',
  yaml: 'YAML array',
  markdown: 'Markdown bullets',
}

const formats = ['markdown', 'json', 'yaml'] as const

function isFormat(value: string): value is Format {
  return formats.includes(value as Format)
}

export function parseTargetFormat(value: string | undefined): Format {
  if (value && isFormat(value)) return value

  const options = formats.join(', ')
  throw new Error(`Choose a target format: ${options}`)
}

export function detectFormat(text: string): Format {
  const trimmed = text.trim()

  if (trimmed.startsWith('[') && trimmed.endsWith(']')) return 'json'

  if (/^[\s-]*[-•*]\s+/m.test(trimmed)) return 'markdown'

  return 'yaml'
}

export function parseMarkdown(text: string): string[] {
  const lines = text.split('\n')
  const items: string[] = []

  for (const line of lines) {
    const trimmed = line.trim()
    const match = trimmed.match(/^[-•*]\s+(.+)$/)
    if (match?.[1]) items.push(match[1])
  }

  return items
}

function toMarkdown(items: readonly string[]): string {
  return items.map((item) => `- ${item}`).join('\n')
}

function itemToString(item: unknown) {
  return typeof item === 'string' ? item : (JSON.stringify(item) ?? String(item))
}

function parseStructuredList(text: string, format: Exclude<Format, 'markdown'>) {
  const parsed = format === 'json' ? JSON.parse(text) : YAML.load(text)

  if (!Array.isArray(parsed)) throw new Error(`${format.toUpperCase()} must be an array`)

  return parsed.map(itemToString)
}

export function parseList(text: string): ParsedList {
  const format = detectFormat(text)

  let items: string[] = []

  switch (format) {
    case 'json': {
      try {
        items = parseStructuredList(text, format)
      } catch (error) {
        throw new Error(`Invalid JSON: ${error instanceof Error ? error.message : String(error)}`, {
          cause: error,
        })
      }
      break
    }
    case 'yaml': {
      try {
        items = parseStructuredList(text, format)
      } catch (error) {
        throw new Error(`Invalid YAML: ${error instanceof Error ? error.message : String(error)}`, {
          cause: error,
        })
      }
      break
    }
    case 'markdown': {
      items = parseMarkdown(text)
      break
    }
  }

  if (items.length === 0) throw new Error('No items found to convert')

  return { format, items }
}

export function formatList(items: readonly string[], targetFormat: Format): string {
  const outputs = {
    markdown: toMarkdown(items),
    json: JSON.stringify(items, null, 2),
    yaml: YAML.dump(items),
  }

  return outputs[targetFormat]
}

export function convert(text: string, targetFormat: Format): string {
  const { items } = parseList(text)

  return formatList(items, targetFormat)
}

export async function main() {
  const targetFormat = parseTargetFormat(process.argv[2])
  const clipboardText = (await clipboard.read()).trim()

  if (!clipboardText) {
    console.log('No text in clipboard')
    process.exit(1)
  }

  try {
    const { format, items } = parseList(clipboardText)
    const result = formatList(items, targetFormat)

    await clipboard.write(result)

    console.log(
      `Converted ${formatLabels[format]} ➡️ ${formatLabels[targetFormat]} (${items.length} items)`,
    )
    process.exit(0)
  } catch (error) {
    console.log(`Error: ${error instanceof Error ? error.message : String(error)}`)
    process.exit(1)
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) void main()
