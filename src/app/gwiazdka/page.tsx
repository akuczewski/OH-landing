import type { Metadata } from "next";
import Image from "next/image";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import GlowSignup from "@/components/campaign/GlowSignup";
import { Accent, CheckIcon, Flower, Pill } from "@/components/nowy/ui";

// Kampania "GLOW! na Gwiazdkę": 7-dniowy program Klaudii (16-22.12.2026, 50 miejsc).
// Zapis na listę + newsletter (Kit), w nagrodę link do grupy na Facebooku.
// Treść: list Klaudii (dokument "…mi skóra wariuje?", 2026-12-08).

const PHOTO = "/nowy-landing/klaudia-hero.jpg";

const DESCRIPTION =
    "7-dniowy program Klaudii Kubrak i ekspertek OH! Club na skórę i hormony przed świętami. Bez liczenia kalorii i bez rezygnowania ze świąt. Start 16 grudnia, tylko 50 miejsc.";

export const metadata: Metadata = {
    title: "GLOW! na Gwiazdkę: 7 dni dla skóry i hormonów",
    description: DESCRIPTION,
    alternates: { canonical: "/gwiazdka" },
    openGraph: {
        type: "website",
        url: "/gwiazdka",
        title: "GLOW! na Gwiazdkę z Klaudią Kubrak",
        description: DESCRIPTION,
        images: [{ url: PHOTO, alt: "Klaudia Kubrak, dietetyczka kliniczna" }],
    },
};

const AREAS = [
    { title: "Jedzenie", text: "Cukier jest stabilny, a ochota na słodkie maleje." },
    { title: "Ruch", text: "Wspierasz poziom cukru bez godzin na siłowni." },
    { title: "Pielęgnacja", text: "Skóra łatwiej przetrwa grudniowy maraton." },
    { title: "Spokój", text: "Stres i krótki sen nie rozregulują Ci apetytu i cery." },
];

const FOR_YOU = [
    "przed świętami Twoja skóra zwykle się buntuje: pojawia się więcej wyprysków i stanów zapalnych, a skóra się przetłuszcza albo przesusza,",
    "masz ciągłą ochotę na słodkie i popołudniowe zjazdy energii,",
    "masz insulinooporność, PCOS albo po prostu chcesz zadbać o hormony,",
    "chcesz cieszyć się świątecznym stołem, a nie zaczynać wszystkiego od nowa w styczniu.",
];

const AFTER_7_DAYS = [
    "Będziesz wiedziała, jak jeść, żeby cukier nie skakał, także przy wigilijnym stole.",
    "Możesz zauważyć mniej popołudniowych zjazdów energii i mniejszą ochotę na słodkie.",
    "Będziesz mieć prostą rutynę dla skóry i wiedzę, co wspiera ją od środka.",
    "Spokojniej przejdziesz przez przedświąteczny stres.",
    "Wejdziesz w święta z planem, bez diety i bez wyrzutów sumienia.",
];

const CTA_LABEL = "Zajmuję swoje miejsce w GLOW! na Gwiazdkę";

function SectionHeading({ children }: { children: React.ReactNode }) {
    return <h2 className="font-serif font-bold text-3xl md:text-[2.5rem] leading-tight tracking-tight text-primary-green">{children}</h2>;
}

export default function GwiazdkaPage() {
    return (
        <div className="min-h-screen bg-cream text-text-dark font-sans selection:bg-accent-pink selection:text-text-dark">
            <Navbar />
            <main>
                {/* Hero */}
                <section className="pt-32 lg:pt-36 pb-16 px-6">
                    <div className="max-w-6xl mx-auto grid lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] gap-14 lg:gap-12 items-center">
                        <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
                            <Pill>7 dni · start 16 grudnia · tylko 50 miejsc</Pill>
                            <h1 className="font-serif font-bold text-4xl md:text-5xl lg:text-[3.5rem] leading-[1.1] tracking-tight text-primary-green mt-6">
                                GLOW! <Accent>na Gwiazdkę</Accent>
                            </h1>
                            <p className="text-lg text-text-dark/75 leading-relaxed max-w-xl mt-6">
                                Grudzień i przedświąteczny pęd nie oszczędzają ani skóry, ani hormonów. Szybkie posiłki, słodkie kawy,
                                grzańce, stres i za krótki sen.
                            </p>
                            <p className="text-lg text-text-dark/75 leading-relaxed max-w-xl mt-4">
                                Skóra wariuje, ochota na słodkie rośnie, a energia spada akurat wtedy, gdy chcesz cieszyć się świętami.
                            </p>
                            <a
                                href="#zapis"
                                className="mt-8 inline-flex items-center justify-center rounded-full bg-accent-pink px-8 py-3.5 font-bold text-text-dark shadow-soft hover:brightness-95 hover:shadow-card active:scale-[0.98] transition-all duration-300"
                            >
                                Zajmuję swoje miejsce
                            </a>
                            <ul className="flex flex-wrap justify-center lg:justify-start gap-x-5 gap-y-2 mt-7 font-semibold text-primary-green">
                                {["Bez liczenia kalorii", "Bez restrykcji", "Bez rezygnowania ze świąt"].map((t) => (
                                    <li key={t} className="flex items-center gap-1.5">
                                        <CheckIcon /> {t}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="relative w-full max-w-md mx-auto lg:mx-0 lg:ml-auto pb-20 sm:pb-12">
                            <div className="absolute -right-4 top-[30%] w-24 h-64 rounded-full bg-accent-pink/70" aria-hidden="true" />
                            <span className="absolute -right-2 -top-4 z-10"><Flower className="w-14 h-14" /></span>
                            <div className="relative aspect-[4/5] rounded-t-full rounded-b-[2.5rem] overflow-hidden bg-light-cream">
                                <Image src={PHOTO} alt="Klaudia Kubrak, dietetyczka kliniczna" fill sizes="(min-width: 1024px) 28rem, 90vw" className="object-cover object-top" priority />
                            </div>
                            <figure className="absolute left-0 sm:-left-8 bottom-0 max-w-[19rem] rounded-3xl bg-white p-5 shadow-card ring-1 ring-black/5">
                                <blockquote className="font-serif italic font-bold text-lg leading-snug text-primary-green">
                                    „W tym roku może być inaczej.”
                                </blockquote>
                                <figcaption className="text-sm text-text-dark/70 mt-3 leading-snug">
                                    <strong className="text-text-dark">Klaudia Kubrak</strong>, dietetyczka kliniczna
                                </figcaption>
                            </figure>
                        </div>
                    </div>
                </section>

                {/* W tym roku może być inaczej */}
                <section className="px-6 pb-16">
                    <div className="max-w-3xl mx-auto text-center">
                        <SectionHeading>
                            W tym roku <Accent>może być inaczej</Accent>
                        </SectionHeading>
                        <p className="text-lg text-text-dark/75 leading-relaxed mt-5">
                            Nie musisz rezygnować ze świąt ani przechodzić na dietę. Wystarczy kilka prostych kroków we właściwej
                            kolejności. Właśnie dlatego razem z ekspertkami OH! Club przygotowałyśmy GLOW! na Gwiazdkę.
                        </p>
                    </div>
                </section>

                {/* Czym jest */}
                <section className="bg-light-cream py-20 px-6">
                    <div className="max-w-6xl mx-auto">
                        <div className="max-w-3xl mx-auto text-center">
                            <Pill>16-22 grudnia</Pill>
                            <div className="mt-4">
                                <SectionHeading>
                                    Czym jest <Accent>GLOW! na Gwiazdkę</Accent>?
                                </SectionHeading>
                            </div>
                            <p className="text-lg text-text-dark/75 leading-relaxed mt-5">
                                GLOW! na Gwiazdkę to 7-dniowy program, który przygotowałam razem z ekspertkami. Startujemy w środę,
                                16 grudnia, i kończymy 22.12, tuż przed Wigilią.{" "}
                                <strong className="font-bold text-primary-green underline decoration-accent-pink decoration-2 underline-offset-4">
                                    Miejsc jest tylko 50.
                                </strong>
                            </p>
                            <p className="text-lg text-text-dark/75 leading-relaxed mt-4">
                                Codziennie dostaniesz jeden prosty krok, który zajmie Ci kilkanaście minut. Bez liczenia kalorii, bez
                                restrykcji i bez rezygnowania ze świąt. Każdy krok wzmacnia jeden z czterech obszarów, które przed świętami
                                najbardziej wpływają na skórę i hormony:
                            </p>
                        </div>
                        <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-12">
                            {AREAS.map((a, i) => (
                                <li key={a.title} className="rounded-[1.75rem] bg-white p-7 ring-1 ring-black/[0.04]">
                                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent-pink/60 text-sm font-bold text-primary-green">
                                        {i + 1}
                                    </span>
                                    <p className="font-serif font-bold text-xl text-primary-green mt-4">{a.title}</p>
                                    <p className="text-text-dark/70 mt-2 leading-relaxed">{a.text}</p>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                {/* Dla kogo + Co zmieni się */}
                <section className="py-20 px-6">
                    <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6">
                        <div className="rounded-[2rem] bg-white p-7 md:p-10 ring-1 ring-black/[0.04]">
                            <h2 className="font-serif font-bold text-2xl md:text-3xl leading-tight text-primary-green">
                                Ten program jest dla Ciebie, <Accent>jeśli…</Accent>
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

                {/* Jak dołączyć + zapis */}
                <section id="zapis" className="px-6 pb-20 scroll-mt-28">
                    <div className="max-w-3xl mx-auto rounded-[2rem] bg-white p-7 md:p-12 shadow-card ring-1 ring-black/[0.04]">
                        <GlowSignup
                            ctaLabel={CTA_LABEL}
                            header={
                                <div className="text-center mb-8">
                                    <Pill>Tylko 50 miejsc</Pill>
                                    <div className="mt-4">
                                        <SectionHeading>
                                            Jak <Accent>dołączyć</Accent>?
                                        </SectionHeading>
                                    </div>
                                    <p className="text-text-dark/75 md:text-lg leading-relaxed mt-5">
                                        Dzięki partnerom i markom, z którymi współpracujemy, masz szansę wziąć udział w programie
                                        bezpłatnie. Liczba miejsc jest ograniczona do 50. Wystarczy, że zapiszesz się poniżej, a przed
                                        startem dostaniesz na maila wszystkie informacje oraz link do zamkniętej grupy kobiet i ekspertek.
                                    </p>
                                </div>
                            }
                        />
                    </div>
                </section>

                {/* Podpis */}
                <section className="px-6 pb-24">
                    <div className="max-w-3xl mx-auto text-center">
                        <p className="font-serif italic font-bold text-2xl md:text-3xl leading-snug text-primary-green">
                            Daj sobie prezent jeszcze przed Gwiazdką. Do zobaczenia 16 grudnia!
                        </p>
                        <p className="font-serif text-xl text-text-dark mt-3">Klaudia</p>
                    </div>
                    <div className="max-w-3xl mx-auto mt-12 border-t border-text-dark/10 pt-10 flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
                        <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full ring-4 ring-white shadow-card">
                            <Image src={PHOTO} alt="" fill sizes="96px" className="object-cover object-top" />
                        </div>
                        <p className="italic text-text-dark/75 leading-relaxed">
                            <strong className="not-italic font-serif text-lg text-primary-green">mgr Klaudia Kubrak</strong>, dietetyczka
                            kliniczna. Od 8 lat pomaga kobietom z insulinoopornością, PCOS i trądzikiem. Twórczyni programu Opanuj Hormony
                            i aplikacji OH! Club.
                        </p>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}
