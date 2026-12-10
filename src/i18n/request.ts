import {notFound} from 'next/navigation';
import {getRequestConfig} from 'next-intl/server';
import {routing, type Locale} from './routing';
 
export default getRequestConfig(async ({requestLocale}) => {
  const locale = await requestLocale;
  const isLocale = (value: string | undefined): value is Locale =>
    routing.locales.some((supportedLocale) => supportedLocale === value);
  if (!isLocale(locale)) notFound();
 
  return {
    locale,
    messages: (await import(`../../messages/${locale}.json`)).default
  };
});