import { NextRequest, NextResponse } from "next/server";
import { EMAIL_RE } from "@/lib/ebook";
import { GLOW_CONSENT_TEXT, GLOW_CONSENT_VERSION, GLOW_GROUP_URL } from "@/lib/glow";
import { KIT_FORMS, KIT_TAGS, subscribeToKit } from "@/lib/kit";
import { createRateLimiter } from "@/lib/rateLimit";

// Zapis na listę programu "GLOW! na Gwiazdkę" (Kit: formularz 12-2026 GLOW z double opt-in + tag
// glow-gwiazdka-2026). Nowa osoba dostaje z Kit mail potwierdzający z linkiem do grupy na Facebooku
// (pending: true). Osoba już potwierdzona wcześniej (np. z ebooka) maila może nie dostać, dlatego
// link do grupy zawsze wraca też w odpowiedzi. Klucz Kit nigdy nie trafia do przeglądarki.

const rateLimited = createRateLimiter({ windowMs: 10 * 60 * 1000, max: 5 });

export async function POST(request: NextRequest) {
    let body: { email?: unknown; consent?: unknown; website?: unknown };
    try {
        body = await request.json();
    } catch {
        return NextResponse.json({ error: "Nieprawidłowe żądanie" }, { status: 400 });
    }

    // Pole-pułapka niewidoczne dla ludzi: wypełnione = bot. Udajemy sukces, nic nie zapisujemy.
    if (typeof body.website === "string" && body.website.trim() !== "") {
        return NextResponse.json({ ok: true, pending: true, groupUrl: GLOW_GROUP_URL });
    }

    const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
    if (!EMAIL_RE.test(email) || email.length > 254) {
        return NextResponse.json({ error: "Podaj poprawny adres e-mail." }, { status: 400 });
    }
    if (body.consent !== true) {
        return NextResponse.json({ error: "Zaznacz zgodę, aby zapisać się na listę." }, { status: 400 });
    }

    const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    if (rateLimited(ip)) {
        return NextResponse.json({ error: "Zbyt wiele prób. Spróbuj ponownie za kilka minut." }, { status: 429 });
    }

    const result = await subscribeToKit({
        email,
        tagId: KIT_TAGS.glowGwiazdka,
        formId: KIT_FORMS.glowGwiazdka,
        consent: `tak | ${new Date().toISOString()} | ${GLOW_CONSENT_VERSION} | ${GLOW_CONSENT_TEXT}`,
        source: "landing: GLOW! na Gwiazdkę",
    });

    if (result === "invalid_email") {
        return NextResponse.json({ error: "Ten adres e-mail wygląda na niepoprawny." }, { status: 400 });
    }
    if (result === "error") {
        return NextResponse.json({ error: "Nie udało się zapisać. Spróbuj ponownie za chwilę." }, { status: 502 });
    }
    return NextResponse.json({ ok: true, pending: result === "pending_confirmation", groupUrl: GLOW_GROUP_URL });
}
