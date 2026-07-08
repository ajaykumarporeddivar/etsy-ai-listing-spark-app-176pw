import type { MetadataRoute } from 'next'

const BASE = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://etsy-ai-listing-spark.vercel.app'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  return [
    { url: BASE,                               lastModified: now, changeFrequency: 'weekly',  priority: 1.0 },
    { url: `${BASE}/dashboard`,                  lastModified: now, changeFrequency: 'daily',   priority: 0.9 },
    { url: `${BASE}/dashboard/prompt-intake`,    lastModified: now, changeFrequency: 'weekly',  priority: 0.8 },
    { url: `${BASE}/dashboard/listing-queue`,    lastModified: now, changeFrequency: 'weekly',  priority: 0.8 },
    { url: `${BASE}/dashboard/listing-export`,   lastModified: now, changeFrequency: 'weekly',  priority: 0.8 },
    { url: `${BASE}/dashboard/evaluation-reports`, lastModified: now, changeFrequency: 'weekly',  priority: 0.8 },
    { url: `${BASE}/dashboard/settings`,         lastModified: now, changeFrequency: 'weekly',  priority: 0.8 },
  ]
}