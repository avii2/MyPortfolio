import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { content } from './src/content.ts'
import { renderAgentSummary, renderHead } from './src/metadata.ts'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'portfolio-content',
      configureServer(server) {
        server.middlewares.use('/llms.txt', (_request, response) => {
          response.setHeader('Content-Type', 'text/plain; charset=utf-8')
          response.end(renderAgentSummary(content))
        })
      },
      transformIndexHtml: {
        order: 'pre',
        handler: (html) => html.replace('<!--portfolio-head-->', () => renderHead(content)),
      },
    },
  ],
  build: { copyPublicDir: true },
  preview: { host: '127.0.0.1' },
})
