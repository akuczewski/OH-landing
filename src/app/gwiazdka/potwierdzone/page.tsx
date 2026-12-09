import type { Metadata } from "next";
import Image from "next/image";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import GlowGroupButton from "@/components/campaign/GlowGroupButton";
import { Accent, Pill } from "@/components/nowy/ui";
import { GLOW_START_LABEL } from "@/lib/glow";

// Strona po kliknięciu "potwierdź zapis" w mailu z Kit (formularz 12-2026 GLOW, double opt-in).
// Kit przekierowuje tu po potwierdzeniu (ustawienie formularza w Kit), więc link do grupy dostaje
// osoba z potwierdzonym mailem, bez płatnej automatyzacji Kit. Poza indeksem i sitemapą.

export const metadata: Metadata = {
    title: "Zapis potwierdzony: GLOW! na Gwiazdkę",
    robots: { index: false, follow: false },
};

export default function GwiazdkaPotwierdzonePage() {
    return (
        <div className="min-h-screen bg-cream text-text-dark font-sans selection:bg-accent-pink selection:text-text-dark">
            <Navbar />
            <main className="pt-32 pb-24 px-6 min-h-[70vh]">
                <div className="max-w-2xl mx-auto rounded-[2rem] bg-white p-7 md:p-12 shadow-card ring-1 ring-black/[0.04] text-center">
                    <Pill>GLOW! na Gwiazdkę</Pill>
                    <h1 className="mt-5 font-serif font-bold text-3xl md:text-[2.75rem] leading-tight tracking-tight text-primary-green">
                        Zapis <Accent>potwierdzony</Accent>! <span aria-hidden="true">🎄</span>
                    </h1>
                    <p className="text-text-dark/75 md:text-lg leading-relaxed mt-5 max-w-lg mx-auto">
                        Dziękuję, jesteś na liście programu GLOW! na Gwiazdkę. Ostatni krok: dołącz do naszej grupy na Facebooku.
                        To tam przed startem {GLOW_START_LABEL} podam wszystkie informacje o programie.
                    </p>
                    <GlowGroupButton source="confirmed" />
                    <p className="text-sm text-text-dark/60 leading-relaxed mt-4 max-w-md mx-auto">
                        Grupa jest zamknięta: po przejściu kliknij „Dołącz do grupy” i poczekaj na akceptację.
                    </p>

                    <div className="mt-10 border-t border-text-dark/10 pt-8 flex items-center justify-center gap-4">
                        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full ring-4 ring-cream shadow-soft">
                            <Image src="/nowy-landing/klaudia-hero.jpg" alt="" fill sizes="64px" className="object-cover object-top" />
                        </div>
                        <p className="text-left">
                            <span className="block font-serif italic font-bold text-lg text-primary-green">
                                Do zobaczenia {GLOW_START_LABEL}!
                            </span>
                            <span className="text-text-dark/70">Klaudia</span>
                        </p>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
