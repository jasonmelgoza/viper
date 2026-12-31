import about from './content/about.md?raw'
import ds from './content/ds.md?raw'
import home from './content/home.md?raw'
import notFound from './content/not-found.md?raw'
import work from './content/work.md?raw'

export const pages = [
  { path: '/', label: 'Home', title: 'Viper', source: home },
  { path: '/work', label: 'Work', title: 'Work | Viper', source: work },
  { path: '/about', label: 'About', title: 'About | Viper', source: about },
  { path: '/ds', label: 'Design system', title: 'Design system | Viper', source: ds },
]

export const notFoundPage = { title: 'Not found | Viper', source: notFound }
