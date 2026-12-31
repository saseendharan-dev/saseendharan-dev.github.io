import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const pages = ['about', 'projects', 'blog', 'resources']

export default defineConfig({
  plugins: [
    react(),
    {
      // the dev server only knows /about/, so send /about there
      name: 'add-slash',
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          if (!pages.includes(req.url.slice(1))) return next()
          res.writeHead(302, { Location: `${req.url}/` }).end()
        })
      },
    },
  ],
  build: {
    rollupOptions: {
      input: { home: 'index.html', ...Object.fromEntries(pages.map((p) => [p, `${p}/index.html`])) },
    },
  },
})
