import { NextResponse, type NextRequest } from 'next/server'
import { catalogRedirect } from './lib/catalogRedirect'

export function proxy(request: NextRequest) {
  const target = catalogRedirect(new URL(request.url))
  return target ? NextResponse.redirect(target, 308) : NextResponse.next()
}

export const config = { matcher: ['/internet/:path*', '/goi-cuoc/:path*'] }
