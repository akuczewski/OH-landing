import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Media zdjęć twórców treści pochodzi ze Strapi Cloud (zob. src/lib/strapi.ts).
    remotePatterns: [
      { protocol: "https", hostname: "*.strapiapp.com" },
      { protocol: "https", hostname: "*.media.strapiapp.com" },
    ],
  },
  // Robocza wersja nowej strony głównej trafiła na "/"; stary link (wysłany do testów) prowadzi na home.
  async redirects() {
    return [
      { source: "/nowy-landing", destination: "/", permanent: true },
      // Zakładka "Aplikacja" usunięta: jej treść jest na stronie głównej.
      { source: "/aplikacja", destination: "/", permanent: true },
      // Baza wiedzy: listy artykułów i przepisów to jedna strona z filtrem.
      { source: "/baza-wiedzy/artykuly", destination: "/baza-wiedzy?typ=artykuly", permanent: false },
      { source: "/baza-wiedzy/przepisy", destination: "/baza-wiedzy?typ=przepisy", permanent: false },
      { source: "/przepisy", destination: "/baza-wiedzy?typ=przepisy", permanent: false },
      // Kampania Glow: /gwiazdka (edycja grudniowa) zastąpiona przez /program-glow. Linki z postów i
      // maili oraz przekierowanie po potwierdzeniu w Kit (stary adres) trafiają na nowe strony.
      { source: "/gwiazdka", destination: "/program-glow", permanent: false },
      { source: "/gwiazdka/potwierdzone", destination: "/program-glow/potwierdzone", permanent: false },
    ];
  },
};

export default nextConfig;
