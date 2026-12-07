import { withAuth, type NextRequestWithAuth } from 'next-auth/middleware'
import type { NextFetchEvent, NextRequest } from 'next/server'
import { updateSession } from '@/utils/supabase/middleware'

const authMiddleware = withAuth(
  async function middleware(req) {
    return await updateSession(req)
  },
  {
    callbacks: {
      authorized: ({ token }) => !!token && token.role === 'admin',
    },
    pages: {
      signIn: '/admin/login',
    },
  }
)

export async function proxy(
  req: NextRequest,
  event: NextFetchEvent
) {
  const { pathname } = req.nextUrl
  if (pathname.startsWith('/admin') && !pathname.startsWith('/admin/login')) {
    return authMiddleware(req as NextRequestWithAuth, event)
  }
  return await updateSession(req)
}

export default proxy

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|api/admin/upload|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}
