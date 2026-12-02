import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getPackage } from '@/lib/queries'
import { groupFromSlug, groupPath, packagePath } from '@/lib/catalogRoutes'
import { CatalogLanding, catalogMetadata } from '@/components/packages/CatalogLanding'
import { PackageDetailView } from '@/components/packages/PackageDetailView'
import { PackageArticle } from '@/components/packages/PackageArticle'
import { packageMetadata } from '@/lib/seo'
import { catalogGroups } from '@/data/catalog'
import { BreadcrumbJsonLd } from '@/components/packages/BreadcrumbJsonLd'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const group = groupFromSlug(slug)
  if (group) return catalogMetadata(group.id)
  const item = await getPackage(slug)
  if (!item) return { title: 'Không tìm thấy gói cước', robots: { index: false } }
  return packageMetadata(item)
}

export default async function InternetContentPage({ params }: Props) {
  const { slug } = await params
  const group = groupFromSlug(slug)
  if (group) return <CatalogLanding groupId={group.id} />
  const item = await getPackage(slug)
  if (!item) notFound()
  const category = catalogGroups.find((entry) => entry.id === item.catalogGroup)
  return <div className="container detail-page">
    <BreadcrumbJsonLd items={[
      { name: 'Trang chủ', path: '/' }, { name: 'Internet', path: '/internet' },
      ...(category ? [{ name: category.id === 'individual' ? 'Cá nhân' : category.label, path: groupPath(category.id) }] : []),
      { name: item.name, path: packagePath(item.slug) },
    ]} />
    <PackageDetailView key={item.id} item={item}><PackageArticle item={item} /></PackageDetailView>
  </div>
}
