import { useEffect } from 'react'

const SITE = 'On Way Tech'
const ORIGIN = 'https://on-way-tech.vercel.app'
const OG_IMAGE = `${ORIGIN}/og-image.png`

function upsertMeta(attr: 'name' | 'property', key: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', value)
}

function upsertLink(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`)
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

/**
 * SEO por rota (SPA): define title, description, canonical e Open Graph ao montar.
 * Boa prática para um site multi-página em client-side routing.
 */
export function Seo({
  title,
  description,
  path = '',
}: {
  title: string
  description?: string
  path?: string
}) {
  useEffect(() => {
    const full = title.includes(SITE) ? title : `${title} — ${SITE}`
    const url = `${ORIGIN}${path}`
    document.title = full
    if (description) upsertMeta('name', 'description', description)
    upsertMeta('property', 'og:title', full)
    if (description) upsertMeta('property', 'og:description', description)
    upsertMeta('property', 'og:type', 'website')
    upsertMeta('property', 'og:url', url)
    upsertMeta('property', 'og:image', OG_IMAGE)
    upsertMeta('property', 'og:site_name', SITE)
    upsertMeta('name', 'twitter:card', 'summary_large_image')
    upsertLink('canonical', url)
  }, [title, description, path])
  return null
}
