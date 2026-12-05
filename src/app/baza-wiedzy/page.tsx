import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { Accent, Pill } from "@/components/nowy/ui";
import JsonLd from "@/components/content/JsonLd";
import KnowledgeBaseBrowser, { type KbCard } from "@/components/content/KnowledgeBaseBrowser";
import { getLandingArticles, getLandingRecipes } from "@/lib/content";
import { KB_PATH, articlePath, collectionJsonLd, recipePath } from "@/lib/jsonld";
import { MEAL_SLOT_LABELS, articleTeaser, excerpt, normalizeTag } from "@/lib/teaser";

export const revalidate = 3600;

const DESCRIPTION =
    "Artykuły o hormonach, cyklu, insulinooporności i PCOS oraz przepisy od dietetyczki. Wiedza ekspertek OH! Club, sprawdzona i napisana prostym językiem.";

export const metadata: Metadata = {
    title: "Baza wiedzy: hormony, cykl i przepisy",
    description: DESCRIPTION,
    alternates: { canonical: KB_PATH },
    openGraph: {
        type: "website",
        url: KB_PATH,
        title: "Baza wiedzy OH! Club: hormony, cykl i przepisy",
        description: DESCRIPTION,
    },
};

export default async function KnowledgeBasePage() {
    const [articles, recipes] = await Promise.all([getLandingArticles(), getLandingRecipes()]);

    const cards: KbCard[] = [
        ...articles.map<KbCard>((a) => ({
            type: "artykul",
            href: articlePath(a.slug),
            title: a.title,
            // Zajawka z widocznej części (w trybie paywall nic spoza niej).
            excerpt: excerpt(a.visibility === "paywall" ? articleTeaser(a.content).visible : a.content, 160),
            image: a.image ? { url: a.image.url, alt: a.image.alt } : null,
            topic: normalizeTag(a.tag),
            meta: a.readTime ? `${a.readTime} min czytania` : null,
            locked: a.visibility === "paywall",
        })),
        ...recipes.map<KbCard>((r) => ({
            type: "przepis",
            href: recipePath(r.slug),
            title: r.name,
            excerpt: r.description ?? "",
            image: r.image ? { url: r.image.url, alt: r.image.alt } : null,
            topic: r.mealSlot && MEAL_SLOT_LABELS[r.mealSlot] ? { key: r.mealSlot, label: MEAL_SLOT_LABELS[r.mealSlot] } : null,
            meta: [r.kcal ? `${Math.round(r.kcal / r.servings)} kcal / porcja` : null, r.prepTime ? `${r.prepTime} min` : null]
                .filter(Boolean)
                .join(" · ") || null,
            locked: r.visibility === "paywall",
        })),
    ];

    return (
        <div className="min-h-screen bg-cream text-text-dark font-sans selection:bg-accent-pink selection:text-text-dark">
            <JsonLd data={collectionJsonLd(cards.map((c) => ({ name: c.title, path: c.href })), DESCRIPTION)} />
            <Navbar />
            <main className="pt-32 pb-20 px-6 max-w-6xl mx-auto min-h-[70vh]">
                <header className="text-center mb-12 max-w-2xl mx-auto">
                    <Pill>Baza wiedzy</Pill>
                    <h1 className="font-serif font-bold text-4xl md:text-5xl leading-tight tracking-tight text-primary-green mt-5">
                        Wiedza o hormonach <Accent>i przepisy</Accent>
                    </h1>
                    <p className="text-lg text-text-dark/75 mt-5">
                        Artykuły ekspertek OH! Club o cyklu, hormonach i codziennym dobrostanie oraz przepisy od dietetyczki.
                        Więcej znajdziesz w aplikacji.
                    </p>
                </header>

                <KnowledgeBaseBrowser cards={cards} />
            </main>
            <Footer />
        </div>
    );
}
