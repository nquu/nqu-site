import fs from 'node:fs'
import { createServer } from 'vite'

const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom' })
const { render } = await vite.ssrLoadModule('/src/entry-server.jsx')
const html = fs.readFileSync('dist/index.html', 'utf8')
const marker = '<div id="root"></div>'
if (!html.includes(marker)) throw new Error('root marker not found in dist/index.html')
fs.writeFileSync('dist/index.html', html.replace(marker, `<div id="root">${render()}</div>`))
await vite.close()
