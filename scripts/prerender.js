// Writes a ready-made HTML file for every page, so search engines can read the content.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { pages, render } from '../dist-ssr/entry-server.js'

const template = readFileSync('dist/index.html', 'utf8')
const all = { ...pages, '/404': { title: 'Page not found', description: 'This page does not exist.' } }

for (const [url, meta] of Object.entries(all)) {
  const html = template
    .replace(/<title>.*?<\/title>/, () => `<title>${meta.title}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, (_, start) => start + meta.description)
    .replace('<div id="root"></div>', () => `<div id="root">${render(url)}</div>`)
  if (url === '/') writeFileSync('dist/index.html', html)
  else if (url === '/404') writeFileSync('dist/404.html', html)
  else {
    mkdirSync(`dist${url}`, { recursive: true })
    writeFileSync(`dist${url}/index.html`, html)
  }
  console.log('prerendered', url)
}
rmSync('dist-ssr', { recursive: true, force: true })
