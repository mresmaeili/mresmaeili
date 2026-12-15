import createMiddleware from 'next-intl/middleware';
import { NextRequest, NextResponse } from 'next/server';
import {routing} from './i18n/routing';
 
const handleI18nRouting = createMiddleware(routing);

export default function proxy(request: NextRequest) {
  const defaultLocalePrefix = `/${routing.defaultLocale}`;
  const isDefaultLocalePath =
    request.nextUrl.pathname === defaultLocalePrefix ||
    request.nextUrl.pathname.startsWith(`${defaultLocalePrefix}/`);

  if (
    isDefaultLocalePath &&
    request.headers.get('x-next-intl-locale') === routing.defaultLocale
  ) {
    return NextResponse.next();
  }

  return handleI18nRouting(request);
}
 
export const config = {
  // Match only internationalized pathnames
  matcher: [
      '/((?!api|_next|_vercel|og(?:/|$)|(?:llms\\.txt|robots\\.txt|sitemap\\.xml|favicon\\.ico)$|.*\\..*).*)'
    ]
};