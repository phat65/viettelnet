import { test } from 'node:test'
import assert from 'node:assert/strict'
import { homeCatalog } from '../src/migrations/data/viettel-home-20261130'
import { packagePrice, packageSpeed } from '../src/lib/packagePresentation'
import { validatePackageSlug } from '../src/lib/catalogRoutes'
import type { Package } from '../src/payload-types'

test('Viettel Home import covers all 35 source prices, including the two TV variants', () => {
  const expected: Record<string, number[]> = {
    netvt1: [235000, 195000], netvt2: [265000, 240000], meshvt1: [255000, 210000], meshvt2: [289000, 245000], meshvt3: [359000, 299000],
    'netvt1-giaitri': [255000, 215000], 'netvt2-giaitri': [285000, 260000], 'meshvt1-giaitri': [275000, 230000], 'meshvt2-giaitri': [309000, 265000], 'meshvt3-giaitri': [379000, 319000],
    'netvt1-truyen-hinh-box': [275000, 235000], 'netvt2-truyen-hinh-box': [305000, 280000], 'meshvt1-truyen-hinh-box': [295000, 250000], 'meshvt2-truyen-hinh-box': [329000, 285000], 'meshvt3-truyen-hinh-box': [399000, 339000],
    vip200: [800000], vip500: [1900000], vip600: [6600000], pub25: [700000], pub50: [1000000],
  }
  assert.equal(homeCatalog.length, 20)
  assert.equal(new Set(homeCatalog.map((entry) => entry.slug)).size, 20)
  assert.equal(homeCatalog.flatMap((entry) => entry.prices).length, 35)
  for (const entry of homeCatalog) {
    assert.equal(validatePackageSlug(entry.slug), true)
    assert.deepEqual(entry.prices.map((price) => price.monthlyPrice), expected[entry.slug], entry.slug)
    assert.ok(entry.detailContent.root.children.length >= 12)
    assert.equal(entry.sourceUrl, 'https://viettelhome.com.vn/')
    assert.ok(entry.sourceNotes)
    if (entry.catalogGroup === 'business' || entry.catalogGroup === 'boarding') {
      assert.deepEqual(entry.equipment, [])
      assert.equal(entry.detailSourceUrl, undefined)
      assert.equal(entry.prices[0].activationFee, undefined)
      assert.equal(entry.prices[0].region, 'reference')
    }
  }
  assert.ok(!homeCatalog.find((entry) => entry.slug === 'meshvt3')!.equipment.some((name) => /TV|truyền hình/i.test(name)))
})

test('Hanoi and HCMC share the higher rate, other provinces use the lower rate', () => {
  const entry = homeCatalog.find((entry) => entry.slug === 'netvt1')!
  const item: Package = { ...entry, equipment: entry.equipment.map((name) => ({ name })), id: 1, status: 'published', createdAt: '', updatedAt: '' }
  assert.equal(packagePrice(item, 'metro')?.monthlyPrice, 235000)
  assert.equal(packagePrice(item, 'other')?.monthlyPrice, 195000)
  assert.equal(packagePrice({ ...item, prices: [item.prices[0]] }, 'other'), undefined)
  assert.equal(packageSpeed({ speed: 500, speedMax: 1000 }), '500 Mbps – 1 Gbps')
  assert.equal(packageSpeed({ speed: 300 }), '300 Mbps')
})
