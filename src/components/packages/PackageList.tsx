import type { Package } from '@/payload-types'
import { PackageCard } from './PackageCard'
import { catalogGroups, type CatalogGroup } from '@/data/catalog'
import { Icon } from '@/components/ui/Icon'
import Link from 'next/link'
import { groupPath } from '@/lib/catalogRoutes'
import type { InternetProvince } from '@/lib/provinces'
import { PackageCarousel } from './PackageCarousel'

const tvVariants = [
  { id: 'tv-khong-dau-thu', box: false, title: 'Truyền hình không đầu thu', description: 'Xem truyền hình trên Smart TV tương thích, không kèm đầu thu.' },
  { id: 'tv-co-dau-thu', box: true, title: 'Truyền hình có đầu thu', description: 'Gói Internet và truyền hình kèm đầu thu kết nối với TV.' },
]

export function PackageList({ packages, groupId, province }: { packages: Package[]; groupId?: CatalogGroup; province?: InternetProvince }) {
  return <div id="goi-cuoc" className="catalog">
    {catalogGroups.filter((group) => !groupId || group.id === groupId).map((group) => {
      const items = packages.filter((item) => item.catalogGroup === group.id)
      if (!groupId && !items.length) return null
      return <section id={group.id} key={group.id} className={`catalog-section catalog-section--${group.id}`}>
        <div className="container">
          <div className="section-heading"><div className="section-heading-text">
            <h2>{province ? group.title : <Link href={groupPath(group.id)}>{group.title}</Link>}</h2><p>{group.description}</p>
          </div><span className="section-emblem"><Icon name={group.icon} width="34" height="34" /></span></div>
          {items.length > 0 ? group.id === 'entertainment' ? tvVariants.map((variant) => {
            const variantItems = items.filter((item) => item.slug.endsWith('-truyen-hinh-box') === variant.box)
            if (!variantItems.length) return null
            return <section key={variant.id} id={variant.id} className="tv-package-section" aria-labelledby={`${variant.id}-title`}>
              <div className="tv-package-heading">
                <h3 id={`${variant.id}-title`}>{variant.title}</h3>
                <p>{variant.description}</p>
              </div>
              <PackageCarousel count={variantItems.length} label={variant.title}>
                {variantItems.map((item) => <PackageCard key={`${item.id}-${province?.slug || ''}`} item={item} province={province} />)}
              </PackageCarousel>
            </section>
          }) : <PackageCarousel count={items.length} label={group.title}>{items.map((item) => <PackageCard key={`${item.id}-${province?.slug || ''}`} item={item} province={province} />)}</PackageCarousel>
            : <p className="notice">Hiện chưa có gói đang bán trong danh mục này. Liên hệ để được tư vấn.</p>}
        </div>
      </section>
    })}
  </div>
}
