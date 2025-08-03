import { NextRequest, NextResponse } from 'next/server'

export function middleware(request: NextRequest) {
  const token = request.cookies.get('token')?.value
  const isRoot = request.nextUrl.pathname === '/'
  const isProtected = request.nextUrl.pathname.startsWith('/dashboard')

  if (isRoot) {
    return NextResponse.redirect(new URL(token ? '/dashboard' : '/sign-in', request.url))
  }

  if (isProtected && !token) {
    return NextResponse.redirect(new URL('/sign-in', request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/', '/dashboard/:path*'],
}
