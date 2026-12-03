import { NextResponse, type NextRequest } from 'next/server'
import { catalogRedirect } from './lib/catalogRedirect'
import { registrationSuccessCookie, registrationSuccessPath } from './lib/registration'

export function proxy(request: NextRequest) {
  // Redirect before rendering any Google tag, so opening the URL without submitting cannot count.
  if (request.nextUrl.pathname === registrationSuccessPath && request.cookies.get(registrationSuccessCookie)?.value !== '1') {
    return NextResponse.redirect(new URL('/', request.url))
  }
  const target = catalogRedirect(new URL(request.url))
  return target ? NextResponse.redirect(target, 308) : NextResponse.next()
}

export const config = { matcher: ['/internet/:path*', '/goi-cuoc/:path*', '/dang-ky-thanh-cong'] }
