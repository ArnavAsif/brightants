import { withAuth, type NextRequestWithAuth } from 'next-auth/middleware'
import { NextResponse, type NextFetchEvent, type NextRequest } from 'next/server'

const authMiddleware = withAuth(
  function middleware() {
    return NextResponse.next()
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
  return NextResponse.next()
}

export default proxy

export const config = {
  matcher: [
    '/admin/:path*',
  ],
}
