import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

import clipboard from 'clipboardy'
import { Defuddle } from 'defuddle/node'
import { JSDOM } from 'jsdom'

export async function defuddleHtmlToMarkdown(input: string) {
  const dom = new JSDOM(input)
  const { content, wordCount } = await Defuddle(dom, undefined, { markdown: true })

  return { content, wordCount }
}

export async function main() {
  const input = (await clipboard.read()).trim()
  console.log('Input length:', input.length)

  if (!input) {
    console.log('No text in clipboard')
    process.exit(1)
  }

  const { content, wordCount } = await defuddleHtmlToMarkdown(input)
  const nf = new Intl.NumberFormat(undefined, { notation: 'compact' })

  await clipboard.write(content)
  console.log('OK', nf.format(wordCount), 'words copied!')
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) void main()
