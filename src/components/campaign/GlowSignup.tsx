"use client";

import Link from "next/link";
import { useState } from "react";
import { EMAIL_RE } from "@/lib/ebook";
import { GLOW_CONSENT_TEXT, GLOW_START_LABEL } from "@/lib/glow";

type Status = "form" | "sending" | "done";

/**
 * Zapis na listę "GLOW! na Gwiazdkę" (Kit przez /api/gwiazdka). Po zapisie, w miejscu formularza:
 * - nowa osoba (pending): "sprawdź skrzynkę i potwierdź zapis"; link do grupy TYLKO w mailu z Kit,
 *   po potwierdzeniu (bez przycisku na ekranie);
 * - osoba już potwierdzona wcześniej (Kit nie wyśle jej maila potwierdzającego): "Jesteś na liście!"
 *   (treść od Klaudii) i przycisk do grupy, link przychodzi w odpowiedzi API.
 */
export default function GlowSignup({ header, ctaLabel = "Zapisuję się" }: { header?: React.ReactNode; ctaLabel?: string }) {
    const [status, setStatus] = useState<Status>("form");
    const [email, setEmail] = useState("");
    const [consent, setConsent] = useState(false);
    const [website, setWebsite] = useState(""); // pole-pułapka na boty
    const [error, setError] = useState<string | null>(null);
    const [groupUrl, setGroupUrl] = useState<string | null>(null);
    const [pending, setPending] = useState(false);

    const canSubmit = EMAIL_RE.test(email.trim()) && consent && status !== "sending";

    async function submit(e: React.FormEvent) {
        e.preventDefault();
        if (!canSubmit) return;
        setStatus("sending");
        setError(null);
        try {
            const res = await fetch("/api/gwiazdka", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email: email.trim(), consent, website }),
            });
            const json = await res.json().catch(() => ({}));
            if (!res.ok || !json.ok) {
                setError(json.error ?? "Nie udało się zapisać. Spróbuj ponownie za chwilę.");
                setStatus("form");
                return;
            }
            setGroupUrl(typeof json.groupUrl === "string" ? json.groupUrl : null);
            setPending(json.pending === true);
            setStatus("done");
            // Analityka ładuje się tylko po zgodzie na cookies, więc bez zgody te wywołania nic nie robią.
            window.gtag?.("event", "generate_lead", { lead_source: "glow_gwiazdka" });
            window.fbq?.("track", "Lead", { content_name: "glow_gwiazdka" });
        } catch {
            setError("Brak połączenia. Spróbuj ponownie za chwilę.");
            setStatus("form");
        }
    }

    if (status === "done") {
        // Nagłówek "Zapisz się na listę" znika: zostaje potwierdzenie (albo prośba o potwierdzenie maila) i krok z grupą.
        return (
            <div role="status" className="text-center">
                {pending ? (
                    <>
                        <p className="font-serif font-bold text-3xl md:text-4xl text-primary-green">
                            Sprawdź skrzynkę! <span aria-hidden="true">🎄</span>
                        </p>
                        <p className="text-text-dark/75 md:text-lg leading-relaxed mt-4 max-w-lg mx-auto">
                            Wysłałam Ci maila na <strong className="text-text-dark break-all">{email.trim()}</strong>. Kliknij w nim
                            przycisk potwierdzenia, a dostaniesz link do naszej grupy na Facebooku. To tam przed startem{" "}
                            {GLOW_START_LABEL} podam wszystkie informacje o programie GLOW! na Gwiazdkę.
                        </p>
                        <p className="text-sm text-text-dark/60 leading-relaxed mt-3 max-w-lg mx-auto">
                            Nie widzisz maila? Zajrzyj do zakładki Oferty lub do spamu.
                        </p>
                    </>
                ) : (
                    <>
                        <p className="font-serif font-bold text-3xl md:text-4xl text-primary-green">
                            Jesteś na liście! <span aria-hidden="true">🎄</span>
                        </p>
                        <p className="text-text-dark/75 md:text-lg leading-relaxed mt-4 max-w-lg mx-auto">
                            Ostatni krok: dołącz do naszej grupy na Facebooku. To tam przed startem {GLOW_START_LABEL} podam
                            wszystkie informacje o programie GLOW! na Gwiazdkę.
                        </p>
                    </>
                )}
                {!pending && groupUrl ? (
                    <a
                        href={groupUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => window.gtag?.("event", "join_group", { group: "opanujhormony" })}
                        className="mt-7 inline-flex items-center gap-2.5 rounded-full bg-accent-pink px-8 py-4 font-bold text-text-dark shadow-soft hover:brightness-95 hover:shadow-card active:scale-[0.98] transition-all duration-300"
                    >
                        <FacebookIcon />
                        Dołączam do grupy
                        <span aria-hidden="true">→</span>
                    </a>
                ) : null}
            </div>
        );
    }

    return (
        <>
            {header}
            <form onSubmit={submit} noValidate>
                <label htmlFor="glow-email" className="block text-sm font-semibold text-text-dark mb-2">
                    Twój e-mail
                </label>
                <input
                    id="glow-email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="imie@przyklad.pl"
                    className="w-full rounded-full border border-text-dark/15 bg-light-cream px-5 py-3.5 text-text-dark outline-none focus:border-primary-green focus:ring-2 focus:ring-primary-green/20"
                />

                {/* Pole-pułapka: ukryte dla ludzi i czytników ekranu, boty je wypełniają. */}
                <input
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    className="absolute -left-[9999px] h-0 w-0 opacity-0"
                />

                <label className="mt-4 flex items-start gap-3 text-sm text-text-dark/75 leading-relaxed cursor-pointer">
                    <input
                        type="checkbox"
                        checked={consent}
                        onChange={(e) => setConsent(e.target.checked)}
                        className="mt-1 h-4 w-4 shrink-0 accent-primary-green"
                    />
                    <span>
                        {GLOW_CONSENT_TEXT} Szczegóły w{" "}
                        <Link href="/polityka-prywatnosci" className="underline underline-offset-2 hover:text-primary-green">
                            polityce prywatności
                        </Link>
                        .
                    </span>
                </label>

                <button
                    type="submit"
                    disabled={!canSubmit}
                    className="mt-6 w-full rounded-full bg-accent-pink px-8 py-4 font-bold text-text-dark shadow-soft transition-all duration-300 hover:brightness-95 hover:shadow-card active:scale-[0.98] disabled:opacity-50 disabled:shadow-none disabled:cursor-not-allowed"
                >
                    {status === "sending" ? "Zapisuję..." : ctaLabel}
                </button>

                {error ? (
                    <p role="alert" className="mt-3 text-center text-sm font-semibold text-accent-pink-deep">
                        {error}
                    </p>
                ) : null}
            </form>
        </>
    );
}

function FacebookIcon() {
    return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="currentColor" aria-hidden="true">
            <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8v3h2.6V21h2.9z" />
        </svg>
    );
}
