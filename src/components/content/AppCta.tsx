import DownloadButtons from "@/components/DownloadButtons";

function LockIcon({ className = "w-5 h-5" }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="4.5" y="10.5" width="15" height="10" rx="2.5" />
            <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" />
        </svg>
    );
}

export { LockIcon };

/**
 * Zablokowana dalsza część treści (tryb paywall). Zamiast prawdziwego tekstu stoją
 * wyszarzone linie-atrapy: pełna treść nigdy nie trafia do HTML-a.
 */
export function LockedContent({ kind, headings = [] }: { kind: "article" | "recipe"; headings?: string[] }) {
    const widths = ["w-full", "w-11/12", "w-full", "w-4/5", "w-full", "w-10/12", "w-2/3"];
    return (
        <div className="relative mt-2">
            <div aria-hidden="true" className="space-y-3 select-none pt-2">
                {widths.map((w, i) => (
                    <div key={i} className={`h-3.5 rounded-full bg-text-dark/[0.07] ${w}`} />
                ))}
            </div>
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-b from-cream/0 via-cream/70 to-cream" />

            <div className="relative -mt-10 rounded-[1.75rem] bg-white p-7 md:p-9 shadow-card ring-1 ring-black/[0.04] text-center">
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-accent-pink/60 text-primary-green">
                    <LockIcon />
                </span>
                <p className="font-serif text-2xl md:text-3xl font-bold text-primary-green mt-4 leading-tight">
                    Pobierz aplikację, aby zobaczyć pełną treść
                </p>
                <p className="text-text-dark/70 mt-3 max-w-md mx-auto">
                    {kind === "article"
                        ? "Cały artykuł i cała baza wiedzy o hormonach czekają w OH! Club."
                        : "Cały sposób przygotowania, a do tego jadłospis dopasowany do Twojego cyklu, czekają w OH! Club."}{" "}
                    Pierwsze 7 dni za darmo.
                </p>

                {headings.length > 0 && (
                    <div className="mt-6 text-left max-w-md mx-auto">
                        <p className="text-xs font-bold uppercase tracking-[0.15em] text-text-dark/50">W dalszej części</p>
                        <ul className="mt-3 space-y-2">
                            {headings.map((h) => (
                                <li key={h} className="flex items-start gap-2.5 text-text-dark/80">
                                    <LockIcon className="w-4 h-4 mt-1 shrink-0 text-secondary-green" />
                                    <span>{h}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

                <DownloadButtons className="justify-center mt-7" />
            </div>
        </div>
    );
}

/** Miękka zachęta pod pełną treścią. */
export function AppCta({ kind }: { kind: "article" | "recipe" }) {
    return (
        <aside className="mt-14 rounded-[1.75rem] bg-primary-green p-7 md:p-9 text-cream">
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-accent-pink">OH! Club</p>
            <p className="font-serif text-2xl md:text-3xl font-bold mt-3 leading-tight">
                {kind === "article" ? "Więcej takiej wiedzy znajdziesz w aplikacji" : "Więcej takich przepisów znajdziesz w aplikacji"}
            </p>
            <p className="text-cream/75 mt-3 max-w-xl">
                Jadłospis, nawyki i pielęgnacja dopasowane do Twoich hormonów i fazy cyklu. Pierwsze 7 dni za darmo.
            </p>
            <DownloadButtons className="mt-6" />
        </aside>
    );
}
