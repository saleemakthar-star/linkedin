import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { copyFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs'
import type { IncomingMessage, ServerResponse } from 'node:http'
import path from 'node:path'
import type { Plugin } from 'vite'
import { defineConfig } from 'vite'

const jobsFile = path.resolve('data/jobs.json')

function serveJobsJson(req: IncomingMessage, res: ServerResponse, next: () => void) {
  const url = req.url?.split('?')[0]
  if (url !== '/jobs.json' && url !== '/linkedin/jobs.json') return next()
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  res.setHeader('Cache-Control', 'no-cache')
  res.end(readFileSync(jobsFile))
}

function jobsJsonPlugin(): Plugin {
  return {
    name: 'jobs-json',
    configureServer(server) {
      server.middlewares.use(serveJobsJson)
    },
    configurePreviewServer(server) {
      server.middlewares.use(serveJobsJson)
    },
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'jobs.json',
        source: readFileSync(jobsFile),
      })
    },
    closeBundle() {
      const index = path.resolve('dist/index.html')
      if (!existsSync(index)) return
      copyFileSync(index, path.resolve('dist/404.html'))
      const jobsDir = path.resolve('dist/jobs')
      mkdirSync(jobsDir, { recursive: true })
      copyFileSync(index, path.join(jobsDir, 'index.html'))
    },
  }
}

export default defineConfig({
  base: '/linkedin/',
  plugins: [react(), tailwindcss(), jobsJsonPlugin()],
  server: {
    allowedHosts: true,
  },
  preview: {
    allowedHosts: true,
  },
})
