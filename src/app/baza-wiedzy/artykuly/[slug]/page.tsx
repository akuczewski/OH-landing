import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import Prose from "@/components/Prose";
import { Pill } from "@/components/nowy/ui";
import { AppCta, LockedContent } from "@/components/content/AppCta";
import JsonLd from "@/components/content/JsonLd";
import RelatedContent from "@/components/content/RelatedContent";
import { getLandingArticle, getLandingArticles } from "@/lib/content";
import { KB_PATH, articleJsonLd, articlePath } from "@/lib/jsonld";
import { articleTeaser, excerpt, formatDatePl, normalizeTag } from "@/lib/teaser";

export const revalidate = 3600;
// Nowe artykuły oznaczone w CMS renderują się przy pierwszym wejściu, bez deployu.
export const dynamicParams = true;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
    const articles = await getLandingArticles();
    return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const a = await getLandingArticle(slug);
    if (!a) return { title: "Nie znaleziono", robots: { index: false } };

    const description = excerpt(a.visibility === "paywall" ? articleTeaser(a.content).visible : a.content);
    const images = a.image ? [{ url: a.image.url, width: a.image.width ?? undefined, height: a.image.height ?? undefined, alt: a.image.alt }] : undefined;
    return {
        title: a.title,
        description,
        alternates: { canonical: articlePath(a.slug) },
        authors: a.author ? [{ name: a.author }] : undefined,
        openGraph: {
            type: "article",
            url: articlePath(a.slug),
            title: a.title,
            description,
            images,
            publishedTime: a.publishedAt ?? undefined,
            modifiedTime: a.updatedAt ?? undefined,
            authors: a.author ? [a.author] : undefined,
            section: normalizeTag(a.tag)?.label,
        },
        twitter: { card: "summary_large_image", title: a.title, description, images: a.image ? [a.image.url] : undefined },
    };
}

export default async function ArticlePage({ params }: Props) {
    const { slug } = await params;
    const [article, all] = await Promise.all([getLandingArticle(slug), getLandingArticles()]);
    if (!article) notFound();

    const paywall = article.visibility === "paywall";
    // Cięcie na serwerze: przy paywallu do HTML-a trafia wyłącznie `teaser.visible`.
    const teaser = paywall ? articleTeaser(article.content) : null;
    const body = teaser ? teaser.visible : article.content;
    const description = excerpt(body);
    const tag = normalizeTag(article.tag);
    const published = formatDatePl(article.publishedAt);
    const updated = formatDatePl(article.updatedAt);

    const related = all
        .filter((a) => a.slug !== article.slug)
        .sort((x, y) => Number(normalizeTag(y.tag)?.key === tag?.key) - Number(normalizeTag(x.tag)?.key === tag?.key))
        .slice(0, 3)
        .map((a) => ({
            href: articlePath(a.slug),
            title: a.title,
            image: a.image,
            label: normalizeTag(a.tag)?.label ?? "Artykuł",
        }));

    return (
        <div className="min-h-screen bg-cream text-text-dark font-sans selection:bg-accent-pink selection:text-text-dark">
            <JsonLd data={articleJsonLd(article, description)} />
            <Navbar />
            <main className="pt-32 pb-20 px-6">
                <article className="max-w-3xl mx-auto">
                    <nav aria-label="Ścieżka" className="text-sm text-text-dark/55">
                        <ol className="flex flex-wrap items-center gap-2">
                            <li><Link href={KB_PATH} className="hover:text-primary-green transition-colors">Baza wiedzy</Link></li>
                            <li aria-hidden="true">/</li>
                            <li><Link href={`${KB_PATH}?typ=artykuly`} className="hover:text-primary-green transition-colors">Artykuły</Link></li>
                        </ol>
                    </nav>

                    <header className="mt-6">
                        {tag && <Pill>{tag.label}</Pill>}
                        <h1 className="font-serif font-bold text-[2.1rem] md:text-5xl leading-[1.15] tracking-tight text-primary-green mt-5">
                            {article.title}
                        </h1>
                        <p className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-text-dark/60">
                            {article.author && <span>Autorka: <span className="font-semibold text-text-dark/80">{article.author}</span></span>}
                            {article.readTime ? <span>{article.readTime} min czytania</span> : null}
                            {published && article.publishedAt && <time dateTime={article.publishedAt}>{published}</time>}
                        </p>
                    </header>

                    {article.image && (
                        <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-[1.75rem] bg-light-cream">
                            <Image src={article.image.url} alt={article.image.alt} fill priority sizes="(min-width: 768px) 768px, 100vw" className="object-cover" />
                        </div>
                    )}

                    <div className="mt-10">
                        <Prose variant="article" className="text-[1.05rem] md:text-lg">{body}</Prose>
                    </div>

                    {paywall ? (
                        <LockedContent kind="article" headings={teaser?.hiddenHeadings} />
                    ) : (
                        <AppCta kind="article" />
                    )}

                    <p className="mt-10 border-t border-text-dark/10 pt-6 text-sm text-text-dark/50">
                        Treści mają charakter edukacyjny i nie zastępują porady lekarza.
                        {updated && article.updatedAt && (
                            <>
                                {" "}Ostatnia aktualizacja: <time dateTime={article.updatedAt}>{updated}</time>.
                            </>
                        )}
                    </p>
                </article>

                <RelatedContent title="Przeczytaj też" items={related} />
            </main>
            <Footer />
        </div>
    );
}
