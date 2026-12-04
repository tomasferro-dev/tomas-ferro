import { NextResponse, type NextRequest } from 'next/server';
import { isLang, pickLang } from '@/lib/i18n';

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (isLang(pathname.split('/')[1])) return NextResponse.next();
  const url = request.nextUrl.clone();
  url.pathname = `/${pickLang(request.headers.get('accept-language'))}${pathname === '/' ? '' : pathname}`;
  return NextResponse.redirect(url);
}

export const config = { matcher: ['/((?!api|_next|.*\..*).*)'] };
