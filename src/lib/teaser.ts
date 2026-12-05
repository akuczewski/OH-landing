// Czyste funkcje dla stron bazy wiedzy: zajawka paywall, czysty tekst, etykiety.
// Bez zależności od Reacta i Strapi, żeby dało się je łatwo testować.
//
// Zasada paywalla (SPEC-landing-seo-tresci.md, P2-P4): ukryta część treści NIE trafia
// do HTML-a. Te funkcje zwracają wyłącznie to, co wolno pokazać.

/** Markdown/HTML z CMS → czysty tekst (opisy SEO, liczenie długości). */
export function plainText(md: string): string {
    return md
        .replace(/<[^>]+>/g, " ")
        .replace(/^\s{0,3}#{1,6}\s+/gm, "")
        .replace(/^\s*>\s?/gm, "")
        .replace(/^\s*(?:[-*•]|\d+[.)])\s+/gm, "")
        .replace(/\*\*(.+?)\*\*/g, "$1")
        .replace(/__(.+?)__/g, "$1")
        .replace(/(^|\W)[_*](.+?)[_*](?=\W|$)/g, "$1$2")
        .replace(/\[(.+?)\]\((.+?)\)/g, "$1")
        .replace(/\s+/g, " ")
        .trim();
}

/** Krótki opis (meta description, kafelki): całe słowa, max `max` znaków. */
export function excerpt(md: string, max = 155): string {
    const text = plainText(md);
    if (text.length <= max) return text;
    const cut = text.slice(0, max - 1);
    const lastSpace = cut.lastIndexOf(" ");
    return `${(lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut).replace(/[\s,.;:!?-]+$/, "")}…`;
}

/** Akapity i bloki oddzielone pustą linią. */
export function splitBlocks(md: string): string[] {
    return md
        .replace(/\r\n/g, "\n")
        .split(/\n\s*\n/)
        .map((b) => b.trim())
        .filter(Boolean);
}

/** Śródtytuł: cała linia pogrubiona albo nagłówek markdown. Zwraca tekst albo null. */
export function headingOf(line: string): string | null {
    const l = line.trim();
    const bold = /^\*\*(.+?)\*\*[:.]?$/.exec(l);
    if (bold) return bold[1].trim();
    const hash = /^#{1,4}\s+(.+)$/.exec(l);
    if (hash) return hash[1].replace(/\*\*/g, "").trim();
    return null;
}

export type ArticleTeaser = {
    /** Markdown widocznej części (początek artykułu). */
    visible: string;
    /** Śródtytuły z ukrytej części (zachęta + słowa kluczowe), bez treści. */
    hiddenHeadings: string[];
};

/**
 * Początek artykułu do trybu paywall: ~25% tekstu, co najmniej `minChars` znaków,
 * cięcie na granicy akapitu. Zawsze zostaje coś do ukrycia, a widoczna część
 * nie kończy się samym śródtytułem.
 */
export function articleTeaser(md: string, opts: { ratio?: number; minChars?: number } = {}): ArticleTeaser {
    const { ratio = 0.25, minChars = 500 } = opts;
    const blocks = splitBlocks(md);
    const total = plainText(md).length;
    const target = Math.max(minChars, Math.round(total * ratio));

    if (blocks.length < 2) {
        // Jeden długi akapit: tniemy na granicy zdania.
        const text = blocks[0] ?? "";
        const sentences = text.match(/[^.!?]+[.!?]+(\s|$)/g) ?? [text];
        let visible = "";
        for (const s of sentences) {
            if (visible && plainText(visible).length >= target) break;
            if (visible.length + s.length >= text.length) break;
            visible += s;
        }
        return { visible: visible.trim() || sentences[0].trim(), hiddenHeadings: [] };
    }

    let count = 0;
    let length = 0;
    while (count < blocks.length - 1 && length < target) {
        length += plainText(blocks[count]).length;
        count++;
    }
    // Nie kończymy zajawki samym śródtytułem (wisi bez treści pod spodem).
    while (count > 1 && headingOf(blocks[count - 1]) !== null && !blocks[count - 1].includes("\n")) {
        count--;
    }

    const hiddenHeadings = blocks
        .slice(count)
        .map((b) => headingOf(b.split("\n")[0]))
        .filter((h): h is string => h !== null)
        .slice(0, 6);

    return { visible: blocks.slice(0, count).join("\n\n"), hiddenHeadings };
}

/** Sposób przygotowania → kroki (numeracja i myślniki z CMS usunięte). */
export function recipeSteps(preparation: string): string[] {
    return preparation
        .replace(/\r\n/g, "\n")
        .split("\n")
        .map((l) => l.trim().replace(/^(?:\d+[.)]|[-*•])\s*/, "").trim())
        .filter(Boolean);
}

/** Temat artykułu z CMS ("HORMONY", "hormony ") → klucz filtra i etykieta. */
export function normalizeTag(tag: string | null | undefined): { key: string; label: string } | null {
    const t = tag?.trim().replace(/\s+/g, " ");
    if (!t) return null;
    const key = t.toLocaleLowerCase("pl");
    return { key, label: key.charAt(0).toLocaleUpperCase("pl") + key.slice(1) };
}

// Kopia z libs/shared/types/strapi.ts (MEAL_SLOT_LABELS): landing deployuje się z osobnego
// repo i nie może importować z libs/.
export const MEAL_SLOT_LABELS: Record<string, string> = {
    sniadanie: "Śniadanie",
    przekaska: "Przekąska",
    obiad: "Obiad",
    kolacja: "Kolacja",
};

// Jednostki jak w libs/shared/types/strapi.ts (INGREDIENT_UNIT_LABELS), z polską odmianą
// [1, 2-4, 5+] (np. 1 łyżka, 2 łyżki, 6 łyżek). Obejmuje też wartości z polskimi znakami z enumu CMS.
const UNIT_FORMS: Record<string, [string, string, string]> = {
    g: ["g", "g", "g"],
    ml: ["ml", "ml", "ml"],
    szt: ["szt.", "szt.", "szt."],
    sztuka: ["szt.", "szt.", "szt."],
    lyzka: ["łyżka", "łyżki", "łyżek"],
    "łyżka": ["łyżka", "łyżki", "łyżek"],
    lyzeczka: ["łyżeczka", "łyżeczki", "łyżeczek"],
    "łyżeczka": ["łyżeczka", "łyżeczki", "łyżeczek"],
    szklanka: ["szklanka", "szklanki", "szklanek"],
    szczypta: ["szczypta", "szczypty", "szczypt"],
    plaster: ["plaster", "plastry", "plastrów"],
    garstka: ["garść", "garście", "garści"],
    opakowanie: ["opak.", "opak.", "opak."],
};

/** Polska odmiana po liczbie; ułamki (0,5 łyżki) w formie z 2-4. */
export function unitLabel(unit: string, amount: number): string {
    const forms = UNIT_FORMS[unit];
    if (!forms) return unit;
    if (!Number.isInteger(amount)) return forms[1];
    if (amount === 1) return forms[0];
    const d = amount % 10;
    const dd = amount % 100;
    return d >= 2 && d <= 4 && (dd < 12 || dd > 14) ? forms[1] : forms[2];
}

function formatNumber(n: number): string {
    const rounded = Math.round(n * 100) / 100;
    return String(rounded).replace(".", ",");
}

/** "1 garść (25 g)", "80 g", "6 łyżek (80 g)". Gramatura w nawiasie, gdy jednostka nie jest wagowa. */
export function ingredientAmount(i: { amount: number | null; unit: string | null; weight: number | null }): string {
    const parts: string[] = [];
    if (i.amount !== null && i.amount > 0) {
        const unit = i.unit ? unitLabel(i.unit, i.amount) : "";
        parts.push(`${formatNumber(i.amount)}${unit ? ` ${unit}` : ""}`);
    }
    if (i.weight && i.weight > 0 && i.unit !== "g" && i.unit !== "ml") {
        parts.push(parts.length ? `(${formatNumber(i.weight)} g)` : `${formatNumber(i.weight)} g`);
    }
    return parts.join(" ");
}

/** "2026-12-04T22:34:26Z" → "4 grudnia 2026". */
export function formatDatePl(iso: string | null | undefined): string | null {
    if (!iso) return null;
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return null;
    return d.toLocaleDateString("pl-PL", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Warsaw" });
}
