"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

/** Dane kafelka (tylko to, co wolno pokazać: tytuł, zdjęcie, krótki opis z początku treści). */
export type KbCard = {
    type: "artykul" | "przepis";
    href: string;
    title: string;
    excerpt: string;
    image: { url: string; alt: string } | null;
    /** Klucz i etykieta filtra: temat artykułu albo posiłek przepisu. */
    topic: { key: string; label: string } | null;
    meta: string | null;
    locked: boolean;
};

type TypeFilter = "wszystko" | "artykuly" | "przepisy";

const TYPE_LABELS: Record<TypeFilter, string> = { wszystko: "Wszystko", artykuly: "Artykuły", przepisy: "Przepisy" };
const TYPE_OF: Record<Exclude<TypeFilter, "wszystko">, KbCard["type"]> = { artykuly: "artykul", przepisy: "przepis" };
const PAGE = 12;

function chipClass(active: boolean) {
    return `inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-green/40 ${
        active ? "bg-primary-green text-cream" : "bg-white text-text-dark/70 ring-1 ring-black/[0.06] hover:text-primary-green"
    }`;
}

/**
 * Lista bazy wiedzy z filtrami (typ treści + temat/posiłek). Wszystkie kafelki są w HTML-u
 * od razu (linki widoczne dla Google), filtr działa w przeglądarce, a stan trafia do adresu
 * (?typ=przepisy&temat=obiad), żeby dało się nim podzielić.
 */
export default function KnowledgeBaseBrowser({ cards }: { cards: KbCard[] }) {
    const counts = useMemo(
        () => ({
            artykuly: cards.filter((c) => c.type === "artykul").length,
            przepisy: cards.filter((c) => c.type === "przepis").length,
        }),
        [cards],
    );
    // Przełącznik Artykuły / Przepisy pokazuje się dopiero, gdy oba rodzaje mają treści
    // (dopóki ekspertka nie oznaczy przepisów, lista to same artykuły, bez pustej zakładki).
    const types = (["artykuly", "przepisy"] as const).filter((t) => counts[t] > 0);
    const showTypeTabs = types.length > 1;

    const [type, setType] = useState<TypeFilter>("wszystko");
    const [topic, setTopic] = useState<string | null>(null);
    const [visible, setVisible] = useState(PAGE);

    // Filtr z adresu po wejściu (link udostępniony z ustawionym filtrem).
    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const t = params.get("typ");
        // eslint-disable-next-line react-hooks/set-state-in-effect -- jednorazowy odczyt adresu po hydratacji
        if (t === "artykuly" || t === "przepisy") setType(t);
        setTopic(params.get("temat"));
    }, []);

    const effectiveType: TypeFilter = showTypeTabs ? type : types[0] ?? "wszystko";

    const inType = useMemo(
        () => (effectiveType === "wszystko" ? cards : cards.filter((c) => c.type === TYPE_OF[effectiveType])),
        [cards, effectiveType],
    );

    const topics = useMemo(() => {
        if (effectiveType === "wszystko") return [];
        const map = new Map<string, { label: string; count: number }>();
        for (const c of inType) {
            if (!c.topic) continue;
            const cur = map.get(c.topic.key);
            map.set(c.topic.key, { label: c.topic.label, count: (cur?.count ?? 0) + 1 });
        }
        return [...map.entries()].sort((a, b) => b[1].count - a[1].count || a[1].label.localeCompare(b[1].label, "pl"));
    }, [inType, effectiveType]);

    const activeTopic = topic && topics.some(([k]) => k === topic) ? topic : null;
    const filtered = activeTopic ? inType.filter((c) => c.topic?.key === activeTopic) : inType;

    function update(nextType: TypeFilter, nextTopic: string | null) {
        setType(nextType);
        setTopic(nextTopic);
        setVisible(PAGE);
        const params = new URLSearchParams();
        if (nextType !== "wszystko" && showTypeTabs) params.set("typ", nextType);
        if (nextTopic) params.set("temat", nextTopic);
        const qs = params.toString();
        window.history.replaceState(null, "", qs ? `?${qs}` : window.location.pathname);
    }

    if (cards.length === 0) {
        return (
            <div className="bg-white p-12 rounded-[2.5rem] shadow-card text-center max-w-xl mx-auto">
                <p className="text-text-dark/70">Pierwsze artykuły i przepisy pojawią się tutaj już wkrótce.</p>
            </div>
        );
    }

    return (
        <div>
            <div className="flex flex-col items-center gap-4">
                {showTypeTabs && (
                    <div role="group" aria-label="Rodzaj treści" className="flex flex-wrap justify-center gap-2">
                        {(["wszystko", ...types] as TypeFilter[]).map((t) => (
                            <button key={t} type="button" aria-pressed={type === t} onClick={() => update(t, null)} className={chipClass(type === t)}>
                                {TYPE_LABELS[t]}
                                <span className={type === t ? "text-cream/70" : "text-text-dark/40"}>
                                    {t === "wszystko" ? cards.length : counts[t as "artykuly" | "przepisy"]}
                                </span>
                            </button>
                        ))}
                    </div>
                )}
                {topics.length > 1 && (
                    <div role="group" aria-label={effectiveType === "przepisy" ? "Posiłek" : "Temat"} className="flex flex-wrap justify-center gap-2">
                        <button type="button" aria-pressed={!activeTopic} onClick={() => update(type, null)} className={chipClass(!activeTopic)}>
                            {effectiveType === "przepisy" ? "Wszystkie posiłki" : "Wszystkie tematy"}
                        </button>
                        {topics.map(([key, { label }]) => (
                            <button key={key} type="button" aria-pressed={activeTopic === key} onClick={() => update(type, key)} className={chipClass(activeTopic === key)}>
                                {label}
                            </button>
                        ))}
                    </div>
                )}
            </div>

            <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
                {filtered.map((c, i) => (
                    // Ukryte (a nie usunięte) kafelki ponad limit: linki zostają w HTML-u.
                    <li key={c.href} hidden={i >= visible}>
                        <Link
                            href={c.href}
                            className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-white ring-1 ring-black/[0.04] transition-shadow duration-300 hover:shadow-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-green/40"
                        >
                            <div className="relative aspect-[3/2] bg-light-cream overflow-hidden">
                                {c.image && (
                                    <Image
                                        src={c.image.url}
                                        alt={c.image.alt}
                                        fill
                                        sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
                                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                                    />
                                )}
                                <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-primary-green backdrop-blur">
                                    {c.type === "przepis" ? "Przepis" : "Artykuł"}
                                </span>
                            </div>
                            <div className="flex flex-1 flex-col p-6">
                                {c.topic && <p className="text-xs font-bold uppercase tracking-[0.12em] text-secondary-green">{c.topic.label}</p>}
                                <h2 className="font-serif text-xl font-bold leading-snug text-primary-green mt-2 group-hover:underline decoration-accent-pink decoration-2 underline-offset-4">
                                    {c.title}
                                </h2>
                                {c.excerpt && <p className="text-sm text-text-dark/65 leading-relaxed mt-3 line-clamp-3">{c.excerpt}</p>}
                                {(c.meta || c.locked) && (
                                    <p className="mt-auto pt-5 flex items-center gap-3 text-xs font-semibold text-text-dark/50">
                                        {c.meta && <span>{c.meta}</span>}
                                        {c.locked && <span className="rounded-full bg-accent-pink/50 px-2.5 py-0.5 text-primary-green">Fragment, całość w aplikacji</span>}
                                    </p>
                                )}
                            </div>
                        </Link>
                    </li>
                ))}
            </ul>

            {filtered.length > visible && (
                <div className="mt-10 text-center">
                    <button
                        type="button"
                        onClick={() => setVisible((v) => v + PAGE)}
                        className="inline-flex rounded-full border-2 border-primary-green px-8 py-3 font-bold text-primary-green hover:bg-primary-green hover:text-cream transition-colors"
                    >
                        Pokaż więcej
                    </button>
                </div>
            )}
        </div>
    );
}
