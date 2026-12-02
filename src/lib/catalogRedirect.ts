// Remove only obsolete pricing filters; preserve Ads attribution and other query values.
export function catalogRedirect(input: URL): URL | undefined {
  const url = new URL(input)
  const legacy = /^\/goi-cuoc\/[^/]+$/.test(url.pathname)
  if (!legacy && url.pathname !== '/internet' && !url.pathname.startsWith('/internet/')) return
  const hasFilters = url.searchParams.has('khu-vuc') || url.searchParams.has('pham-vi')
  if (!legacy && !hasFilters) return
  if (legacy) url.pathname = url.pathname.replace('/goi-cuoc/', '/internet/')
  url.searchParams.delete('khu-vuc')
  url.searchParams.delete('pham-vi')
  return url
}
