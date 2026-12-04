import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Providers } from "@/components/providers";
import { EMAIL, SITE, SOCIAL } from "@/lib/content";
import "./globals.css";

const title = "Haimon Cugler Vieira · Desenvolvedor Full Stack";
const description =
  "Desenvolvedor full stack e estudante de Desenvolvimento de Software Multiplataforma na Fatec Registro. MonitorCNJ em produção, PM e dev do Mash. Aberto a estágio ou vaga júnior.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title,
  description,
  authors: [{ name: "Haimon Cugler Vieira", url: SITE }],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, "max-image-preview": "large" } as Metadata["robots"],
  icons: { icon: [{url:"/assets/brand-icon.svg",type:"image/svg+xml"},{url:"/assets/brand-hv.png",type:"image/png",sizes:"144x144"}], apple: "/assets/brand-hv.png" },
  openGraph: {
    type: "profile",
    url: SITE,
    siteName: "Haimon Cugler Vieira",
    title,
    description,
    locale: "pt_BR",

    images: [{ url: "/assets/og-image.png", width: 1200, height: 630, alt: "Haimon Cugler Vieira, desenvolvedor full stack" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/assets/og-image.png"] },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0d1311" },
    { media: "(prefers-color-scheme: light)", color: "#f4f8f7" },
  ],
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE}/#person`,
      name: "Haimon Cugler Vieira",
      url: SITE,
      image: "https://github.com/haimonvieira.png",
      email: `mailto:${EMAIL}`,
      jobTitle: "Desenvolvedor Full Stack",
      address: { "@type": "PostalAddress", addressLocality: "Registro", addressRegion: "SP", addressCountry: "BR" },
      affiliation: [
        { "@type": "CollegeOrUniversity", name: "Fatec Registro" },
        { "@type": "EducationalOrganization", name: "Oracle Next Education (ONE)" },
        { "@type": "EducationalOrganization", name: "SENAI" },
      ],
      knowsAbout: ["Node.js", "Express", "PHP", "Java", "Spring Boot", "Python", "MySQL", "PostgreSQL", "MongoDB", "Tailwind CSS", "React", "Next.js", "GitHub Actions", "Model Context Protocol"],
      knowsLanguage: ["pt-BR", "en", "es"],
      sameAs: [SOCIAL.github, SOCIAL.linkedin, SOCIAL.instagram],
    },
    { "@type": "WebSite", "@id": `${SITE}/#website`, url: SITE, name: "Haimon Cugler Vieira", inLanguage: "pt-BR", author: { "@id": `${SITE}/#person` } },
  ],
};

// Aplica o tema salvo antes da primeira pintura (evita piscar).
const themeScript = `(function(){var r=document.documentElement,t="system";try{var v=localStorage.getItem("theme");if(v==="dark"||v==="light")t=v}catch(e){}r.dataset.themeMode=t;r.classList.toggle("dark",t==="dark"||(t==="system"&&matchMedia("(prefers-color-scheme: dark)").matches))})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${GeistSans.variable} ${GeistMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      {/* suppressHydrationWarning: extensões do navegador (ex.: ColorZilla) injetam atributos no body */}
      <body suppressHydrationWarning>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
