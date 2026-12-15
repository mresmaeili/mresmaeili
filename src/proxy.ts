import createMiddleware from 'next-intl/middleware';
import {routing} from './i18n/routing';
 
export default createMiddleware(routing);
 
export const config = {
  // Match only internationalized pathnames
  matcher: [
      '/',
      '/((?!api|_next|_vercel|og(?:/|$)|(?:llms\\.txt|robots\\.txt|sitemap\\.xml|favicon\\.ico)$|.*\\..*).*)',
      '/(en|id)/:path*'
    ]
};