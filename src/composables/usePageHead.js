import { toValue } from 'vue'
import { useHead } from '@unhead/vue'
import { OWNER_NAME, SITE_NAME, SOCIAL_IMAGE, absoluteUrl } from '../site.js'

const OG_LOCALES = { en: 'en_US', de: 'de_DE' }

const buildHead = ({
  title,
  description,
  path,
  lang = 'en',
  type = 'website',
  alternates = [],
  jsonLd = [],
  noindex = false,
}) => {
  const url = absoluteUrl(path)
  const image = absoluteUrl(SOCIAL_IMAGE.path)

  return {
    htmlAttrs: { lang },
    title,
    link: noindex
      ? []
      : [
          { rel: 'canonical', href: url },
          ...alternates.map((alternate) => ({
            rel: 'alternate',
            hreflang: alternate.hreflang,
            href: absoluteUrl(alternate.path),
          })),
        ],
    meta: [
      { name: 'description', content: description },
      { name: 'author', content: OWNER_NAME },
      { name: 'robots', content: noindex ? 'noindex' : 'index, follow' },
      { property: 'og:site_name', content: SITE_NAME },
      { property: 'og:type', content: type },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:url', content: url },
      { property: 'og:locale', content: OG_LOCALES[lang] },
      { property: 'og:image', content: image },
      { property: 'og:image:width', content: String(SOCIAL_IMAGE.width) },
      { property: 'og:image:height', content: String(SOCIAL_IMAGE.height) },
      { property: 'og:image:alt', content: `${OWNER_NAME} (${SITE_NAME})` },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
      { name: 'twitter:image', content: image },
    ],
    script: jsonLd.map((data) => ({
      type: 'application/ld+json',
      innerHTML: JSON.stringify(data),
    })),
  }
}

export const usePageHead = (page) => useHead(() => buildHead(toValue(page)))
