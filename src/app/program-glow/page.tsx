import type { Metadata } from "next";
import Image from "next/image";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import GlowSignup from "@/components/campaign/GlowSignup";
import { Accent, CheckIcon, Flower } from "@/components/nowy/ui";
import { GLOW_NAME, GLOW_PATH, GLOW_SIGNUP_DEADLINE_LABEL, GLOW_START_LABEL } from "@/lib/glow";

// Kampania "Hormonalny Glow Up": bezpłatne 7-dniowe wyzwanie Klaudii (7-13.01.2027, finał na live 13.01).
// Zapis na listę + newsletter (Kit, double opt-in), po potwierdzeniu link do grupy na Facebooku.
// Układ wg projektu od Klaudii (2026-12-23); FAQ i "Prowadzi" celowo POD zapisem (uwaga usera).
//
// !!! TEKSTY TYMCZASOWE: czekamy na treść od Klaudii (do podmiany w stałych poniżej i w sekcjach).
// Zdjęcia w public/program-glow/: hero, twarz, wypryski = oryginały od Klaudii (2026-12-24);
// klaudia = kadr z nowy-landing/klaudia-hero.jpg; grupa = Pexels 3926318; brzuch = Pexels 5938362.

const DESCRIPTION =
    "Bezpłatne 7-dniowe wyzwanie z Klaudią Kubrak: zacznij nowy rok od hormonów, a nie od kolejnej diety. Kilkanaście minut dziennie, zamknięta grupa i wsparcie ekspertek. Start 7 stycznia.";

export const metadata: Metadata = {
    title: "Hormonalny Glow Up: bezpłatne 7-dniowe wyzwanie",
    description: DESCRIPTION,
    alternates: { canonical: GLOW_PATH },
    openGraph: {
        type: "website",
        url: GLOW_PATH,
        title: "Hormonalny Glow Up z Klaudią Kubrak",
        description: DESCRIPTION,
        images: [{ url: "/program-glow/hero.jpg", alt: "Klaudia Kubrak, dietetyczka kliniczna" }],
    },
};

const CTA_LABEL = "Zajmuję bezpłatne miejsce";

const AFTER_HOLIDAYS = [
    "Więcej wyprysków, a skóra przetłuszczona albo przesuszona.",
    "Wzdęty brzuch i uczucie ciężkości.",
    "Ciągła ochota na słodkie i popołudniowe zjazdy energii.",
    "Zmęczenie, mimo że były wolne dni.",
    "Myśl, że od stycznia trzeba zacząć wszystko od nowa, z kolejną dietą.",
];

type IconName = "habit" | "group" | "live" | "path" | "award" | "gift";

const INCLUDED: { icon: IconName; title: string; text: string; featured?: boolean }[] = [
    { icon: "habit", title: "1 nawyk dziennie", text: "Jeden prosty krok na kilkanaście minut. Bez rewolucji i bez listy zakazów." },
    { icon: "group", title: "Zamknięta grupa", text: "Kobiety z podobnymi wyzwaniami i ekspertki OH! Club, które odpowiadają na pytania." },
    { icon: "live", title: "Finał na live 13.01", text: "Spotykamy się na żywo: podsumowanie, Twoje pytania i plan na kolejne tygodnie." },
    { icon: "path", title: "Co dalej? Ty decydujesz", text: "Po 7 dniach wiesz, co działa u Ciebie. Możesz iść dalej sama albo z aplikacją OH! Club." },
    { icon: "award", title: "Nagroda za zaangażowanie", text: "Najaktywniejsze uczestniczki dostaną nagrody od nas i od naszych partnerów." },
    { icon: "gift", title: "Prezenty od partnerów", text: "Dzięki markom, z którymi współpracujemy, udział jest bezpłatny.", featured: true },
];

const AREAS = [
    { title: "Jedzenie", text: "Stabilny cukier i mniejsza ochota na słodkie, bez liczenia kalorii." },
    { title: "Ruch", text: "Wspierasz wrażliwość na insulinę bez godzin na siłowni." },
    { title: "Pielęgnacja", text: "Prosta rutyna, która pomaga skórze się wyciszyć." },
    { title: "Spokój i sen", text: "Mniej stresu, lepszy sen i bardziej przewidywalny apetyt." },
];

const FOR_YOU = [
    "masz insulinooporność, PCOS albo po prostu chcesz zadbać o hormony,",
    "po świętach Twoja skóra się buntuje: wypryski, stany zapalne, przesuszenie,",
    "masz ciągłą ochotę na słodkie i popołudniowe zjazdy energii,",
    "chcesz zacząć rok od zmian, które zostaną z Tobą, a nie od kolejnej diety.",
];

const AFTER_7_DAYS = [
    "Będziesz wiedziała, jak jeść, żeby cukier nie skakał.",
    "Możesz zauważyć mniej zjazdów energii i mniejszą ochotę na słodkie.",
    "Będziesz mieć prostą rutynę dla skóry i wiedzę, co wspiera ją od środka.",
    "Wejdziesz w nowy rok z planem, bez restrykcji i wyrzutów sumienia.",
];

const FAQ = [
    { q: "Czy to naprawdę bezpłatne?", a: "Tak. Udział jest bezpłatny dzięki partnerom programu. Nie podajesz karty ani danych płatności." },
    { q: "Ile czasu dziennie potrzebuję?", a: "Kilkanaście minut. Codziennie dostajesz jeden krok, który robisz w swoim tempie." },
    { q: "Czy to dieta?", a: "Nie. Nie liczysz kalorii i niczego sobie nie odmawiasz. Zmieniasz kolejność i proporcje, a nie cały jadłospis." },
    {
        q: "Zapisałam się w grudniu. Co teraz?",
        a: "Jeśli byłaś w grudniowej edycji, jesteś już w naszej grupie. Zapisz się mimo to poniżej, żeby dostać maila ze szczegółami styczniowego startu.",
    },
    { q: "Nie mam Facebooka. Czy mogę wziąć udział?", a: "Tak. Najważniejsze informacje wyślemy też mailem, ale najwięcej wsparcia jest w grupie." },
];

function Eyebrow({ children, tone = "dark" }: { children: React.ReactNode; tone?: "dark" | "light" | "deep" }) {
    const color = tone === "light" ? "text-cream/70" : tone === "deep" ? "text-accent-pink-deep" : "text-text-dark/60";
    return <p className={`text-xs font-semibold uppercase tracking-[0.2em] ${color}`}>{children}</p>;
}

function SectionHeading({ children, className = "" }: { children: React.ReactNode; className?: string }) {
    return <h2 className={`font-serif font-bold text-3xl md:text-[2.6rem] leading-tight tracking-tight ${className}`}>{children}</h2>;
}

function CtaButton({ variant = "pink" }: { variant?: "pink" | "green" }) {
    const style =
        variant === "green" ? "bg-primary-green text-cream hover:brightness-110" : "bg-accent-pink text-text-dark hover:brightness-95 hover:shadow-card";
    return (
        <a
            href="#zapis"
            className={`inline-flex items-center justify-center rounded-full px-8 py-3.5 font-bold shadow-soft active:scale-[0.98] transition-all duration-300 ${style}`}
        >
            {CTA_LABEL}
        </a>
    );
}

function Tag({ children }: { children: React.ReactNode }) {
    return (
        <span className="absolute left-3 bottom-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-text-dark shadow-soft">
            {children}
        </span>
    );
}

function CardIcon({ name, className = "w-5 h-5" }: { name: IconName; className?: string }) {
    const common = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, className, "aria-hidden": true };
    switch (name) {
        case "habit":
            return (
                <svg {...common}>
                    <rect x="3" y="4.5" width="18" height="16" rx="2.5" />
                    <path d="M8 2.5v4M16 2.5v4M3 9.5h18M9 15l2 2 4-4" />
                </svg>
            );
        case "group":
            return (
                <svg {...common}>
                    <circle cx="9" cy="8" r="3.5" />
                    <path d="M2.5 20c.6-3.6 3.2-5.5 6.5-5.5s5.9 1.9 6.5 5.5M16 4.8a3.5 3.5 0 010 6.4M18.5 14.8c1.7.8 2.7 2.6 3 5.2" />
                </svg>
            );
        case "live":
            return (
                <svg {...common}>
                    <rect x="2.5" y="6" width="13.5" height="12" rx="2.5" />
                    <path d="M16 10.5l5.5-3v9l-5.5-3" />
                </svg>
            );
        case "path":
            return (
                <svg {...common}>
                    <path d="M12 21V3M12 5h6.5l2 2.5-2 2.5H12M12 12H5.5l-2 2.5 2 2.5H12" />
                </svg>
            );
        case "award":
            return (
                <svg {...common}>
                    <circle cx="12" cy="9" r="5.5" />
                    <path d="M8.5 13.5L7 21.5l5-2.5 5 2.5-1.5-8" />
                </svg>
            );
        case "gift":
            return (
                <svg {...common}>
                    <rect x="3" y="8" width="18" height="4.5" rx="1" />
                    <path d="M4.5 12.5V21h15v-8.5M12 8v13M12 8S10.5 3.5 8 3.5 5.5 6.5 8 8M12 8s1.5-4.5 4-4.5 2.5 3 0 4.5" />
                </svg>
            );
    }
}

export default function ProgramGlowPage() {
    return (
        <div className="min-h-screen bg-cream text-text-dark font-sans selection:bg-accent-pink selection:text-text-dark">
            <Navbar />
            <main>
                {/* Hero */}
                <section className="pt-32 lg:pt-36 pb-20 px-6">
                    <div className="max-w-6xl mx-auto grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] gap-14 lg:gap-12 items-center">
                        <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
                            <Eyebrow>7 dni · kilkanaście minut dziennie · bez diety</Eyebrow>
                            <h1 className="font-serif font-bold text-5xl md:text-6xl lg:text-[4.25rem] leading-[1.05] tracking-tight text-primary-green mt-5">
                                Hormonalny
                                <br />
                                <Accent tone="deep">Glow Up</Accent>
                            </h1>
                            <p className="font-serif text-xl md:text-2xl leading-snug text-primary-green max-w-md mt-6">
                                Zacznij nowy rok od hormonów, a nie od kolejnej diety.
                            </p>
                            <p className="text-lg text-text-dark/75 leading-relaxed max-w-xl mt-5">
                                7 prostych kroków, które po świętach wesprą Twoją skórę, energię i apetyt. W zamkniętej grupie, razem
                                z ekspertkami OH! Club, bezpłatnie.
                            </p>
                            <div className="mt-8 flex flex-col sm:flex-row items-center gap-4">
                                <CtaButton variant="green" />
                                <span className="text-sm text-text-dark/60">Zapisy do {GLOW_SIGNUP_DEADLINE_LABEL}</span>
                            </div>
                            <ul className="flex flex-wrap justify-center lg:justify-start gap-2 mt-7">
                                {["Bez liczenia kalorii", "Bez restrykcji", "Bezpłatnie"].map((t) => (
                                    <li key={t} className="rounded-full bg-accent-pink/60 px-3.5 py-1 text-xs md:text-sm font-semibold text-primary-green">
                                        {t}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="relative w-full max-w-md mx-auto lg:mx-0 lg:ml-auto pb-14">
                            <span className="absolute -right-2 -top-4 z-10">
                                <Flower className="w-14 h-14" />
                            </span>
                            <div className="relative aspect-[4/5] rounded-t-full rounded-b-[2.5rem] overflow-hidden bg-light-cream shadow-card">
                                <Image
                                    src="/program-glow/hero.jpg"
                                    alt="Klaudia Kubrak, dietetyczka kliniczna"
                                    fill
                                    sizes="(min-width: 1024px) 28rem, 90vw"
                                    className="object-cover object-top"
                                    priority
                                />
                            </div>
                            <div className="absolute left-0 sm:-left-8 bottom-0 flex items-center gap-3 rounded-2xl bg-white p-3.5 pr-5 shadow-card ring-1 ring-black/5">
                                <Image src="/logo.png" alt="" width={40} height={40} className="rounded-xl" />
                                <div className="text-left">
                                    <p className="font-bold text-sm text-primary-green">Start {GLOW_START_LABEL}</p>
                                    <p className="text-xs text-text-dark/60">Bezpłatne wyzwanie, 7 dni</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Zaraz po świętach */}
                <section className="bg-white py-20 px-6">
                    <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
                        {/* brzuch.jpg: Pexels (darmowe użycie komercyjne) https://www.pexels.com/photo/woman-suffering-from-a-stomach-pain-5938362/ */}
                        <div className="order-last lg:order-first grid grid-cols-2 gap-3 max-w-lg w-full mx-auto">
                            <div className="relative row-span-2 overflow-hidden rounded-3xl">
                                <Image src="/program-glow/wypryski.jpg" alt="Skóra z wypryskami na policzku i szyi" fill sizes="(min-width: 1024px) 15rem, 45vw" className="object-cover" />
                                <div className="min-h-[18rem]" />
                                <Tag>Wypryski</Tag>
                            </div>
                            <div className="relative overflow-hidden rounded-3xl">
                                <div className="relative aspect-square">
                                    <Image src="/program-glow/twarz.jpg" alt="Twarz z przesuszoną skórą" fill sizes="(min-width: 1024px) 15rem, 45vw" className="object-cover" />
                                </div>
                                <Tag>Przesuszona skóra</Tag>
                            </div>
                            <div className="relative overflow-hidden rounded-3xl">
                                <div className="relative aspect-square">
                                    <Image src="/program-glow/brzuch.jpg" alt="Kobieta leżąca na kanapie z rękami na brzuchu" fill sizes="(min-width: 1024px) 15rem, 45vw" className="object-cover" />
                                </div>
                                <Tag>Wzdęty brzuch</Tag>
                            </div>
                        </div>
                        <div>
                            <Eyebrow>Zaraz po świętach</Eyebrow>
                            <SectionHeading className="text-primary-green mt-3">
                                Święta za nami, a ciało <Accent tone="deep">wciąż to czuje</Accent>
                            </SectionHeading>
                            <ul className="mt-7 space-y-3">
                                {AFTER_HOLIDAYS.map((t) => (
                                    <li key={t} className="flex items-start gap-3 text-text-dark/80 leading-relaxed">
                                        <CheckIcon className="w-4 h-4 mt-1 text-accent-pink-deep" />
                                        {t}
                                    </li>
                                ))}
                            </ul>
                            <p className="mt-6 font-semibold text-primary-green leading-relaxed">
                                Nie potrzebujesz detoksu ani głodówki. Potrzebujesz kilku prostych kroków we właściwej kolejności.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Co dostajesz */}
                <section className="py-20 px-6">
                    <div className="max-w-6xl mx-auto">
                        <Eyebrow>Otrzymujesz za darmo</Eyebrow>
                        <SectionHeading className="text-primary-green mt-3">
                            Wszystko, czego potrzebujesz, żeby <Accent tone="deep">naprawdę zacząć</Accent>
                        </SectionHeading>
                        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
                            {INCLUDED.map((c) => (
                                <li
                                    key={c.title}
                                    className={`rounded-[1.75rem] p-7 ${c.featured ? "bg-primary-green text-cream" : "bg-white ring-1 ring-black/[0.04]"}`}
                                >
                                    <span className={c.featured ? "text-accent-pink" : "text-accent-pink-deep"}>
                                        <CardIcon name={c.icon} />
                                    </span>
                                    <p className={`font-serif font-bold text-xl mt-4 ${c.featured ? "text-cream" : "text-primary-green"}`}>{c.title}</p>
                                    <p className={`mt-2 leading-relaxed ${c.featured ? "text-cream/80" : "text-text-dark/70"}`}>{c.text}</p>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                {/* 7 dni */}
                <section className="bg-primary-green py-20 px-6 text-cream">
                    <div className="max-w-6xl mx-auto">
                        <Eyebrow tone="light">7-13 stycznia</Eyebrow>
                        <SectionHeading className="mt-3">
                            Czym zajmiemy się <Accent tone="pink">przez 7 dni</Accent>
                        </SectionHeading>
                        <p className="text-lg text-cream/80 leading-relaxed max-w-3xl mt-5">
                            Każdy krok wzmacnia jeden z czterech obszarów, które najmocniej wpływają na skórę, energię i hormony.
                        </p>
                        <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-10">
                            {AREAS.map((a, i) => (
                                <li key={a.title} className="rounded-[1.5rem] bg-cream/10 p-6">
                                    <span className="font-serif italic text-3xl text-accent-pink">{i + 1}</span>
                                    <p className="font-serif font-bold text-xl mt-3">{a.title}</p>
                                    <p className="text-cream/75 mt-2 leading-relaxed">{a.text}</p>
                                </li>
                            ))}
                        </ul>
                        <div className="mt-6 rounded-[1.75rem] bg-accent-pink p-7 md:p-9 text-text-dark flex flex-col md:flex-row md:items-center gap-6 md:justify-between">
                            <div className="max-w-xl">
                                <Eyebrow tone="deep">Co możesz zyskać</Eyebrow>
                                <p className="font-serif font-bold text-2xl md:text-3xl leading-tight text-primary-green mt-2">
                                    Zdrowszą skórę, więcej energii i smukłą, zdrową sylwetkę
                                </p>
                            </div>
                            <div className="shrink-0">
                                <CtaButton variant="green" />
                            </div>
                        </div>
                    </div>
                </section>

                {/* Nie robisz tego sama */}
                <section className="py-20 px-6">
                    <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <Eyebrow>Nie robisz tego sama</Eyebrow>
                            <SectionHeading className="text-primary-green mt-3">
                                Razem z kobietami, które <Accent tone="deep">przechodzą przez to samo</Accent>
                            </SectionHeading>
                            <p className="text-lg text-text-dark/75 leading-relaxed mt-5">
                                Najtrudniej jest wytrwać w pojedynkę. W grupie codziennie dzielimy się postępami, pytaniami i małymi
                                sukcesami, a ekspertki OH! Club są na miejscu, żeby pomóc.
                            </p>
                            <p className="text-text-dark/60 leading-relaxed mt-4">Grupa jest zamknięta: widzą ją tylko uczestniczki.</p>
                        </div>
                        {/* Zdjęcie z Pexels (licencja Pexels: darmowe użycie komercyjne, bez wymaganego podpisu):
                            https://www.pexels.com/photo/women-having-a-conversation-3926318/ */}
                        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2rem] shadow-card">
                            <Image src="/program-glow/grupa.jpg" alt="Kobiety rozmawiające przy stoliku" fill sizes="(min-width: 1024px) 36rem, 90vw" className="object-cover" />
                        </div>
                    </div>
                </section>

                {/* Dla kogo + co zmieni się */}
                <section className="pb-20 px-6">
                    <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6">
                        <div className="rounded-[2rem] bg-white p-7 md:p-10 ring-1 ring-black/[0.04]">
                            <h2 className="font-serif font-bold text-2xl md:text-3xl leading-tight text-primary-green">
                                Ten program jest dla Ciebie, <Accent tone="deep">jeśli…</Accent>
                            </h2>
                            <ul className="mt-6 space-y-4">
                                {FOR_YOU.map((t) => (
                                    <li key={t} className="flex items-start gap-3 text-text-dark/80 leading-relaxed">
                                        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-pink/60 text-primary-green">
                                            <CheckIcon className="w-3.5 h-3.5" />
                                        </span>
                                        {t}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="rounded-[2rem] bg-primary-green p-7 md:p-10 text-cream">
                            <h2 className="font-serif font-bold text-2xl md:text-3xl leading-tight">
                                Co zmieni się <Accent tone="pink">po 7 dniach</Accent>?
                            </h2>
                            <ul className="mt-6 space-y-4">
                                {AFTER_7_DAYS.map((t) => (
                                    <li key={t} className="flex items-start gap-3 text-cream/90 leading-relaxed">
                                        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-cream/15 text-accent-pink">
                                            <CheckIcon className="w-3.5 h-3.5" />
                                        </span>
                                        {t}
                                    </li>
                                ))}
                            </ul>
                            <p className="mt-7 border-t border-cream/15 pt-5 text-sm text-cream/70 leading-relaxed">
                                Skóra odnawia się w cyklu około miesiąca, więc 7 dni to mocny start, a nie magiczna różdżka. Zmiany w
                                energii i apetycie często widać szybciej.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Zapis */}
                <section id="zapis" className="px-6 pb-20 scroll-mt-28">
                    <div className="max-w-4xl mx-auto rounded-[2rem] bg-primary-green px-6 py-12 md:px-14 md:py-16 text-center text-cream shadow-card">
                        <GlowSignup
                            tone="dark"
                            ctaLabel="Zajmuję swoje miejsce"
                            header={
                                <div className="mb-8">
                                    <Eyebrow tone="light">Start {GLOW_START_LABEL} · liczba miejsc ograniczona</Eyebrow>
                                    <SectionHeading className="mt-3">
                                        Zajmij swoje miejsce w <Accent tone="pink">Glow Up</Accent>
                                    </SectionHeading>
                                    <p className="text-cream/80 md:text-lg leading-relaxed mt-4 max-w-xl mx-auto">
                                        Zapisz się, a przed startem dostaniesz na maila wszystkie informacje i link do zamkniętej grupy
                                        kobiet i ekspertek.
                                    </p>
                                </div>
                            }
                        />
                        <p className="font-serif italic text-lg text-cream/85 mt-10">
                            Daj sobie dobry start w nowy rok. Do zobaczenia {GLOW_START_LABEL}! <span className="not-italic">· Klaudia</span>
                        </p>
                    </div>
                </section>

                {/* Prowadzi */}
                <section className="bg-white py-20 px-6">
                    <div className="max-w-5xl mx-auto grid md:grid-cols-[18rem_minmax(0,1fr)] gap-10 md:gap-14 items-center">
                        {/* Kadr ze zdjęcia z sesji (nowy-landing/klaudia-hero.jpg); zdjęcie przy choince z projektu było za słabej jakości. */}
                        <div className="relative mx-auto h-64 w-64 md:h-72 md:w-72 overflow-hidden rounded-full ring-8 ring-light-cream shadow-card">
                            <Image src="/program-glow/klaudia.jpg" alt="Klaudia Kubrak" fill sizes="18rem" className="object-cover" />
                        </div>
                        <div className="text-center md:text-left">
                            <Eyebrow>Prowadzi</Eyebrow>
                            <h2 className="font-serif font-bold text-3xl md:text-4xl text-primary-green mt-3">mgr Klaudia Kubrak</h2>
                            <p className="text-text-dark/75 leading-relaxed mt-4">
                                Dietetyczka kliniczna. Od 8 lat pomaga kobietom z insulinoopornością, PCOS i trądzikiem. Twórczyni
                                programu Opanuj Hormony i aplikacji OH! Club.
                            </p>
                            <blockquote className="font-serif italic font-bold text-xl md:text-2xl leading-snug text-accent-pink-deep mt-6">
                                „W tym roku zamiast postanowień daj sobie plan dla hormonów.”
                            </blockquote>
                        </div>
                    </div>
                </section>

                {/* FAQ */}
                <section className="py-20 px-6">
                    <div className="max-w-3xl mx-auto">
                        <SectionHeading className="text-primary-green text-center">
                            Najczęstsze <Accent tone="deep">pytania</Accent>
                        </SectionHeading>
                        <div className="space-y-3 mt-10">
                            {FAQ.map((f) => (
                                <details key={f.q} className="group rounded-3xl bg-white px-6 py-4 ring-1 ring-black/[0.04]">
                                    <summary className="cursor-pointer list-none font-bold text-text-dark flex items-start gap-2">
                                        <span className="text-xs mt-1.5 transition-transform group-open:rotate-90" aria-hidden="true">
                                            ▶
                                        </span>
                                        {f.q}
                                    </summary>
                                    <p className="text-text-dark/75 leading-relaxed mt-3 pl-5">{f.a}</p>
                                </details>
                            ))}
                        </div>
                        <div className="mt-10 text-center">
                            <CtaButton />
                            <p className="text-sm text-text-dark/60 mt-3">
                                {GLOW_NAME} · start {GLOW_START_LABEL} · zapisy do {GLOW_SIGNUP_DEADLINE_LABEL}
                            </p>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}
