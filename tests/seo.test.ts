import { test } from 'node:test'
import assert from 'node:assert/strict'
import { catalogRedirect } from '../src/lib/catalogRedirect'
import { breadcrumbData, packageMetadata, serializeJsonLd, siteUrl } from '../src/lib/seo'
import type { Package } from '../src/payload-types'

test('legacy package URLs redirect once and remove only regional filters', () => {
  const input = new URL('https://example.com/goi-cuoc/netvt1?khu-vuc=other&pham-vi=outer&gclid=a%2Bb%2Fc&utm_source=google&utm_content=one&utm_content=two&gbraid=abc&wbraid=xyz#gia')
  const target = catalogRedirect(input)!
  assert.equal(target.pathname, '/internet/netvt1')
  assert.equal(target.searchParams.has('khu-vuc'), false)
  assert.equal(target.searchParams.has('pham-vi'), false)
  for (const key of ['gclid', 'utm_source', 'utm_content', 'gbraid', 'wbraid']) {
    assert.deepEqual(target.searchParams.getAll(key), input.searchParams.getAll(key))
  }
  assert.equal(target.hash, '#gia')
  assert.equal(catalogRedirect(target), undefined)
  assert.equal(input.pathname, '/goi-cuoc/netvt1')
})

test('all old pricing filters normalize without redirect loops or lost tracking', () => {
  for (const path of ['/internet', '/internet/netvt1', '/internet/tv360', '/internet/khu-vuc/da-nang']) {
    for (const query of ['khu-vuc=metro', 'khu-vuc=other', 'khu-vuc=ha-noi', 'pham-vi=outer', 'khu-vuc=&khu-vuc=other&pham-vi=']) {
      const target = catalogRedirect(new URL(`https://example.com${path}?${query}`))!
      assert.equal(target.href, `https://example.com${path}`)
      assert.equal(catalogRedirect(target), undefined)
    }
    assert.equal(catalogRedirect(new URL(`https://example.com${path}?gclid=123&utm_source=google`)), undefined)
  }
  assert.equal(catalogRedirect(new URL('https://example.com/admin?khu-vuc=other')), undefined)
  assert.equal(catalogRedirect(new URL('https://example.com/internets?khu-vuc=other')), undefined)
})

const item = {
  name: 'MESHVT3', slug: 'meshvt3', speed: 500, speedMax: 1000,
  description: 'Internet cho nhà nhiều tầng.',
} as Package

test('package metadata uses the configured slug and accurate speed range', () => {
  const metadata = packageMetadata(item)
  assert.deepEqual(metadata.title, { absolute: 'Gói MESHVT3 Viettel 500 Mbps – 1 Gbps | Giá & đăng ký' })
  assert.equal(metadata.description, item.description)
  assert.equal(metadata.alternates?.canonical, siteUrl('/internet/meshvt3'))
  assert.equal(metadata.openGraph?.url, metadata.alternates?.canonical)
  const override = packageMetadata({ ...item, seoTitle: '  Tiêu đề riêng  ', seoDescription: '  Mô tả riêng  ' })
  assert.deepEqual(override.title, { absolute: 'Tiêu đề riêng' })
  assert.equal(override.description, 'Mô tả riêng')
})

test('breadcrumb JSON-LD has absolute canonical URLs and safely escapes CMS text', () => {
  const data = breadcrumbData([{ name: 'Internet', path: '/internet' }, { name: '</script><script>alert(1)</script>', path: '/internet/meshvt3' }])
  assert.deepEqual(data.itemListElement.map(item => item.position), [1, 2])
  assert.equal(data.itemListElement[1].item, siteUrl('/internet/meshvt3'))
  const json = serializeJsonLd(data)
  assert.equal(json.includes('<'), false)
  assert.deepEqual(JSON.parse(json), data)
})
