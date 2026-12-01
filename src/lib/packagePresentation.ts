import type { Package } from '@/payload-types'
import type { Region } from './format'

function hasHanoiPricing(item: Package) {
  return item.prices.some((price) => price.region === 'hanoi_inner' || price.region === 'hanoi_outer_provinces')
}

export function packagePrice(item: Package, region: Region) {
  if (hasHanoiPricing(item)) {
    // Storefront policy: Hanoi and HCMC share the Hanoi rate; other provinces use the lower rate.
    // Keep source tariff keys intact in the imported database.
    const area = region === 'metro' ? 'hanoi_inner' : 'hanoi_outer_provinces'
    return item.prices.find((entry) => entry.region === area)
  }
  return item.prices.find((entry) => entry.region === region) ??
    item.prices.find((entry) => entry.region === 'reference')
}

export function packageSpeed(item: Pick<Package, 'speed' | 'speedMax'>) {
  const lower = speedLabel(item.speed)
  const upper = item.speedMax != null && item.speedMax > item.speed ? speedLabel(item.speedMax) : undefined
  return `${lower.value} ${lower.unit}${upper ? ` – ${upper.value} ${upper.unit}` : ''}`
}

export function speedLabel(speed: number) {
  return speed >= 1000 ? { value: String(speed / 1000), unit: 'Gbps' } : { value: String(speed), unit: 'Mbps' }
}

export function packagePriceUnit(item: Pick<Package, 'priceUnit'>) {
  return item.priceUnit?.trim() || '/tháng'
}
