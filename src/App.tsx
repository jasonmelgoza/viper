import home from './content/home.md?raw'
import { MarkdocPage } from './markdoc'

function App() {
  return <MarkdocPage title="Viper" source={home} />
}

export default App
