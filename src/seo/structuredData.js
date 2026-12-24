import resume from '@data/resume.json'
import { OWNER_NAME, SITE_NAME, SITE_URL, absoluteUrl } from '../site.js'

const PERSON_ID = `${SITE_URL}/#person`
const WEBSITE_ID = `${SITE_URL}/#website`

const currentJob = resume.work.find((job) => !job.endDate) ?? resume.work[0]

const person = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: OWNER_NAME,
  alternateName: SITE_NAME,
  url: `${SITE_URL}/`,
  image: absoluteUrl('/images/me1.jpg'),
  description: resume.basics.summary,
  jobTitle: currentJob.position,
  worksFor: { '@type': 'Organization', name: currentJob.name, url: currentJob.url },
  address: {
    '@type': 'PostalAddress',
    addressLocality: resume.basics.location.city,
    addressCountry: resume.basics.location.countryCode,
  },
  knowsLanguage: resume.languages.map(({ language }) => language),
  knowsAbout: resume.skills.flatMap(({ keywords }) => keywords),
  sameAs: resume.basics.profiles.map(({ url }) => url),
}

const website = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: `${SITE_URL}/`,
  name: SITE_NAME,
  alternateName: OWNER_NAME,
  inLanguage: 'en',
  author: { '@id': PERSON_ID },
  publisher: { '@id': PERSON_ID },
}

const graph = (...nodes) => ({ '@context': 'https://schema.org', '@graph': nodes })

export const homeStructuredData = graph(website, person)

export const profileStructuredData = (path) =>
  graph(website, person, {
    '@type': 'ProfilePage',
    '@id': `${absoluteUrl(path)}#profilepage`,
    url: absoluteUrl(path),
    isPartOf: { '@id': WEBSITE_ID },
    mainEntity: { '@id': PERSON_ID },
  })
