import Image from "next/image";
import Link from "next/link";
import SocialLinks from "./SocialLinks";

export default function Footer() {
    return (
        <footer className="bg-primary-green text-light-cream py-16 px-6 mt-20">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
                <div className="md:col-span-1 border-b border-light-cream/20 md:border-0 pb-8 md:pb-0">
                    <Link href="/" className="flex items-center gap-3 mb-6">
                        <Image
                            src="/logo.png"
                            alt="OH! Club"
                            width={50}
                            height={50}
                            className="rounded-xl shadow-md border border-light-cream/10"
                        />
                        <span className="font-serif text-3xl font-bold tracking-tighter text-accent-pink">
                            OH! Club
                        </span>
                    </Link>
                    <p className="text-light-cream/80 text-sm leading-relaxed mb-6 font-medium">
                        Twoja aplikacja, która rozumie kobiecy organizm. Połącz cykl, dietę, pielęgnację i medytację w jednym miejscu.
                    </p>
                </div>

                <div>
                    <h3 className="font-serif text-xl font-bold mb-6 text-accent-yellow">Produkt</h3>
                    <ul className="space-y-4 text-sm font-medium">
                        <li><Link href="/tworcy" className="hover:text-accent-pink transition-colors">Twórcy treści</Link></li>
                        <li><Link href="/baza-wiedzy" className="hover:text-accent-pink transition-colors">Baza wiedzy</Link></li>
                        <li><Link href="/cennik" className="hover:text-accent-pink transition-colors">Cennik</Link></li>
                        <li><Link href="/konsultacje" className="hover:text-accent-pink transition-colors">Konsultacje</Link></li>
                        {/* Opinie użytkowniczek: ukryte do czasu, aż będzie ich więcej (§1 zgłoszenia). */}
                        <li><Link href="/pobierz" className="hover:text-accent-pink transition-colors">Pobierz aplikację</Link></li>
                    </ul>
                </div>

                <div>
                    <h3 className="font-serif text-xl font-bold mb-6 text-accent-yellow">Firma</h3>
                    <ul className="space-y-4 text-sm font-medium">
                        {/* O nas: ukryte na razie (§1 zgłoszenia). */}
                        <li><Link href="/kontakt" className="hover:text-accent-pink transition-colors">Kontakt</Link></li>
                        <li><Link href="/media" className="hover:text-accent-pink transition-colors">Dla mediów</Link></li>
                    </ul>
                </div>

                <div>
                    <h3 className="font-serif text-xl font-bold mb-6 text-accent-yellow">Prawne</h3>
                    <ul className="space-y-4 text-sm font-medium">
                        <li><Link href="/polityka-prywatnosci" className="hover:text-accent-pink transition-colors">Regulamin i prywatność</Link></li>
                        <li><Link href="/cookies" className="hover:text-accent-pink transition-colors">Polityka Cookies</Link></li>
                    </ul>
                </div>
            </div>

            <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-light-cream/20 flex flex-col md:flex-row justify-between items-center gap-4">
                <p className="text-xs text-light-cream/60 font-medium">
                    &copy; {new Date().getFullYear()} OH! Club. Wszelkie prawa zastrzeżone.
                </p>
                <SocialLinks variant="dark" />
            </div>
        </footer>
    );
}
