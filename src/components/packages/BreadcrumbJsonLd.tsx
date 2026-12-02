import { breadcrumbData, serializeJsonLd, type Breadcrumb } from '@/lib/seo'

export function BreadcrumbJsonLd({ items }: { items: Breadcrumb[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbData(items)) }} />
}
