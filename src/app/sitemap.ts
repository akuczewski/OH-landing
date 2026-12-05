import { MetadataRoute } from 'next';
import { SITE } from '@/lib/site';
import { expertPath } from '@/lib/consultationFormat';
import { getExperts } from '@/lib/consultations';
import { getLandingArticles, getLandingRecipes } from '@/lib/content';
import { KB_PATH, articlePath, recipePath } from '@/lib/jsonld';

// Sitemapa odświeżana co godzinę, razem z treściami z CMS (artykuły i przepisy).
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const baseUrl = SITE.url;
    const [experts, articles, recipes] = await Promise.all([getExperts(), getLandingArticles(), getLandingRecipes()]);
    const lastContentUpdate = [...articles, ...recipes]
        .map((e) => e.updatedAt)
        .filter((d): d is string => !!d)
        .sort()
        .pop();

    return [
        {
            url: `${baseUrl}`,
            lastModified: new Date(),
            changeFrequency: 'weekly',
            priority: 1,
        },
        {
            url: `${baseUrl}/o-nas`,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/cennik`,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/opinie`,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/pobierz`,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.9,
        },
        {
            url: `${baseUrl}/kontakt`,
            lastModified: new Date(),
            changeFrequency: 'yearly',
            priority: 0.5,
        },
        {
            url: `${baseUrl}/media`,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.5,
        },
        {
            url: `${baseUrl}/konsultacje`,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.6,
        },
        {
            // /regulamin renderuje ten sam dokument i ma canonical → /polityka-prywatnosci,
            // więc w sitemapie zostaje tylko wersja kanoniczna.
            url: `${baseUrl}/polityka-prywatnosci`,
            lastModified: new Date(),
            changeFrequency: 'yearly',
            priority: 0.3,
        },
        {
            url: `${baseUrl}/cookies`,
            lastModified: new Date(),
            changeFrequency: 'yearly',
            priority: 0.3,
        },
        {
            url: `${baseUrl}${KB_PATH}`,
            lastModified: lastContentUpdate ? new Date(lastContentUpdate) : new Date(),
            changeFrequency: 'weekly',
            priority: 0.8,
        },
        ...articles.map((a) => ({
            url: `${baseUrl}${articlePath(a.slug)}`,
            lastModified: new Date(a.updatedAt ?? a.publishedAt ?? Date.now()),
            changeFrequency: 'monthly' as const,
            priority: 0.7,
            images: a.image ? [a.image.url] : undefined,
        })),
        ...recipes.map((r) => ({
            url: `${baseUrl}${recipePath(r.slug)}`,
            lastModified: new Date(r.updatedAt ?? r.publishedAt ?? Date.now()),
            changeFrequency: 'monthly' as const,
            priority: 0.6,
            images: r.image ? [r.image.url] : undefined,
        })),
        ...experts.map((expert) => ({
            url: `${baseUrl}${expertPath(expert)}`,
            lastModified: new Date(),
            changeFrequency: 'monthly' as const,
            priority: 0.7,
        })),
    ];
}
