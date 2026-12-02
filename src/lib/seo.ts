import type { Metadata } from 'next'
import type { Package } from '@/payload-types'
import { packagePath } from './catalogRoutes'
import { packageSpeed } from './packagePresentation'

export function siteUrl(path = '/') {
  const origin = new URL(process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000').origin
  return new URL(path, origin).toString()
}

export function packageMetadata(item: Package): Metadata {
  const title = item.seoTitle?.trim() || `Gói ${item.name} Viettel${item.speed > 0 ? ` ${packageSpeed(item)}` : ''} | Giá & đăng ký`
  const description = item.seoDescription?.trim() || item.description.replace(/\s+/g, ' ').trim().slice(0, 160)
  const url = siteUrl(packagePath(item.slug))
  const image = item.image && typeof item.image === 'object' && item.image.url
    ? { url: siteUrl(item.image.url), alt: item.image.alt } : undefined
  return {
    title: { absolute: title }, description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: 'Viettelnet', locale: 'vi_VN', type: 'website', ...(image && { images: [image] }) },
  }
}

export type Breadcrumb = { name: string; path: string }

export function breadcrumbData(items: Breadcrumb[]) {
  return {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem', position: index + 1, name: item.name, item: siteUrl(item.path),
    })),
  }
}

export const serializeJsonLd = (data: unknown) => JSON.stringify(data).replace(/</g, '\\u003c')
