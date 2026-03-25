import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const session = request.cookies.get('session');
  const path = request.nextUrl.pathname;

  const isAuthRoute = path.startsWith('/login') || path.startsWith('/register');
  const isProtected = path.startsWith('/dashboard') || path.startsWith('/empresas') || path.startsWith('/consultor');

  if (!session && isProtected) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // Si hay sesión y está en rutas auth, redirigir a dashboard
  if (session && isAuthRoute) {
    // Por ahora redirigimos al de consultor, idealmente se lee el rol de la cookie
    return NextResponse.redirect(new URL('/consultor/dashboard', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|\\.png|\\.jpg).*)',
  ],
};
