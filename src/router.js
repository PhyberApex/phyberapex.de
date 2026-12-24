import DefaultLayout from './layouts/DefaultLayout.vue'
import CvLayout from './layouts/CvLayout.vue'
import { PROJECTS } from './data/projects.js'

const HomePage          = () => import('./pages/HomePage.vue')
const AboutPage         = () => import('./pages/AboutPage.vue')
const ProjectsPage      = () => import('./pages/projects/ProjectsPage.vue')
const ProjectDetailPage = () => import('./pages/projects/ProjectDetailPage.vue')
const GamingPage        = () => import('./pages/interests/GamingPage.vue')
const VinylPage         = () => import('./pages/interests/VinylPage.vue')
const MiniaturesPage    = () => import('./pages/interests/MiniaturesPage.vue')
const CvEnPage          = () => import('./pages/cv/CvEnPage.vue')
const CvDePage          = () => import('./pages/cv/CvDePage.vue')
const NotFoundPage      = () => import('./pages/NotFoundPage.vue')

// Restricting :slug to known projects sends unknown slugs to the catch-all,
// so the client renders the same page the host serves from 404.html.
const projectSlugPattern = PROJECTS.map(({ slug }) => slug).join('|')

export const routes = [
  {
    path: '/cv',
    component: CvLayout,
    children: [{ path: '', component: CvEnPage }],
  },
  {
    path: '/lebenslauf',
    component: CvLayout,
    children: [{ path: '', component: CvDePage }],
  },
  {
    path: '/',
    component: DefaultLayout,
    children: [
      { path: '',                     component: HomePage,          meta: { sidebar: false } },
      { path: 'about',                component: AboutPage,         meta: { sidebar: false } },
      { path: 'projects',             component: ProjectsPage,      meta: { sidebar: 'projects' } },
      { path: `projects/:slug(${projectSlugPattern})`, component: ProjectDetailPage, props: true, meta: { sidebar: 'projects' } },
      { path: 'interests/gaming',     component: GamingPage,        meta: { sidebar: 'interests' } },
      { path: 'interests/vinyl',      component: VinylPage,         meta: { sidebar: 'interests' } },
      { path: 'interests/miniatures', component: MiniaturesPage,    meta: { sidebar: 'interests' } },
      { path: ':pathMatch(.*)*',      component: NotFoundPage,      meta: { sidebar: false } },
    ],
  },
]

export const scrollBehavior = (to, from, savedPosition) => savedPosition ?? { top: 0 }
