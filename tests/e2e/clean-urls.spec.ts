import { test, expect } from '@playwright/test'

test('package links and region changes keep a clean URL and remember the selected price', async ({ page }) => {
  await page.goto('/internet/ca-nhan')
  const card = page.locator('.package-card').filter({ has: page.getByRole('heading', { name: 'NETVT1', exact: true }) })
  const original = await card.locator('.price').innerText()
  await card.getByRole('radio', { name: 'Các tỉnh khác', exact: true }).check()
  await expect(card.locator('.price')).not.toHaveText(original)
  for (const link of await card.locator('a').all()) await expect(link).toHaveAttribute('href', '/internet/netvt1')
  await card.locator('.package-illustration').click()
  await expect(page).toHaveURL(/\/internet\/netvt1$/)
  await expect(page.getByRole('radio', { name: 'Các tỉnh khác', exact: true })).toBeChecked()
  await expect(page.locator('.price-details')).toContainText('195.000')
  await page.reload()
  await expect(page.getByRole('radio', { name: 'Các tỉnh khác', exact: true })).toBeChecked()
  await page.getByRole('radio', { name: 'Hà Nội & TP.HCM', exact: true }).check()
  await expect(page.locator('.price-details')).toContainText('235.000')
  await expect(page).toHaveURL(/\/internet\/netvt1$/)
})

test('province links keep the installation province without adding query parameters', async ({ page }) => {
  await page.goto('/internet/khu-vuc/da-nang')
  const card = page.locator('.package-card').filter({ has: page.getByRole('heading', { name: 'NETVT1', exact: true }) })
  await card.locator('.package-illustration').click()
  await expect(page).toHaveURL(/\/internet\/netvt1$/)
  await expect(page.locator('.package-province')).toContainText('Đà Nẵng')
  await page.reload()
  await expect(page.getByRole('radio', { name: 'Các tỉnh khác', exact: true })).toBeChecked()
  await page.getByRole('button', { name: 'Đăng ký gói NETVT1', exact: true }).click()
  await expect(page.getByRole('dialog').getByRole('combobox', { name: 'Tỉnh / thành phố *', exact: true })).toHaveValue('48')
})

test('old URLs redirect permanently in one hop while preserving Google Ads attribution', async ({ request, page }) => {
  for (const path of ['/internet/netvt1', '/goi-cuoc/netvt1']) {
    const response = await request.get(`${path}?khu-vuc=metro&pham-vi=inner&gclid=test%2Bclick&utm_source=google&gbraid=abc&wbraid=xyz`, { maxRedirects: 0 })
    expect(response.status()).toBe(308)
    const target = new URL(response.headers().location, response.url())
    expect(target.pathname).toBe('/internet/netvt1')
    expect(target.searchParams.has('khu-vuc')).toBe(false)
    expect(target.searchParams.has('pham-vi')).toBe(false)
    expect(target.searchParams.get('gclid')).toBe('test+click')
    expect(target.searchParams.get('utm_source')).toBe('google')
    expect(target.searchParams.get('gbraid')).toBe('abc')
    expect(target.searchParams.get('wbraid')).toBe('xyz')
    expect((await request.get(target.href, { maxRedirects: 0 })).status()).toBe(200)
  }
  await page.goto('/internet/netvt1?gclid=test-click&utm_source=google')
  const url = page.url()
  await page.getByRole('radio', { name: 'Các tỉnh khác', exact: true }).check()
  expect(page.url()).toBe(url)
  expect(new URL((await page.locator('link[rel="canonical"]').getAttribute('href'))!).search).toBe('')
})

test('canonical metadata, server breadcrumbs and sitemap use the same public paths', async ({ page, request }) => {
  for (const path of ['/internet', '/internet/ca-nhan', '/internet/netvt1', '/internet/khu-vuc/da-nang']) {
    await page.goto(path)
    const canonical = new URL((await page.locator('link[rel="canonical"]').getAttribute('href'))!)
    expect(canonical.pathname).toBe(path)
    expect(canonical.search).toBe('')
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', canonical.href)
    const breadcrumb = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!)
    expect(breadcrumb['@type']).toBe('BreadcrumbList')
    expect(breadcrumb.itemListElement.at(-1).item).toBe(canonical.href)
    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1)
  }
  const html = await (await request.get('/internet/netvt1')).text()
  expect(html).toContain('application/ld+json')
  const xml = await (await request.get('/sitemap.xml')).text()
  expect(xml).toContain('/internet/netvt1</loc>')
  expect(xml).not.toContain('khu-vuc=')
  expect(xml).not.toContain('/goi-cuoc/')
  const missing = await request.get('/internet/khong-co-goi-nay')
  expect(missing.status()).toBe(404)
})

test('region controls still work when session storage is disabled', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'sessionStorage', { get() { throw new DOMException('Storage disabled', 'SecurityError') } })
  })
  await page.goto('/internet/netvt1')
  await page.getByRole('radio', { name: 'Các tỉnh khác', exact: true }).check()
  await expect(page.locator('.price-details')).toContainText('195.000')
  await expect(page).toHaveURL(/\/internet\/netvt1$/)
})
