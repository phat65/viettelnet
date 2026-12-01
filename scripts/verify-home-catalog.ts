import assert from 'node:assert/strict'
import { getPayload } from 'payload'
import config from '../src/payload.config'
import { homeCatalog, supersededPackageSlugs } from '../src/migrations/data/viettel-home-20261130'
import { up } from '../src/migrations/20261130_160000_viettel_home_catalog'
import { up as updateRegionCopy } from '../src/migrations/20261201_140000_two_region_copy'

const oldRegionNote = 'Hai mức giá dành cho nội thành Hà Nội và ngoại thành Hà Nội/các tỉnh thành. Ranh giới khu vực tính cước được xác nhận theo địa chỉ lắp đặt.'
const currentRegionNote = 'Hà Nội và TP.HCM áp dụng chung một mức giá. Các tỉnh khác áp dụng mức giá thấp hơn. Giá và khả năng cung cấp được xác nhận theo địa chỉ lắp đặt.'
const expectedArticle = (article: unknown) => JSON.parse(JSON.stringify(article).replaceAll(oldRegionNote, currentRegionNote))

const database = new URL(process.env.DATABASE_URL!)
if (process.env.CATALOG_TEST_MODE !== '1' || database.pathname !== '/viettel_catalog_test' || database.port !== '5434') {
  throw new Error('Integration fixtures require the isolated catalog database on port 5434.')
}
const payload = await getPayload({ config })
try {
  const all = await payload.find({ collection: 'packages', pagination: false, depth: 0 })
  assert.equal(all.totalDocs, 33)
  assert.equal(all.docs.filter((item) => item.status === 'published').length, 20)
  for (const entry of homeCatalog) {
    const actual = all.docs.find((item) => item.slug === entry.slug)!
    assert.ok(actual, entry.slug)
    assert.deepEqual(actual.prices.map(({ region, monthlyPrice }) => ({ region, monthlyPrice })), entry.prices.map(({ region, monthlyPrice }) => ({ region, monthlyPrice })))
    assert.deepEqual(actual.equipment?.map((item) => item.name) ?? [], entry.equipment)
    assert.deepEqual(actual.detailContent, expectedArticle(entry.detailContent))
    assert.equal(actual.conditions, entry.conditions.replaceAll(oldRegionNote, currentRegionNote))
    assert.equal(actual.speedMax ?? undefined, entry.speedMax)
  }
  assert.ok(all.docs.filter((item) => supersededPackageSlugs.includes(item.slug)).every((item) => item.status === 'draft'))
  const active = all.docs.find((item) => item.slug === 'netvt1')!
  const archived = all.docs.find((item) => item.slug === 'giga1')!
  const custom = await payload.create({ collection: 'packages', data: {
    name: 'Admin custom', slug: 'admin-custom', catalogGroup: 'business', category: 'internet', speed: 100,
    description: 'Custom content', conditions: 'Custom conditions', status: 'published', prices: [{ region: 'reference', monthlyPrice: 123456 }],
  } })
  const leads = await Promise.all([active, archived].map((item) => payload.create({ collection: 'leads', data: { phone: '0912345678', area: 'Isolated migration test', package: item.id, status: 'new' } })))
  // Simulate a pre-import state: old pricing/content, published legacy entry, and existing leads.
  await payload.update({ collection: 'packages', id: active.id, data: { prices: [{ region: 'metro', monthlyPrice: 999999 }], description: 'Previous content' } })
  await payload.update({ collection: 'packages', id: archived.id, data: { status: 'published' } })
  await up({ db: payload.db.drizzle } as Parameters<typeof up>[0])
  await up({ db: payload.db.drizzle } as Parameters<typeof up>[0])
  await updateRegionCopy({ db: payload.db.drizzle } as Parameters<typeof updateRegionCopy>[0])
  await updateRegionCopy({ db: payload.db.drizzle } as Parameters<typeof updateRegionCopy>[0])
  assert.equal((await payload.count({ collection: 'packages' })).totalDocs, 34)
  const after = await payload.findByID({ collection: 'packages', id: active.id, depth: 0 })
  assert.equal(after.slug, 'netvt1')
  assert.equal(after.prices.length, 2)
  assert.equal(after.prices[0].monthlyPrice, 235000)
  assert.deepEqual(after.detailContent, expectedArticle(homeCatalog.find((entry) => entry.slug === 'netvt1')!.detailContent))
  assert.equal((await payload.findByID({ collection: 'packages', id: archived.id })).status, 'draft')
  assert.equal((await payload.findByID({ collection: 'packages', id: custom.id })).prices[0].monthlyPrice, 123456)
  for (const [index, lead] of leads.entries()) {
    assert.equal((await payload.findByID({ collection: 'leads', id: lead.id, depth: 0 })).package, [active, archived][index].id)
    await payload.delete({ collection: 'leads', id: lead.id })
  }
  await payload.delete({ collection: 'packages', id: custom.id })
  console.log('PASS: 20 published packages / 35 prices; 13 archived; repeat import keeps IDs, leads and unrelated admin packages.')
} finally {
  await payload.destroy()
}
process.exit(0)
