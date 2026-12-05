import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { Pill } from "@/components/nowy/ui";
import { AppCta, LockedContent } from "@/components/content/AppCta";
import JsonLd from "@/components/content/JsonLd";
import RelatedContent from "@/components/content/RelatedContent";
import { getLandingRecipe, getLandingRecipes } from "@/lib/content";
import { KB_PATH, recipeJsonLd, recipePath } from "@/lib/jsonld";
import { MEAL_SLOT_LABELS, excerpt, ingredientAmount, recipeSteps } from "@/lib/teaser";

export const revalidate = 3600;
export const dynamicParams = true;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
    const recipes = await getLandingRecipes();
    return recipes.map((r) => ({ slug: r.slug }));
}

function servingsLabel(n: number) {
    return n === 1 ? "1 porcja" : n < 5 ? `${n} porcje` : `${n} porcji`;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const r = await getLandingRecipe(slug);
    if (!r) return { title: "Nie znaleziono", robots: { index: false } };

    const kcal = r.kcal ? Math.round(r.kcal / r.servings) : null;
    const lead = r.description ?? `Przepis na ${r.name.toLocaleLowerCase("pl")} od dietetyczki OH! Club.`;
    const description = excerpt([lead, kcal ? `${kcal} kcal na porcję.` : null].filter(Boolean).join(" "));
    const title = `${r.name}: przepis`;
    return {
        title,
        description,
        alternates: { canonical: recipePath(r.slug) },
        openGraph: {
            type: "article",
            url: recipePath(r.slug),
            title,
            description,
            images: r.image ? [{ url: r.image.url, width: r.image.width ?? undefined, height: r.image.height ?? undefined, alt: r.image.alt }] : undefined,
            publishedTime: r.publishedAt ?? undefined,
            modifiedTime: r.updatedAt ?? undefined,
        },
        twitter: { card: "summary_large_image", title, description, images: r.image ? [r.image.url] : undefined },
    };
}

export default async function RecipePage({ params }: Props) {
    const { slug } = await params;
    const [recipe, all] = await Promise.all([getLandingRecipe(slug), getLandingRecipes()]);
    if (!recipe) notFound();

    const paywall = recipe.visibility === "paywall";
    const allSteps = recipeSteps(recipe.preparation);
    // Cięcie na serwerze: przy paywallu do HTML-a trafia tylko pierwszy krok.
    const steps = paywall ? allSteps.slice(0, 1) : allSteps;
    const per = (v: number) => Math.round(v / recipe.servings);
    const mealLabel = recipe.mealSlot ? MEAL_SLOT_LABELS[recipe.mealSlot] : null;

    const stats = [
        recipe.kcal ? { value: `${per(recipe.kcal)}`, label: recipe.servings > 1 ? "kcal / porcja" : "kcal" } : null,
        { value: String(recipe.servings), label: recipe.servings === 1 ? "porcja" : recipe.servings < 5 ? "porcje" : "porcji" },
        recipe.prepTime ? { value: `${recipe.prepTime}`, label: "min" } : null,
    ].filter((s): s is { value: string; label: string } => s !== null);

    const macros = recipe.macros
        ? [
              { label: "Białko", value: per(recipe.macros.protein) },
              { label: "Węglowodany", value: per(recipe.macros.carbs) },
              { label: "Tłuszcze", value: per(recipe.macros.fat) },
              { label: "Błonnik", value: per(recipe.macros.fiber) },
          ]
        : [];

    const related = all
        .filter((r) => r.slug !== recipe.slug)
        .sort((x, y) => Number(y.mealSlot === recipe.mealSlot) - Number(x.mealSlot === recipe.mealSlot))
        .slice(0, 3)
        .map((r) => ({
            href: recipePath(r.slug),
            title: r.name,
            image: r.image,
            label: (r.mealSlot && MEAL_SLOT_LABELS[r.mealSlot]) || "Przepis",
        }));

    return (
        <div className="min-h-screen bg-cream text-text-dark font-sans selection:bg-accent-pink selection:text-text-dark">
            <JsonLd data={recipeJsonLd(recipe)} />
            <Navbar />
            <main className="pt-32 pb-20 px-6">
                <article className="max-w-5xl mx-auto">
                    <nav aria-label="Ścieżka" className="text-sm text-text-dark/55">
                        <ol className="flex flex-wrap items-center gap-2">
                            <li><Link href={KB_PATH} className="hover:text-primary-green transition-colors">Baza wiedzy</Link></li>
                            <li aria-hidden="true">/</li>
                            <li><Link href={`${KB_PATH}?typ=przepisy`} className="hover:text-primary-green transition-colors">Przepisy</Link></li>
                        </ol>
                    </nav>

                    <div className="mt-6 grid md:grid-cols-2 gap-8 md:gap-12 items-center">
                        <header>
                            {mealLabel && <Pill>{mealLabel}</Pill>}
                            <h1 className="font-serif font-bold text-[2.1rem] md:text-5xl leading-[1.15] tracking-tight text-primary-green mt-5">
                                {recipe.name}
                            </h1>
                            {recipe.description && <p className="text-lg text-text-dark/75 mt-5 leading-relaxed">{recipe.description}</p>}

                            <dl className="mt-7 flex flex-wrap gap-3">
                                {stats.map((s) => (
                                    <div key={s.label} className="flex flex-col-reverse rounded-2xl bg-white px-5 py-3 ring-1 ring-black/[0.04]">
                                        <dt className="text-xs font-semibold text-text-dark/55">{s.label}</dt>
                                        <dd className="font-serif text-2xl font-bold text-primary-green">{s.value}</dd>
                                    </div>
                                ))}
                            </dl>
                            {recipe.author && <p className="mt-5 text-sm text-text-dark/60">Autorka: <span className="font-semibold text-text-dark/80">{recipe.author}</span></p>}
                        </header>

                        {recipe.image && (
                            <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-light-cream">
                                <Image src={recipe.image.url} alt={recipe.image.alt} fill priority sizes="(min-width: 768px) 480px, 100vw" className="object-cover" />
                            </div>
                        )}
                    </div>

                    <div className="mt-14 grid md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-10 md:gap-14 items-start">
                        <section aria-labelledby="ingredients-heading" className="rounded-[1.75rem] bg-white p-7 ring-1 ring-black/[0.04]">
                            <h2 id="ingredients-heading" className="font-serif text-2xl font-bold text-primary-green">Składniki</h2>
                            <p className="text-sm text-text-dark/55 mt-1">na {servingsLabel(recipe.servings)}</p>
                            <ul className="mt-5 divide-y divide-text-dark/[0.07]">
                                {recipe.ingredients.map((i, idx) => (
                                    <li key={`${i.name}-${idx}`} className="flex items-baseline justify-between gap-4 py-2.5">
                                        <span className="text-text-dark/85">{i.name}</span>
                                        <span className="shrink-0 text-sm font-semibold text-text-dark/60 tabular-nums">{ingredientAmount(i)}</span>
                                    </li>
                                ))}
                            </ul>

                            {macros.length > 0 && (
                                <div className="mt-7">
                                    <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-text-dark/50">Wartości na porcję</h3>
                                    <dl className="mt-3 grid grid-cols-2 gap-2">
                                        {macros.map((m) => (
                                            <div key={m.label} className="rounded-xl bg-light-cream px-3 py-2">
                                                <dt className="text-xs text-text-dark/55">{m.label}</dt>
                                                <dd className="font-semibold text-text-dark/85">{m.value} g</dd>
                                            </div>
                                        ))}
                                    </dl>
                                </div>
                            )}
                        </section>

                        <section aria-labelledby="steps-heading">
                            <h2 id="steps-heading" className="font-serif text-2xl font-bold text-primary-green">Sposób przygotowania</h2>
                            <ol className="mt-5 space-y-5">
                                {steps.map((step, idx) => (
                                    <li key={idx} className="flex gap-4">
                                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent-pink/60 text-sm font-bold text-primary-green">
                                            {idx + 1}
                                        </span>
                                        <p className="pt-1 leading-relaxed text-text-dark/80">{step}</p>
                                    </li>
                                ))}
                            </ol>
                            {paywall && allSteps.length > steps.length && <LockedContent kind="recipe" />}
                        </section>
                    </div>

                    {!paywall && <AppCta kind="recipe" />}
                </article>

                <RelatedContent title="Inne przepisy" items={related} />
            </main>
            <Footer />
        </div>
    );
}
