// Dane strukturalne (schema.org) dla stron bazy wiedzy: Article, Recipe, BreadcrumbList,
// CollectionPage. Google używa ich do wyników rozszerzonych (zdjęcie, kcal, czas przy przepisie).

import { SITE } from "@/lib/site";
import type { ArticleEntry, RecipeEntry } from "@/lib/content";
import { MEAL_SLOT_LABELS, excerpt, ingredientAmount, recipeSteps } from "@/lib/teaser";

export const KB_PATH = "/baza-wiedzy";
export const articlePath = (slug: string) => `${KB_PATH}/artykuly/${slug}`;
export const recipePath = (slug: string) => `${KB_PATH}/przepisy/${slug}`;

const abs = (path: string) => `${SITE.url}${path}`;

const PUBLISHER = {
    "@type": "Organization",
    name: SITE.name,
    url: SITE.url,
    logo: { "@type": "ImageObject", url: abs("/logo.png") },
    sameAs: Object.values(SITE.socials),
};

function breadcrumbs(items: { name: string; path: string }[]) {
    return {
        "@type": "BreadcrumbList",
        itemListElement: items.map((it, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: it.name,
            item: abs(it.path),
        })),
    };
}

function author(name: string | null) {
    return name ? { "@type": "Person", name } : PUBLISHER;
}

export function articleJsonLd(a: ArticleEntry, description: string) {
    return {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "Article",
                "@id": `${abs(articlePath(a.slug))}#article`,
                headline: a.title,
                description,
                image: a.image ? [a.image.url] : undefined,
                datePublished: a.publishedAt ?? undefined,
                dateModified: a.updatedAt ?? a.publishedAt ?? undefined,
                author: author(a.author),
                publisher: PUBLISHER,
                mainEntityOfPage: abs(articlePath(a.slug)),
                articleSection: a.tag ?? undefined,
                inLanguage: "pl-PL",
                // W trybie paywall strona pokazuje tylko początek. Ta sama treść trafia
                // do użytkowniczek i do Google, więc nie oznaczamy jej jako ukrytej.
                isAccessibleForFree: a.visibility === "full",
            },
            breadcrumbs([
                { name: "Baza wiedzy", path: KB_PATH },
                { name: a.title, path: articlePath(a.slug) },
            ]),
        ],
    };
}

const minutes = (m: number | null) => (m && m > 0 ? `PT${Math.round(m)}M` : undefined);

export function recipeJsonLd(r: RecipeEntry) {
    const perServing = (v: number | null | undefined) => (v || v === 0 ? Math.round(v / r.servings) : null);
    const kcal = perServing(r.kcal);
    const steps = recipeSteps(r.preparation);
    // Kroki tylko w trybie pełnym: w trybie paywall nie ma ich na stronie, więc nie ma ich też w danych.
    const instructions = r.visibility === "full" ? steps.map((text) => ({ "@type": "HowToStep", text })) : undefined;

    return {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "Recipe",
                "@id": `${abs(recipePath(r.slug))}#recipe`,
                name: r.name,
                description: r.description ?? excerpt(r.preparation),
                image: r.image ? [r.image.url] : undefined,
                author: author(r.author),
                publisher: PUBLISHER,
                datePublished: r.publishedAt ?? undefined,
                dateModified: r.updatedAt ?? undefined,
                recipeYield: `${r.servings} ${r.servings === 1 ? "porcja" : r.servings < 5 ? "porcje" : "porcji"}`,
                totalTime: minutes(r.prepTime),
                recipeCategory: r.mealSlot ? MEAL_SLOT_LABELS[r.mealSlot] : undefined,
                recipeCuisine: "Polska",
                keywords: r.tags.length ? r.tags.join(", ") : undefined,
                recipeIngredient: r.ingredients.map((i) => [ingredientAmount(i), i.name].filter(Boolean).join(" ")),
                recipeInstructions: instructions,
                nutrition:
                    kcal !== null
                        ? {
                              "@type": "NutritionInformation",
                              servingSize: "1 porcja",
                              calories: `${kcal} kcal`,
                              proteinContent: r.macros ? `${perServing(r.macros.protein)} g` : undefined,
                              carbohydrateContent: r.macros ? `${perServing(r.macros.carbs)} g` : undefined,
                              fatContent: r.macros ? `${perServing(r.macros.fat)} g` : undefined,
                              fiberContent: r.macros ? `${perServing(r.macros.fiber)} g` : undefined,
                          }
                        : undefined,
                inLanguage: "pl-PL",
                isAccessibleForFree: r.visibility === "full",
            },
            breadcrumbs([
                { name: "Baza wiedzy", path: KB_PATH },
                { name: r.name, path: recipePath(r.slug) },
            ]),
        ],
    };
}

export function collectionJsonLd(items: { name: string; path: string }[], description: string) {
    return {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: "Baza wiedzy OH! Club",
        description,
        url: abs(KB_PATH),
        inLanguage: "pl-PL",
        publisher: PUBLISHER,
        mainEntity: {
            "@type": "ItemList",
            itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, url: abs(it.path), name: it.name })),
        },
    };
}
