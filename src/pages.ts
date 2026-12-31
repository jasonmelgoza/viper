import about from './content/about.md?raw'
import home from './content/home.md?raw'
import notFound from './content/not-found.md?raw'
import typographyTest from './content/typography-test.md?raw'
import work from './content/work.md?raw'

export const pages = [
  { path: '/', label: 'Home', title: 'Viper', source: home },
  { path: '/work', label: 'Work', title: 'Work | Viper', source: work },
  { path: '/about', label: 'About', title: 'About | Viper', source: about },
  // Temporary preview route. Remove with src/content/typography-test.md.
  { path: '/typography-test', label: 'Type test', title: 'Temporary typography test | Viper', source: typographyTest },
]

export const notFoundPage = { title: 'Not found | Viper', source: notFound }
