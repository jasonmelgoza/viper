import { execSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { join, posix, resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

function getCommitHash() {
  if (process.env.VERCEL_GIT_COMMIT_SHA) return process.env.VERCEL_GIT_COMMIT_SHA.slice(0, 7)
  try {
    return execSync('git rev-parse HEAD', { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] })
      .trim()
      .slice(0, 7) || 'dev'
  } catch {
    return 'dev'
  }
}

function preloadFont(): Plugin {
  return {
    name: 'preload-font',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(_html, { bundle }) {
        const font = Object.keys(bundle ?? {}).find((file) => /Geist-Variable-.*\.woff2$/.test(file))
        if (!font) this.error('Geist font file not found in the build output')
        return [
          {
            tag: 'link',
            attrs: { rel: 'preload', href: `/${font}`, as: 'font', type: 'font/woff2', crossorigin: true },
            injectTo: 'head',
          },
        ]
      },
    },
  }
}

// Serve the prerendered pages in `npm run preview` the way Vercel does.
function servePrerendered(): Plugin {
  return {
    name: 'serve-prerendered',
    configurePreviewServer(server) {
      const dist = resolve(server.config.root, server.config.build.outDir)
      server.middlewares.use((req, res, next) => {
        const path = new URL(req.url ?? '/', 'http://localhost').pathname
        const page = join(dist, path, 'index.html')
        if (existsSync(page)) {
          req.url = posix.join(path, 'index.html')
        } else if (!existsSync(join(dist, path))) {
          res.statusCode = 404
          res.setHeader('Content-Type', 'text/html')
          res.end(readFileSync(join(dist, '404.html')))
          return
        }
        next()
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  plugins: [react(), preloadFont(), servePrerendered()],
  define: {
    __BUILD_HASH__: JSON.stringify(command === 'build' ? getCommitHash() : 'dev'),
  },
}))
