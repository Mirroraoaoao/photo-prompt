import { readFile, rm, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

import { buildStructuredData } from '../src/seo.js'

const rootDir = resolve(import.meta.dirname, '..')
const clientHtmlPath = resolve(rootDir, 'dist', 'index.html')
const serverEntryPath = resolve(rootDir, '.ssr', 'entry-server.js')

const serverEntry = await import(pathToFileURL(serverEntryPath).href)
const appHtml = await serverEntry.render()
const structuredData = buildStructuredData()

let html = await readFile(clientHtmlPath, 'utf8')

if (html.includes('<!--app-html-->')) {
  html = html.replace('<!--app-html-->', appHtml)
} else {
  html = html.replace('<div id="app"></div>', `<div id="app">${appHtml}</div>`)
}

html = html.replace('<!--structured-data-->', structuredData)

await writeFile(clientHtmlPath, html, 'utf8')
await rm(resolve(rootDir, '.ssr'), { recursive: true, force: true })
