// Kit (newsletter) — zapis subskrybenta przez API v4. WYŁĄCZNIE server-side (KIT_API_KEY).
// Konfiguracja konta (utworzona przez API 2026-11-18): tag "ebook-badania-hormonalne",
// pola własne "Zgoda marketingowa" (key: zgoda_marketingowa) i "Zrodlo zapisu" (key: zrodlo_zapisu).

const API_KEY = process.env.KIT_API_KEY ?? "";
const API_URL = "https://api.kit.com/v4";

export const KIT_TAGS = {
    ebookBadaniaHormonalne: Number(process.env.KIT_EBOOK_TAG_ID ?? 26104791),
    // Program Glow (/program-glow). Tag "glow-gwiazdka-2026" (utworzony przez API 2026-12-08) z edycji
    // grudniowej; DO DECYZJI: osobny tag na edycję styczniową (wtedy KIT_GLOW_TAG_ID w env).
    glow: Number(process.env.KIT_GLOW_TAG_ID ?? 27041191),
} as const;

export const KIT_FORMS = {
    // Formularz "12-2026 GLOW" (double opt-in, utworzony w Kit 2026-12-09). Dodanie do niego wysyła
    // mail potwierdzający, w którym jest link do grupy na Facebooku.
    // DO DECYZJI: nowy formularz Kit na edycję styczniową (wtedy KIT_GLOW_FORM_ID w env).
    glow: Number(process.env.KIT_GLOW_FORM_ID ?? 10307406),
} as const;

export type KitSubscribeInput = {
    email: string;
    tagId: number;
    /** Dowód zgody: data, wersja i treść klauzuli zapisywane w polu subskrybenta. */
    consent: string;
    source: string;
    /**
     * Formularz Kit z double opt-in. Nowa osoba powstaje jako "inactive" i dostaje mail potwierdzający
     * z formularza; po kliknięciu Kit zmienia ją na "active". Osoby już aktywnej Kit nie cofa do
     * "inactive" (API tego nie wspiera), więc dla niej wynik to "ok", a nie "pending_confirmation".
     */
    formId?: number;
};

export type KitSubscribeResult = "ok" | "pending_confirmation" | "invalid_email" | "error";

async function kitPost(path: string, body: unknown): Promise<Response> {
    return fetch(`${API_URL}${path}`, {
        method: "POST",
        headers: { "X-Kit-Api-Key": API_KEY, "Content-Type": "application/json" },
        body: JSON.stringify(body),
        cache: "no-store",
    });
}

/**
 * Tworzy (albo aktualizuje) subskrybenta, opcjonalnie dodaje go do formularza (double opt-in) i dodaje tag.
 * Nie rzuca wyjątków. Tag nie aktywuje osoby "inactive" (sprawdzone 2026-12-09).
 */
export async function subscribeToKit(input: KitSubscribeInput): Promise<KitSubscribeResult> {
    if (!API_KEY) {
        console.error("[kit] Brak KIT_API_KEY");
        return "error";
    }
    try {
        const created = await kitPost("/subscribers", {
            email_address: input.email,
            ...(input.formId ? { state: "inactive" } : {}),
            fields: { zgoda_marketingowa: input.consent, zrodlo_zapisu: input.source },
        });
        if (created.status === 422) return "invalid_email";
        if (!created.ok) {
            console.error(`[kit] Tworzenie subskrybenta: HTTP ${created.status}`);
            return "error";
        }
        const state = ((await created.json().catch(() => null)) as { subscriber?: { state?: string } } | null)?.subscriber?.state;
        if (input.formId) {
            const joined = await kitPost(`/forms/${input.formId}/subscribers`, { email_address: input.email });
            if (!joined.ok) {
                // Bez formularza nie wyjdzie mail potwierdzający, więc to błąd zapisu (ponowienie jest bezpieczne).
                console.error(`[kit] Dodanie do formularza: HTTP ${joined.status}`);
                return "error";
            }
        }
        const tagged = await kitPost(`/tags/${input.tagId}/subscribers`, { email_address: input.email });
        if (!tagged.ok) {
            // Subskrybent jest już na liście; brak tagu nie blokuje pobrania.
            console.error(`[kit] Tagowanie: HTTP ${tagged.status}`);
        }
        return input.formId && state === "inactive" ? "pending_confirmation" : "ok";
    } catch (error) {
        console.error("[kit] Błąd połączenia:", error);
        return "error";
    }
}
