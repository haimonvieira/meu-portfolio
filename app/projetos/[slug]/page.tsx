import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { InnerPage } from "@/components/site/inner-page";
import { studies } from "@/lib/case-studies";
import { Tx } from "@/components/providers";
import { CV, SITE } from "@/lib/content";
import { pageMetadata, breadcrumbJsonLd, NAME } from "@/lib/seo";
export function generateStaticParams(){return studies.map(s=>({slug:s.slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{
 const {slug}=await params; const s=studies.find(x=>x.slug===slug);
 return s ? pageMetadata("/projetos/"+s.slug+"/", s.case.name+" – estudo de caso", s.summary.pt+" Projeto de "+NAME+". Tecnologias: "+s.case.tags.join(", ")+".", s.case.image) : {};
}
export default async function Page({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;const s=studies.find(x=>x.slug===slug);if(!s)notFound();
 return <InnerPage label={{pt:"Estudo de caso",en:"Case study"}} title={{pt:s.case.name,en:s.case.name}} lead={s.summary}>
   <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(breadcrumbJsonLd([{name:"Início",path:"/"},{name:"Projetos",path:"/projetos/"},{name:s.case.name,path:"/projetos/"+slug+"/"}])).replace(/</g,"\\u003c")}}/>
   <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@type":"CreativeWork",name:s.case.name,description:s.summary.pt,url:SITE+"/projetos/"+slug+"/",contributor:{"@type":"Person","@id":SITE+"/#person",name:NAME},keywords:s.case.tags,inLanguage:"pt-BR"}).replace(/</g,"\\u003c")}}/>
   <div className="grid gap-8 lg:grid-cols-[1fr_340px] lg:gap-16">
    <div>
      {s.case.image && <figure className="mb-8 overflow-hidden rounded-xl border bg-card">
        {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
        <img src={s.case.image} width={800} height={500} alt={s.case.name} className="h-auto w-full"/>
      </figure>}
      <div className="divide-y border-y">{s.details.map((d,i)=><section key={d.title.pt} className="grid gap-3 py-7 md:grid-cols-[170px_1fr]">
        <h2 className="text-lg font-semibold"><span className="mr-2 font-mono text-xs text-highlight">{String(i+1).padStart(2,"0")}</span><Tx t={d.title}/></h2>
        <p className="leading-relaxed text-muted-foreground"><Tx t={d.text}/></p>
      </section>)}</div>
    </div>
    <aside className="self-start border-t pt-6 lg:sticky lg:top-24">
      <p className="eyebrow mb-3"><Tx t={s.case.meta}/></p><p className="mb-6 text-sm text-muted-foreground">{s.case.year}</p>
      <h2 className="mb-3 text-lg font-semibold"><Tx t={{pt:"Tecnologias",en:"Technologies"}}/></h2>
      <ul className="mb-8 flex flex-wrap gap-2">{s.case.tags.map(x=><li key={x} className="rounded-md border px-3 py-1.5 text-sm">{x}</li>)}</ul>
      <div className="grid gap-3">{s.case.links.map(l=><a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center justify-between rounded-md bg-primary px-4 font-medium text-primary-foreground hover:opacity-85"><Tx t={l.label}/><span aria-hidden>↗</span></a>)}
      <a href={CV} download className="flex min-h-11 items-center rounded-md border px-4 hover:bg-card"><Tx t={{pt:"Baixar currículo",en:"Download résumé"}}/></a></div>
    </aside>
   </div>
   <nav aria-label="Projetos relacionados" className="mt-12 border-t pt-6"><h2 className="mb-4 text-xl font-semibold"><Tx t={{pt:"Outros estudos de caso",en:"Other case studies"}}/></h2><div className="flex flex-wrap gap-3">{studies.filter(x=>x.slug!==slug).map(x=><a key={x.slug} href={"/projetos/"+x.slug+"/"} className="rounded-md border px-4 py-3 hover:bg-card">{x.case.name} ↗</a>)}<Link href="/projetos/" className="rounded-md border px-4 py-3 hover:bg-card"><Tx t={{pt:"Todos os projetos",en:"All projects"}}/></Link></div></nav>
 </InnerPage>
}
