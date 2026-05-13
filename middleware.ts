import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const session = request.cookies.get('session')

  const isProtectedPath = request.nextUrl.pathname.startsWith('/shop') || 
                          request.nextUrl.pathname.startsWith('/cart') || 
                          request.nextUrl.pathname.startsWith('/community')

  if (!session && isProtectedPath) {
    return NextResponse.redirect(new URL('/auth/login', request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/shop/:path*', '/shop', '/cart/:path*', '/cart', '/community/:path*', '/community'],
}
