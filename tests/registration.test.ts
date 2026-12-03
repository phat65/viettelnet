import { test } from 'node:test'
import assert from 'node:assert/strict'
import { NextRequest } from 'next/server'
import { proxy } from '../src/proxy'
import { registrationSuccessCookie, registrationSuccessPath } from '../src/lib/registration'

test('direct visits to the conversion URL redirect before rendering tracking scripts', () => {
  for (const cookie of ['', `${registrationSuccessCookie}=0`]) {
    const response = proxy(new NextRequest(`https://viettelnet.store${registrationSuccessPath}`, {
      headers: cookie ? { cookie } : {},
    }))
    assert.equal(response.status, 307)
    assert.equal(response.headers.get('location'), 'https://viettelnet.store/')
  }
})

test('a recent registration can reach the confirmation page', () => {
  const response = proxy(new NextRequest(`https://viettelnet.store${registrationSuccessPath}`, {
    headers: { cookie: `${registrationSuccessCookie}=1` },
  }))
  assert.equal(response.headers.get('location'), null)
  assert.equal(response.headers.get('x-middleware-next'), '1')
})

test('the confirmation guard preserves catalog navigation and legacy redirects', () => {
  const page = proxy(new NextRequest('https://viettelnet.store/internet/netvt1'))
  assert.equal(page.headers.get('x-middleware-next'), '1')
  const legacy = proxy(new NextRequest('https://viettelnet.store/goi-cuoc/netvt1'))
  assert.equal(legacy.status, 308)
  assert.equal(legacy.headers.get('location'), 'https://viettelnet.store/internet/netvt1')
})
