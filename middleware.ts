import { getToken } from 'next-auth/jwt';
import { NextRequest, NextResponse } from 'next/server';

export async function middleware(request: NextRequest) {
  const user = await getToken({
    req: request,
    secret: process.env.NEXTAUTH_SECRET,
  });

  const { pathname } = request.nextUrl;

  if (pathname.startsWith('/admin') && (!user || user.role !== 'admin')) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  if (pathname.startsWith('/code/redeem') && (!user || user.role !== 'admin')) {
    return NextResponse.redirect(new URL('/', request.url));
  }

  // if (user && user?.role === 'admin' && !pathname.startsWith('/login')) {
  //   // @ts-ignore
  //   if (Date.now() >= user.exp * 1000) {
  //     return NextResponse.redirect(new URL('/login', request.url));
  //   }
  // }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
