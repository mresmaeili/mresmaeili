import { baseURL } from '@/app/resources'
import { routing } from '@/i18n/routing'

export default function robots() {
    const localizedPaths = (route: string) =>
        routing.locales.flatMap((locale) => [
            `/${locale}${route === "/" ? "" : route}`,
            ...(route === "/" ? [`/${locale}/`] : []),
        ]);
    const allow = ["/", "/about", "/work", ...localizedPaths("/"), ...localizedPaths("/about"), ...localizedPaths("/work")];
    const disallow = ["/blog", "/gallery", ...localizedPaths("/blog"), ...localizedPaths("/gallery")];

    return {
        rules: [
            {
                userAgent: '*',
                allow,
                disallow,
            },
        ],
        sitemap: `https://${baseURL}/sitemap.xml`,
    }
}