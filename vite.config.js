import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import { writeFileSync } from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { PROJECTS } from './src/data/projects.js'
import { absoluteUrl } from './src/site.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

const NOT_FOUND_PATH = '/404'

const isStaticPath = (routePath) => !routePath.includes(':')

// vite-ssg reports nested routes relative to their parent ('about', '').
const toAbsolutePath = (routePath) => (routePath.startsWith('/') ? routePath : `/${routePath}`)

const pagePaths = (routerPaths) => [
  ...new Set(routerPaths.filter(isStaticPath).map(toAbsolutePath)),
  ...PROJECTS.map(({ slug }) => `/projects/${slug}`),
]

const buildSitemap = (paths) =>
  [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...paths.map((pagePath) => `  <url><loc>${absoluteUrl(pagePath)}</loc></url>`),
    '</urlset>',
    '',
  ].join('\n')

export default defineConfig({
  plugins: [vueDevTools(), vue({
    template: {
      transformAssetUrls: false,
    },
  })],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
      '@data': __dirname,
    },
  },
  ssgOptions: {
    // The host serves 404.html (with a 404 status) for any unknown path.
    includedRoutes: (routerPaths) => {
      const paths = pagePaths(routerPaths)
      writeFileSync(path.resolve(__dirname, 'dist/sitemap.xml'), buildSitemap(paths))
      return [...paths, NOT_FOUND_PATH]
    },
  },
})
