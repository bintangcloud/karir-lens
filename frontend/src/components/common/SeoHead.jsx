import { useEffect } from 'react'

export default function SeoHead({
  title = 'KarirLens — Temukan Karir yang Tepat Lebih Cepat',
  description = 'Temukan peluang karir yang tepat, cek kecocokan CV secara instan, dan terhubung langsung dengan tim rekrutmen.',
  ogImage,
}) {
  const fullTitle = title.includes('KarirLens') ? title : `${title} — KarirLens`

  useEffect(() => {
    document.title = fullTitle

    const upsertMeta = (attr, key, content) => {
      if (!content) return
      let tag = document.querySelector(`meta[${attr}="${key}"]`)
      if (!tag) {
        tag = document.createElement('meta')
        tag.setAttribute(attr, key)
        document.head.appendChild(tag)
      }
      tag.setAttribute('content', content)
    }

    upsertMeta('name', 'description', description)
    upsertMeta('property', 'og:title', fullTitle)
    upsertMeta('property', 'og:description', description)
    if (ogImage) upsertMeta('property', 'og:image', ogImage)
  }, [fullTitle, description, ogImage])

  return null
}
