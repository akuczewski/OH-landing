// Artykuły i przepisy z bazy wiedzy aplikacji, publikowane na landingu (SEO).
// SPEC-landing-seo-tresci.md, faza 2. O tym, co trafia na stronę, decyduje ekspertka
// polem `landingVisibility` w Strapi: puste = brak na landingu, "full" = cała treść,
// "paywall" = początek + zachęta do aplikacji (cięcie w lib/teaser.ts, po stronie serwera).
//
// Tylko po stronie serwera: token Strapi nigdy nie trafia do przeglądarki, a pełna
// treść wpisów w trybie paywall nie może wyjść poza komponenty serwerowe.

const STRAPI_URL = process.env.STRAPI_URL ?? "https://useful-sparkle-79935e08b6.strapiapp.com";
const STRAPI_API_TOKEN = process.env.STRAPI_API_TOKEN ?? "";

/** ISR: zmiana pola w CMS widoczna na stronie najpóźniej po godzinie. */
export const CONTENT_REVALIDATE = 3600;

export type LandingVisibility = "full" | "paywall";

export type ContentImage = { url: string; width: number | null; height: number | null; alt: string };

export type ArticleEntry = {
    slug: string;
    title: string;
    content: string;
    visibility: LandingVisibility;
    tag: string | null;
    author: string | null;
    readTime: number | null;
    image: ContentImage | null;
    publishedAt: string | null;
    updatedAt: string | null;
};

export type RecipeIngredient = { name: string; amount: number | null; unit: string | null; weight: number | null };

export type RecipeEntry = {
    slug: string;
    name: string;
    description: string | null;
    preparation: string;
    visibility: LandingVisibility;
    /** kcal CAŁEGO przepisu (tak jak w CMS); na porcję liczy strona. */
    kcal: number | null;
    servings: number;
    prepTime: number | null;
    mealSlot: string | null;
    tags: string[];
    author: string | null;
    macros: { protein: number; carbs: number; fat: number; fiber: number } | null;
    ingredients: RecipeIngredient[];
    image: ContentImage | null;
    publishedAt: string | null;
    updatedAt: string | null;
};

type StrapiMedia = {
    url?: string;
    width?: number;
    height?: number;
    alternativeText?: string | null;
    formats?: Record<string, { url?: string; width?: number; height?: number } | undefined>;
} | null;

const VISIBILITIES: readonly LandingVisibility[] = ["full", "paywall"];

function isVisible(v: unknown): v is LandingVisibility {
    return VISIBILITIES.includes(v as LandingVisibility);
}

function absoluteUrl(url: string): string {
    return url.startsWith("http") ? url : `${STRAPI_URL}${url}`;
}

/** Wersja zdjęcia nie większa niż potrzeba (oryginały ze Strapi mają nawet 6000 px). */
function toImage(media: StrapiMedia | undefined, alt: string): ContentImage | null {
    if (!media?.url) return null;
    const best = media.formats?.large ?? media.formats?.medium;
    const src = best?.url ? best : media;
    return {
        url: absoluteUrl(src.url!),
        width: src.width ?? null,
        height: src.height ?? null,
        alt: media.alternativeText?.trim() || alt,
    };
}

function clean(s: unknown): string | null {
    return typeof s === "string" && s.trim() ? s.trim() : null;
}

/** Wspólny filtr: tylko wpisy oznaczone przez ekspertkę i z adresem (slug). */
const VISIBILITY_FILTER =
    "filters[landingVisibility][$in][0]=full&filters[landingVisibility][$in][1]=paywall&filters[slug][$notNull]=true";

async function strapiGet<T>(path: string): Promise<{ data: T[]; pageCount: number } | null> {
    try {
        const res = await fetch(`${STRAPI_URL}/api/${path}`, {
            headers: STRAPI_API_TOKEN ? { Authorization: `Bearer ${STRAPI_API_TOKEN}` } : {},
            next: { revalidate: CONTENT_REVALIDATE, tags: ["landing-content"] },
        });
        if (!res.ok) {
            console.warn(`[Strapi] ${path.split("?")[0]} nie-OK: ${res.status}`);
            return null;
        }
        const json = await res.json();
        return { data: json?.data ?? [], pageCount: json?.meta?.pagination?.pageCount ?? 1 };
    } catch (error) {
        console.error(`[Strapi] ${path.split("?")[0]} błąd:`, error);
        return null;
    }
}

/** Wszystkie strony wyniku (pageSize 100), żeby lista nie ucinała się po 100 wpisach. */
async function strapiGetAll<T>(path: string): Promise<T[]> {
    const out: T[] = [];
    for (let page = 1; page <= 20; page++) {
        const res = await strapiGet<T>(`${path}&pagination[page]=${page}&pagination[pageSize]=100`);
        if (!res) break;
        out.push(...res.data);
        if (page >= res.pageCount) break;
    }
    return out;
}

// ---------- Artykuły ----------

type StrapiArticle = {
    slug?: string;
    title?: string;
    content?: string;
    landingVisibility?: string | null;
    tag?: string | null;
    author?: string | null;
    readTime?: number | null;
    thumbnail?: StrapiMedia;
    publishedAt?: string | null;
    updatedAt?: string | null;
};

const ARTICLE_POPULATE =
    "populate[thumbnail][fields][0]=url&populate[thumbnail][fields][1]=width&populate[thumbnail][fields][2]=height&populate[thumbnail][fields][3]=formats&populate[thumbnail][fields][4]=alternativeText";

function toArticle(e: StrapiArticle): ArticleEntry | null {
    // Druga linia obrony obok filtra w zapytaniu: bez oznaczenia nic nie wychodzi na stronę.
    if (!isVisible(e.landingVisibility) || !e.slug || !e.title) return null;
    const title = e.title.trim();
    return {
        slug: e.slug,
        title,
        content: e.content ?? "",
        visibility: e.landingVisibility,
        tag: clean(e.tag),
        author: clean(e.author),
        readTime: e.readTime ?? null,
        image: toImage(e.thumbnail, title),
        publishedAt: e.publishedAt ?? null,
        updatedAt: e.updatedAt ?? null,
    };
}

export async function getLandingArticles(): Promise<ArticleEntry[]> {
    const rows = await strapiGetAll<StrapiArticle>(`articles?${VISIBILITY_FILTER}&${ARTICLE_POPULATE}&sort=publishedAt:desc`);
    return rows.map(toArticle).filter((a): a is ArticleEntry => a !== null);
}

export async function getLandingArticle(slug: string): Promise<ArticleEntry | null> {
    const res = await strapiGet<StrapiArticle>(
        `articles?${VISIBILITY_FILTER}&filters[slug][$eq]=${encodeURIComponent(slug)}&${ARTICLE_POPULATE}`,
    );
    const article = res?.data[0] ? toArticle(res.data[0]) : null;
    return article?.slug === slug ? article : null;
}

// ---------- Przepisy ----------

type StrapiRecipe = {
    slug?: string;
    name?: string;
    description?: string | null;
    preparation?: string | null;
    landingVisibility?: string | null;
    kcal?: number | null;
    servings?: number | null;
    prepTime?: number | null;
    mealSlot?: string | null;
    mealSlots?: unknown;
    tags?: string | null;
    author?: string | null;
    macros?: { protein?: number; carbs?: number; fat?: number; fiber?: number } | null;
    ingredients?: { name?: string; amount?: number | string | null; unit?: string | null; weight?: number | string | null }[];
    image?: StrapiMedia;
    publishedAt?: string | null;
    updatedAt?: string | null;
};

const RECIPE_IMAGE_POPULATE =
    "populate[image][fields][0]=url&populate[image][fields][1]=width&populate[image][fields][2]=height&populate[image][fields][3]=formats&populate[image][fields][4]=alternativeText";

function num(v: unknown): number | null {
    const n = typeof v === "string" ? parseFloat(v) : typeof v === "number" ? v : NaN;
    return Number.isFinite(n) ? n : null;
}

function toRecipe(e: StrapiRecipe): RecipeEntry | null {
    if (!isVisible(e.landingVisibility) || !e.slug || !e.name) return null;
    const name = e.name.trim();
    const slots = Array.isArray(e.mealSlots) ? (e.mealSlots as unknown[]).filter((s): s is string => typeof s === "string") : [];
    return {
        slug: e.slug,
        name,
        description: clean(e.description),
        preparation: e.preparation ?? "",
        visibility: e.landingVisibility,
        kcal: num(e.kcal),
        servings: Math.max(1, num(e.servings) ?? 1),
        prepTime: num(e.prepTime) || null,
        mealSlot: clean(e.mealSlot) ?? slots[0] ?? null,
        tags: (e.tags ?? "")
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean),
        author: clean(e.author),
        macros: e.macros
            ? {
                  protein: num(e.macros.protein) ?? 0,
                  carbs: num(e.macros.carbs) ?? 0,
                  fat: num(e.macros.fat) ?? 0,
                  fiber: num(e.macros.fiber) ?? 0,
              }
            : null,
        ingredients: (e.ingredients ?? [])
            .filter((i) => i.name?.trim())
            .map((i) => ({ name: i.name!.trim(), amount: num(i.amount), unit: clean(i.unit), weight: num(i.weight) })),
        image: toImage(e.image, name),
        publishedAt: e.publishedAt ?? null,
        updatedAt: e.updatedAt ?? null,
    };
}

/** Lista do kafelków: bez składników i sposobu przygotowania (nie są potrzebne na liście). */
export async function getLandingRecipes(): Promise<RecipeEntry[]> {
    const fields = ["name", "slug", "description", "landingVisibility", "kcal", "servings", "prepTime", "mealSlot", "mealSlots", "tags", "publishedAt", "updatedAt"]
        .map((f, i) => `fields[${i}]=${f}`)
        .join("&");
    const rows = await strapiGetAll<StrapiRecipe>(`recipes?${VISIBILITY_FILTER}&${fields}&${RECIPE_IMAGE_POPULATE}&sort=publishedAt:desc`);
    return rows.map(toRecipe).filter((r): r is RecipeEntry => r !== null);
}

export async function getLandingRecipe(slug: string): Promise<RecipeEntry | null> {
    const res = await strapiGet<StrapiRecipe>(
        `recipes?${VISIBILITY_FILTER}&filters[slug][$eq]=${encodeURIComponent(slug)}&${RECIPE_IMAGE_POPULATE}&populate[ingredients]=true&populate[macros]=true`,
    );
    const recipe = res?.data[0] ? toRecipe(res.data[0]) : null;
    return recipe?.slug === slug ? recipe : null;
}
