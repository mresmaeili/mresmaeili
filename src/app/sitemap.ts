import { getPosts } from '@/app/utils'
import { baseURL, routes as enabledRoutes } from '@/app/resources'
import { routing } from '@/i18n/routing'

export default async function sitemap() {
    const locales = routing.locales;
    const activeRoutes = Object.entries(enabledRoutes).filter(([, enabled]) => enabled);

    const blogs = enabledRoutes["/blog"]
        ? locales.flatMap((locale) =>
            getPosts('blog', locale).map((post) => ({
            url: `https://${baseURL}/${locale}/blog/${post.slug}`,
            lastModified: post.metadata.publishedAt,
            }))
        )
        : [];

    const works = enabledRoutes["/work"]
        ? locales.flatMap((locale) =>
            getPosts('work', locale).map((post) => ({
            url: `https://${baseURL}/${locale}/work/${post.slug}`,
            lastModified: post.metadata.publishedAt,
            }))
        )
        : [];

    const pages = locales.flatMap((locale) =>
        activeRoutes.map(([route]) => ({
            url: `https://${baseURL}/${locale}${route === "/" ? "" : route}`,
            lastModified: new Date().toISOString().split('T')[0],
        }))
    );

    return [...pages, ...blogs, ...works];
}