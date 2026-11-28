import { useEffect } from 'react'

export default function SeoHead({
  title = 'KarirLens — AI Career & CV Screening',
  description = 'Portal lowongan kerja dan magang multi-perusahaan dengan AI CV Screening.',
  ogImage,
}) {
  const fullTitle = title.includes('KarirLens') ? title : `${title} | KarirLens`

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
