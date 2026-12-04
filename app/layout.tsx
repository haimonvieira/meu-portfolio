import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Providers } from "@/components/providers";
import { SITE } from "@/lib/content";
import { HOME_TITLE, HOME_DESCRIPTION, pageMetadata } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  ...pageMetadata("/", HOME_TITLE, HOME_DESCRIPTION),
  authors: [{ name: "Haimon Cugler Vieira", url: SITE }],
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  icons: { icon: [{url:"/assets/brand-icon.svg",type:"image/svg+xml"},{url:"/assets/brand-hv.png",type:"image/png",sizes:"144x144"}], apple: "/assets/brand-hv.png" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0d1311" },
    { media: "(prefers-color-scheme: light)", color: "#f4f8f7" },
  ],
};

// Aplica o tema salvo antes da primeira pintura (evita piscar).
const themeScript = `(function(){var r=document.documentElement,t="system";try{var v=localStorage.getItem("theme");if(v==="dark"||v==="light")t=v}catch(e){}r.dataset.themeMode=t;r.classList.toggle("dark",t==="dark"||(t==="system"&&matchMedia("(prefers-color-scheme: dark)").matches))})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${GeistSans.variable} ${GeistMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      {/* suppressHydrationWarning: extensões do navegador (ex.: ColorZilla) injetam atributos no body */}
      <body suppressHydrationWarning>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
