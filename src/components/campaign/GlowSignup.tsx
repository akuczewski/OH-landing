"use client";

import Link from "next/link";
import { useState } from "react";
import GlowGroupButton from "@/components/campaign/GlowGroupButton";
import { EMAIL_RE } from "@/lib/ebook";
import { GLOW_CONSENT_TEXT, GLOW_NAME, GLOW_START_LABEL } from "@/lib/glow";

type Status = "form" | "sending" | "done";

/**
 * Zapis na listę programu Hormonalny Glow Up (Kit przez /api/program-glow). Po zapisie, w miejscu formularza:
 * - nowa osoba (pending): "sprawdź skrzynkę i potwierdź zapis"; link do grupy TYLKO w mailu z Kit,
 *   po potwierdzeniu (bez przycisku na ekranie);
 * - osoba już potwierdzona wcześniej (Kit nie wyśle jej maila potwierdzającego): "Jesteś na liście!"
 *   i przycisk do grupy, link przychodzi w odpowiedzi API.
 * tone="dark": wariant na zielonym tle (e-mail i przycisk w jednym wierszu, jasne teksty).
 */
export default function GlowSignup({
    header,
    ctaLabel = "Zapisuję się",
    tone = "light",
}: {
    header?: React.ReactNode;
    ctaLabel?: string;
    tone?: "light" | "dark";
}) {
    const [status, setStatus] = useState<Status>("form");
    const [email, setEmail] = useState("");
    const [consent, setConsent] = useState(false);
    const [website, setWebsite] = useState(""); // pole-pułapka na boty
    const [error, setError] = useState<string | null>(null);
    const [groupUrl, setGroupUrl] = useState<string | null>(null);
    const [pending, setPending] = useState(false);

    const dark = tone === "dark";
    const canSubmit = EMAIL_RE.test(email.trim()) && consent && status !== "sending";

    async function submit(e: React.FormEvent) {
        e.preventDefault();
        if (!canSubmit) return;
        setStatus("sending");
        setError(null);
        try {
            const res = await fetch("/api/program-glow", {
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
            window.gtag?.("event", "generate_lead", { lead_source: "program_glow" });
            window.fbq?.("track", "Lead", { content_name: "program_glow" });
        } catch {
            setError("Brak połączenia. Spróbuj ponownie za chwilę.");
            setStatus("form");
        }
    }

    const title = dark ? "text-cream" : "text-primary-green";
    const body = dark ? "text-cream/80" : "text-text-dark/75";
    const muted = dark ? "text-cream/60" : "text-text-dark/60";

    if (status === "done") {
        // Nagłówek sekcji znika: zostaje potwierdzenie (albo prośba o potwierdzenie maila) i krok z grupą.
        return (
            <div role="status" className="text-center">
                {pending ? (
                    <>
                        <p className={`font-serif font-bold text-3xl md:text-4xl ${title}`}>
                            Sprawdź skrzynkę! <span aria-hidden="true">✨</span>
                        </p>
                        <p className={`${body} md:text-lg leading-relaxed mt-4 max-w-lg mx-auto`}>
                            Wysłałam Ci maila na <strong className={`${dark ? "text-cream" : "text-text-dark"} break-all`}>{email.trim()}</strong>.
                            Kliknij w nim przycisk potwierdzenia, a dostaniesz link do naszej grupy na Facebooku. To tam przed startem{" "}
                            {GLOW_START_LABEL} podam wszystkie informacje o programie {GLOW_NAME}.
                        </p>
                        <p className={`text-sm ${muted} leading-relaxed mt-3 max-w-lg mx-auto`}>
                            Nie widzisz maila? Zajrzyj do zakładki Oferty lub do spamu.
                        </p>
                    </>
                ) : (
                    <>
                        <p className={`font-serif font-bold text-3xl md:text-4xl ${title}`}>
                            Jesteś na liście! <span aria-hidden="true">✨</span>
                        </p>
                        <p className={`${body} md:text-lg leading-relaxed mt-4 max-w-lg mx-auto`}>
                            Ostatni krok: dołącz do naszej grupy na Facebooku. To tam przed startem {GLOW_START_LABEL} podam
                            wszystkie informacje o programie {GLOW_NAME}.
                        </p>
                    </>
                )}
                {!pending && groupUrl ? <GlowGroupButton href={groupUrl} source="signup" /> : null}
            </div>
        );
    }

    const submitButton = (
        <button
            type="submit"
            disabled={!canSubmit}
            className={`${dark ? "sm:w-auto shrink-0" : "mt-6"} w-full rounded-full bg-accent-pink px-8 py-4 font-bold text-text-dark shadow-soft transition-all duration-300 hover:brightness-95 hover:shadow-card active:scale-[0.98] disabled:opacity-60 disabled:shadow-none disabled:cursor-not-allowed`}
        >
            {status === "sending" ? "Zapisuję..." : ctaLabel}
        </button>
    );

    const emailInput = (
        <input
            id="glow-email"
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={dark ? "Twój e-mail" : "imie@przyklad.pl"}
            aria-label={dark ? "Twój e-mail" : undefined}
            className={`w-full min-w-0 rounded-full px-5 py-3.5 text-text-dark outline-none ${
                dark
                    ? "bg-white focus:ring-2 focus:ring-accent-pink"
                    : "border border-text-dark/15 bg-light-cream focus:border-primary-green focus:ring-2 focus:ring-primary-green/20"
            }`}
        />
    );

    return (
        <>
            {header}
            <form onSubmit={submit} noValidate className={dark ? "max-w-xl mx-auto" : undefined}>
                {dark ? (
                    <div className="flex flex-col sm:flex-row gap-3">
                        {emailInput}
                        {submitButton}
                    </div>
                ) : (
                    <>
                        <label htmlFor="glow-email" className="block text-sm font-semibold text-text-dark mb-2">
                            Twój e-mail
                        </label>
                        {emailInput}
                    </>
                )}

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

                <label className={`mt-4 flex items-start gap-3 text-sm ${dark ? "text-cream/70 text-left" : "text-text-dark/75"} leading-relaxed cursor-pointer`}>
                    <input
                        type="checkbox"
                        checked={consent}
                        onChange={(e) => setConsent(e.target.checked)}
                        className={`mt-1 h-4 w-4 shrink-0 ${dark ? "accent-accent-pink" : "accent-primary-green"}`}
                    />
                    <span>
                        {GLOW_CONSENT_TEXT} Szczegóły w{" "}
                        <Link
                            href="/polityka-prywatnosci"
                            className={`underline underline-offset-2 ${dark ? "hover:text-cream" : "hover:text-primary-green"}`}
                        >
                            polityce prywatności
                        </Link>
                        .
                    </span>
                </label>

                {dark ? null : submitButton}

                {error ? (
                    <p role="alert" className={`mt-3 text-center text-sm font-semibold ${dark ? "text-accent-pink" : "text-accent-pink-deep"}`}>
                        {error}
                    </p>
                ) : null}
            </form>
        </>
    );
}
