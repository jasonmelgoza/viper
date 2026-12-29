import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import App from './App.tsx'

export { pages } from './pages'

export function render(url: string) {
  const html = renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>,
  )
  const title = html.match(/^<title>.*?<\/title>/)?.[0]
  if (!title) throw new Error(`No <title> rendered for ${url}`)
  return { title, body: html.slice(title.length) }
}
