import { Route, Routes } from 'react-router'
import about from './content/about.md?raw'
import home from './content/home.md?raw'
import notFound from './content/not-found.md?raw'
import work from './content/work.md?raw'
import { MarkdocPage } from './markdoc'

declare const __BUILD_HASH__: string

function App() {
  return (
    <>
      <header>
        <nav>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/work">Work</a></li>
            <li><a href="/about">About</a></li>
          </ul>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<MarkdocPage title="Viper" source={home} />} />
          <Route path="/work" element={<MarkdocPage title="Work | Viper" source={work} />} />
          <Route path="/about" element={<MarkdocPage title="About | Viper" source={about} />} />
          <Route path="*" element={<MarkdocPage title="Not found | Viper" source={notFound} />} />
        </Routes>
      </main>
      <footer>
        <p>{`Build: ${__BUILD_HASH__}`}</p>
      </footer>
    </>
  )
}

export default App
