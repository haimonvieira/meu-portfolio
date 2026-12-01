import { Header } from "@/components/site/header";
import { Hero } from "@/components/site/hero";
import { About, Cases, GitHubStats, Path, Proof, Stack } from "@/components/site/sections";
import { Contact, Footer, WhatsAppButton } from "@/components/site/contact";
import { MotionLazy } from "@/components/site/motion-lazy";

export default function Home() {
  return (
    <>
      <Header />
      <main id="conteudo" tabIndex={-1} className="outline-none">
        <Hero />
        <Proof />
        <About />
        <Cases />
        <Stack />
        <GitHubStats />
        <Path />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
      <MotionLazy />
    </>
  );
}
