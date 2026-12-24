import { ViteSSG } from 'vite-ssg'
import App from './App.vue'
import { routes, scrollBehavior } from './router.js'
import './styles/global.scss'
import './styles/prose.scss'
import { initUmami } from './utils/analytics.js'

export const createApp = ViteSSG(App, { routes, scrollBehavior }, ({ isClient }) => {
  if (isClient) initUmami()
})
