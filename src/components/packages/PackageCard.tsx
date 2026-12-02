'use client'

import Link from 'next/link'
import type { Package } from '@/payload-types'
import { packagePrice, packagePriceUnit, packageSpeed } from '@/lib/packagePresentation'
import { Icon } from '@/components/ui/Icon'
import { RegionPicker } from './RegionPicker'
import type { InternetProvince } from '@/lib/provinces'
import { RegistrationButton } from '@/components/forms/RegistrationButton'
import { packagePath } from '@/lib/catalogRoutes'
import { usePackageRegion } from './usePackageRegion'

export function PackageCard({ item, province }: { item: Package; province?: InternetProvince }) {
  const selection = usePackageRegion(item.slug)
  const region = province?.region || selection.region
  const price = packagePrice(item, region)
  const href = packagePath(item.slug)
  const rememberSelection = () => selection.remember(province?.slug || region)
  return <article className={`package-card${item.catalogGroup === 'ultra' ? ' package-card--ultra' : ''}`}>
    <Link className="package-illustration" href={href} onClick={rememberSelection} aria-label={`Khám phá chi tiết ${item.name}`}>{item.image && typeof item.image === 'object' && item.image.url
      ? <img src={item.image.url} alt={item.image.alt} width="100" height="80" />
      : item.catalogGroup === 'offers' ? <Icon name="gift" width="52" height="52" />
        : <img src={`/images/package-${item.catalogGroup === 'business' ? 'ultra' : item.catalogGroup === 'boarding' ? 'mesh' : item.catalogGroup || 'individual'}.png`} alt="" width="100" height="80" />}</Link>
    <div className="package-card-body">
    <div className="package-name-row"><h3><Link href={href} onClick={rememberSelection}>{item.name}</Link></h3>{item.speed > 0 && <span className="package-bandwidth">{packageSpeed(item)}</span>}</div>
    <div className="package-utilities"><span className="card-label">Tiện ích</span>
      <p>{item.equipment?.map((entry) => entry.name).join(' + ') || item.description}</p>
    </div>
    {province ? <p className="package-province">Khu vực lắp đặt: <strong>{province.name}</strong></p> : <RegionPicker value={region} onChange={selection.selectRegion} />}
    <div className="card-bottom"><div className="card-price" aria-live="polite"><span>{price?.region === 'reference' ? 'Giá tham khảo' : 'Đơn giá'}</span>
      <p className="price">{price ? <>{new Intl.NumberFormat('vi-VN').format(price.monthlyPrice)}đ<small>{packagePriceUnit(item)}</small></> : 'Liên hệ'}</p>
    </div><RegistrationButton packageId={item.id} packageName={item.name} provinceCode={province?.code}>{price ? 'Đăng ký' : 'Tư vấn'}</RegistrationButton></div>
    </div>
  </article>
}
