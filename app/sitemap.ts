import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl()

  return [{ url: siteUrl, changeFrequency: 'daily', priority: 1 }]
}

function getSiteUrl() {
  return 'https://www.bendaryph.com'
}
