// src/middleware.ts

import { NextRequest, NextResponse } from 'next/server'

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  const session = request.cookies.get('admin_session')?.value
  const isAuthenticated = session === 'authenticated'

  // Root "/" → dashboard if logged in, else login
  if (pathname === '/') {
    return NextResponse.redirect(
      new URL(isAuthenticated ? '/admin/dashboard' : '/admin/login', request.url)
    )
  }

  // Already logged in and hitting login page → send to dashboard
  if (pathname === '/admin/login') {
    if (isAuthenticated) {
      return NextResponse.redirect(new URL('/admin/dashboard', request.url))
    }
    return NextResponse.next()
  }

  // All other /admin/* routes require auth
  if (pathname.startsWith('/admin')) {
    if (!isAuthenticated) {
      const loginUrl = new URL('/admin/login', request.url)
      loginUrl.searchParams.set('from', pathname)
      return NextResponse.redirect(loginUrl)
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/', '/admin/:path*'],
}