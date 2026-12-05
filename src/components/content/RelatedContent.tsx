import Image from "next/image";
import Link from "next/link";
import type { ContentImage } from "@/lib/content";

export type RelatedItem = { href: string; title: string; image: ContentImage | null; label: string };

/** Linkowanie wewnętrzne pod treścią (powiązane artykuły / przepisy). */
export default function RelatedContent({ title, items }: { title: string; items: RelatedItem[] }) {
    if (items.length === 0) return null;
    return (
        <section aria-labelledby="related-heading" className="max-w-6xl mx-auto mt-20">
            <h2 id="related-heading" className="font-serif font-bold text-3xl text-primary-green text-center">
                {title}
            </h2>
            <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
                {items.map((it) => (
                    <li key={it.href}>
                        <Link
                            href={it.href}
                            className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-white ring-1 ring-black/[0.04] transition-shadow duration-300 hover:shadow-card"
                        >
                            <div className="relative aspect-[3/2] bg-light-cream overflow-hidden">
                                {it.image && (
                                    <Image
                                        src={it.image.url}
                                        alt={it.image.alt}
                                        fill
                                        sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
                                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                                    />
                                )}
                            </div>
                            <div className="p-6">
                                <p className="text-xs font-bold uppercase tracking-[0.12em] text-secondary-green">{it.label}</p>
                                <h3 className="font-serif text-lg font-bold leading-snug text-primary-green mt-2">{it.title}</h3>
                            </div>
                        </Link>
                    </li>
                ))}
            </ul>
        </section>
    );
}
