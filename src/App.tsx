import { Route, Routes } from 'react-router'
import { MarkdocPage } from './markdoc'
import { notFoundPage, pages } from './pages'

declare const __BUILD_HASH__: string

function App() {
  return (
    <>
      <header>
        <nav>
          <ul>
            {pages.map((page) => (
              <li key={page.path}><a href={page.path}>{page.label}</a></li>
            ))}
          </ul>
        </nav>
      </header>
      <main>
        <Routes>
          {pages.map((page) => (
            <Route key={page.path} path={page.path} caseSensitive element={<MarkdocPage title={page.title} source={page.source} />} />
          ))}
          <Route path="*" element={<MarkdocPage title={notFoundPage.title} source={notFoundPage.source} />} />
        </Routes>
      </main>
      <footer>
        <p>{`Build: ${__BUILD_HASH__}`}</p>
      </footer>
    </>
  )
}

export default App
