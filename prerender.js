import fs from 'node:fs'
import { createServer } from 'vite'

const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom' })
const { render } = await vite.ssrLoadModule('/src/entry-server.jsx')
let html = fs.readFileSync('dist/index.html', 'utf8')

const marker = '<div id="root"></div>'
if (!html.includes(marker)) throw new Error('root marker not found in dist/index.html')
html = html.replace(marker, `<div id="root">${render()}</div>`)

// preload the two fonts used above the fold so text doesn't swap after first paint
const preloads = fs
  .readdirSync('dist/assets')
  .filter((f) => /^ibm-plex-(sans-latin-(400|600)|mono-latin-400)-normal-.*\.woff2$/.test(f))
  .map((f) => `<link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin />`)
  .join('\n    ')
html = html.replace('</title>', `</title>\n    ${preloads}`)

fs.writeFileSync('dist/index.html', html)
await vite.close()
