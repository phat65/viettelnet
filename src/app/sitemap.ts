import type { MetadataRoute } from 'next'
import { getPackages } from '@/lib/queries'
import { catalogGroups } from '@/data/catalog'
import { groupPath, internetPath, packagePath } from '@/lib/catalogRoutes'
import { internetProvinces, provincePath } from '@/lib/provinces'
import { siteUrl } from '@/lib/seo'

export const dynamic = 'force-dynamic'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const packages = await getPackages()
  return [{ url: siteUrl(), changeFrequency: 'weekly', priority: 1 },
    ...['/gioi-thieu', '/lien-he', '/chinh-sach-bao-mat'].map((path) => ({ url: siteUrl(path), changeFrequency: 'monthly' as const, priority: 0.5 })),
    ...(packages.length ? [{ url: siteUrl(internetPath), changeFrequency: 'weekly' as const, priority: 0.9 }] : []),
    ...internetProvinces.map((province) => ({ url: siteUrl(provincePath(province.slug)), changeFrequency: 'weekly' as const, priority: 0.8 })),
    ...catalogGroups.filter((group) => packages.some((item) => item.catalogGroup === group.id)).map((group) => ({
      url: siteUrl(groupPath(group.id)), changeFrequency: 'weekly' as const, priority: 0.8,
    })), ...packages.map((item) => ({
    url: siteUrl(packagePath(item.slug)), lastModified: item.updatedAt,
    changeFrequency: 'weekly' as const, priority: 0.8,
  }))]
}
