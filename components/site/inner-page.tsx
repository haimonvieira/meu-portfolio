import Link from "next/link";
import type { ReactNode } from "react";
import { Header } from "./header";
import { Footer } from "./contact";
import { MotionLazy } from "./motion-lazy";
import { Tx } from "@/components/providers";
import type { T } from "@/lib/content";
export function InnerPage({label,title,lead,children}:{label:T;title:T;lead:T;children:ReactNode}) {
  return <>
    <Header/>
    <main id="conteudo" tabIndex={-1} className="mx-auto max-w-[1440px] px-5 py-12 md:px-10 md:py-20">
      <Link href="/" className="inline-flex min-h-11 items-center text-sm text-muted-foreground hover:text-foreground">← <span className="ml-2"><Tx t={{pt:"Página inicial",en:"Home"}}/></span></Link>
      <div className="mb-10 border-b pb-8 md:mb-14">
        <p className="eyebrow mb-4"><Tx t={label}/></p>
        <h1 className="display text-[clamp(40px,7vw,100px)]"><Tx t={title}/></h1>
        <p className="mt-5 max-w-[62ch] text-lg leading-relaxed text-muted-foreground"><Tx t={lead}/></p>
      </div>
      {children}
    </main>
    <Footer/>
    <MotionLazy/>
  </>;
}
