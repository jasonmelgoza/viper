import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { pages, render } from '../dist-ssr/entry-server.js'

const template = readFileSync('dist/index.html', 'utf8')

function writePage(url, file) {
  const { title, body } = render(url)
  const html = template
    .replace('</head>', () => `  ${title}\n  </head>`)
    .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`)
  const path = join('dist', file)
  mkdirSync(dirname(path), { recursive: true })
  writeFileSync(path, html)
}

for (const page of pages) writePage(page.path, join(page.path, 'index.html'))
writePage('/404', '404.html')
