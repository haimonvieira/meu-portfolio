import { profileJsonLd } from "@/lib/seo";
import { Header } from "@/components/site/header";
import { Hero } from "@/components/site/hero";
import { About, Cases, GitHubStats, Path, Proof, Stack } from "@/components/site/sections";
import { Contact, Footer } from "@/components/site/contact";
import { MotionLazy } from "@/components/site/motion-lazy";

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(profileJsonLd).replace(/</g,"\\u003c")}}/>
      <Header />
      <main id="conteudo" tabIndex={-1} className="outline-none">
        <Hero />
        <Proof />
        <Cases />
        <About />
        <Stack />
        <GitHubStats />
        <Path />
        <Contact />
      </main>
      <Footer />
      <MotionLazy />
    </>
  );
}
