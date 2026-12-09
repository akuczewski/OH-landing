"use client";

import { GLOW_GROUP_URL } from "@/lib/glow";

/** Przycisk do grupy na Facebooku (GLOW! na Gwiazdkę) z pomiarem kliknięcia. */
export default function GlowGroupButton({ href = GLOW_GROUP_URL, source }: { href?: string; source: string }) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => window.gtag?.("event", "join_group", { group: "opanujhormony", source })}
            className="mt-7 inline-flex items-center gap-2.5 rounded-full bg-accent-pink px-8 py-4 font-bold text-text-dark shadow-soft hover:brightness-95 hover:shadow-card active:scale-[0.98] transition-all duration-300"
        >
            <FacebookIcon />
            Dołączam do grupy
            <span aria-hidden="true">→</span>
        </a>
    );
}

function FacebookIcon() {
    return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="currentColor" aria-hidden="true">
            <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8v3h2.6V21h2.9z" />
        </svg>
    );
}
