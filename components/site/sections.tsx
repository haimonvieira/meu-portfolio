"use client";
import Link from "next/link";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  BellRinging,
  Certificate,
  Code,
  CreditCard,
  GraduationCap,
  ShieldCheck,
  Translate,
} from "@phosphor-icons/react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Tx, useLang } from "@/components/providers";
import { ABOUT, CASES, FILTERS, PATH, PROJECTS, PROOF, SECTIONS, STACK_ROWS, type T } from "@/lib/content";
import { cn } from "@/lib/utils";

const wrap = "mx-auto w-full max-w-[1440px] px-5 md:px-10";
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

export function SectionHead({ label, title, lead, id, center }: { n?: string; label: T; title: T; lead?: T; id: string; center?: boolean }) {
  return (
    <div data-reveal className={cn("mb-8 grid gap-4 md:mb-12 md:grid-cols-[220px_1fr]", center && "max-md:justify-items-center max-md:text-center")}>
      <p className="eyebrow pt-3">
        <Tx t={label} />
      </p>
      <div>
        <h2 id={id} className="display text-[clamp(36px,5.6vw,82px)]">
          <Tx t={title} />
        </h2>
        {lead && (
          <p className="mt-6 max-w-[58ch] text-lg text-muted-foreground">
            <Tx t={lead} />
          </p>
        )}
      </div>
    </div>
  );
}

export function Proof() {
  return (
    <section aria-label="Destaques" className="border-b">
      <ul className={cn(wrap, "grid grid-cols-2 lg:grid-cols-4")}>
        {PROOF.map((p, i) => (
          <li
            key={p.value}
            data-reveal
            className={cn("grid content-start gap-2 py-7 pr-4 md:py-10", i % 2 === 1 && "border-l pl-4", i >= 2 && "max-lg:border-t", i === 2 && "lg:border-l lg:pl-4", "lg:[&:not(:first-child)]:pl-6")}
          >
            <b className="display text-[clamp(34px,4.4vw,64px)] text-highlight">{p.value}</b>
            <span className="text-[15px] leading-snug text-muted-foreground">
              <Tx t={p.label} />
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

const FACT_ICONS = { graduation: GraduationCap, certificate: Certificate, translate: Translate };

export function About() {
  return (
    <section id="sobre" aria-labelledby="t-sobre" className={cn(wrap, "py-14 md:py-24")}>
      <SectionHead n="01" label={SECTIONS.about.label} title={ABOUT.title} id="t-sobre" center />
      <div className="grid items-start gap-10 md:grid-cols-[minmax(220px,340px)_1fr] md:gap-12">
        <figure data-reveal className="relative mx-auto aspect-[4/5] w-[min(280px,74vw)] overflow-hidden rounded-xl bg-card md:w-full">
          {/* eslint-disable-next-line @next/next/no-img-element -- avatar externo do GitHub em site estático */}
          <img src="https://github.com/haimonvieira.png" alt="Foto de Haimon Cugler Vieira" width={460} height={460} loading="lazy" className="size-full object-cover grayscale" />
          <span className="absolute inset-0 bg-gradient-to-b from-transparent from-40% to-primary/40 mix-blend-color" />
          <figcaption className="absolute bottom-3 left-3 rounded-md bg-background px-2.5 py-1 font-mono text-xs text-muted-foreground">@haimonvieira</figcaption>
        </figure>
        <div>
          <p data-reveal className="text-[clamp(24px,3vw,42px)] font-medium leading-[1.3] tracking-[-0.02em] max-md:text-center">
            <Tx t={ABOUT.text} />{" "}
            <span className="text-highlight">
              <Tx t={ABOUT.textStrong} />
            </span>
          </p>
          <dl data-reveal className="mt-12 grid overflow-hidden rounded-xl border bg-border md:grid-cols-3 [&>div]:bg-background gap-px">
            {ABOUT.facts.map((f) => {
              const Icon = FACT_ICONS[f.icon as keyof typeof FACT_ICONS];
              return (
                <div key={f.icon} className="p-5">
                  <Icon className="mb-3 size-6 text-highlight" aria-hidden />
                  <dt className="mb-1 font-mono text-xs text-muted-foreground">
                    <Tx t={f.k} />
                  </dt>
                  <dd className="font-medium">
                    <Tx t={f.v} />
                  </dd>
                </div>
              );
            })}
          </dl>
        </div>
      </div>
    </section>
  );
}

const STRIP_ICONS = { bell: BellRinging, card: CreditCard, shield: ShieldCheck };

export function Cases() {
  return (
    <section id="projetos" aria-labelledby="t-proj" className={cn(wrap, "py-14 md:py-24")}>
      <SectionHead n={SECTIONS.work.n} label={SECTIONS.work.label} title={SECTIONS.work.title} lead={SECTIONS.work.lead} id="t-proj" />
      {CASES.map((c) => (
        <article key={c.name} className="grid grid-cols-1 gap-8 border-t py-8 md:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] md:gap-12 md:py-12">
          <div data-reveal className="min-w-0 self-start">
            <p className="mb-5 flex justify-between font-mono text-[13px] text-muted-foreground">
              <Tx t={c.meta} />
              <span className="text-highlight">{c.year}</span>
            </p>
            <h3 className="display mb-6 text-[clamp(32px,4vw,58px)]">{c.name}</h3>
            <dl className="mb-6 grid gap-4">
              {c.rows.map((r) => (
                <div key={r.k.pt}>
                  <dt className="eyebrow mb-1">
                    <Tx t={r.k} />
                  </dt>
                  <dd className="text-muted-foreground">
                    <Tx t={r.v} />
                  </dd>
                </div>
              ))}
            </dl>
            <ul className="mb-7 flex flex-wrap gap-1.5" aria-label="Tecnologias">
              {c.tags.map((tag) => (
                <li key={tag}>
                  <Badge variant="outline" className="h-7 rounded-full px-3 font-mono text-xs font-normal text-muted-foreground">
                    {tag}
                  </Badge>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-2.5">
              <a href={`/projetos/${c.name === "MonitorCNJ" ? "monitorcnj" : c.name.startsWith("Mash") ? "conloq" : "agent-toolbox"}/`} className={cn(buttonVariants(), "h-11 px-4")}><Tx t={{pt:"Estudo de caso",en:"Case study"}} /></a>
              {c.links.map((l) => (
                <a key={l.href} href={l.href} {...ext} className={cn(buttonVariants({ variant: "outline" }), "h-11 gap-2 bg-clip-border px-4 text-[15px]" , "bg-transparent")}>
                  <Tx t={l.label} />
                  <ArrowUpRight data-icon="inline-end" />
                </a>
              ))}
            </div>
          </div>
          <div>
            {c.image ? (
              <>
                <a data-frame href={c.links[0].href} {...ext} aria-label={c.name} className="block aspect-[16/10] overflow-hidden rounded-xl border bg-card">
                  {/* eslint-disable-next-line @next/next/no-img-element -- export estático sem otimizador de imagens */}
                  <img src={c.image} alt={c.name} width={800} height={500} loading="lazy" className="size-full object-contain object-top" />
                </a>
                {c.strip && (
                  <ul className="mt-3 grid gap-3 sm:grid-cols-3">
                    {c.strip.map((s) => {
                      const Icon = STRIP_ICONS[s.icon];
                      return (
                        <li key={s.icon} className="rounded-xl border p-4 font-mono text-[13px] text-muted-foreground">
                          <Icon className="mb-2 size-6 text-highlight" aria-hidden />
                          <Tx t={s.label} />
                        </li>
                      );
                    })}
                  </ul>
                )}
              </>
            ) : (
              <div className="overflow-hidden rounded-xl border bg-card p-6 md:p-10">
                <p className="eyebrow mb-5">Agent Toolbox / README</p>
                <pre className="whitespace-pre-wrap [overflow-wrap:anywhere] font-mono text-sm leading-8 text-muted-foreground"><code><span className="text-highlight">$</span> git clone https://github.com/haimonvieira/agent-toolbox.git
{"\n"}<span className="text-highlight">#</span> Agent Skills · MCP · OpenCode
{"\n"}<span className="text-highlight">#</span> <Tx t={{pt:"Origem, licença e instalação documentadas",en:"Documented sources, licenses and installation"}} /></code></pre>
              </div>
            )}
          </div>
        </article>
      ))}
      <div className="border-t pt-7"><Link href="/projetos/" className={cn(buttonVariants({variant:"outline"}),"h-12 px-5")}><Tx t={{pt:"Explorar todos os projetos",en:"Explore all projects"}} /> <ArrowUpRight aria-hidden /></Link></div>
      <aside data-reveal aria-label="Contato" className="mt-10 grid gap-6 rounded-xl bg-primary p-7 text-primary-foreground md:mt-12 md:grid-cols-[1fr_auto] md:items-end md:p-12">
        <div>
          <p className="display text-[clamp(28px,3.3vw,48px)]">
            <Tx t={{ pt: "Precisa de alguém que já colocou produto no ar?", en: "Need someone who has already shipped a product?" }} />
          </p>
          <p className="mt-4 max-w-[52ch] text-[17px] opacity-80">
            <Tx t={{ pt: "Estou disponível para estágio ou vaga júnior. O currículo tem uma página.", en: "I'm available for internships and junior roles. My résumé is one page." }} />
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <a href="#contato" className={cn(buttonVariants(), "h-12 bg-primary-foreground px-5 text-[15px] text-primary hover:bg-primary-foreground/90")}>
            <Tx t={{ pt: "Falar comigo", en: "Get in touch" }} />
          </a>
          <a href="/assets/curriculo-haimon-cugler-vieira.pdf" download className={cn(buttonVariants({ variant: "outline" }), "h-12 border-primary-foreground/40 bg-transparent px-5 text-[15px] text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground")}>
            <Tx t={{ pt: "Baixar currículo", en: "Download résumé" }} />
          </a>
        </div>
      </aside>
    </section>
  );
}

export function Archive() {
  const { tr, lang } = useLang();
  const [filter, setFilter] = useState<string>("all");
  useEffect(() => {
    const sync = () => {
      const f = new URLSearchParams(location.search).get("tipo") || "all";
      setFilter(FILTERS.some(x => x.id === f) ? f : "all");
    };
    sync();
    addEventListener("popstate", sync);
    return () => removeEventListener("popstate", sync);
  }, []);
  const changeFilter = (f: string) => {
    setFilter(f);
    const url = new URL(location.href);
    if (f === "all") url.searchParams.delete("tipo"); else url.searchParams.set("tipo", f);
    history.pushState(null, "", url);
  };
  const list = useMemo(() => PROJECTS.filter((p) => filter === "all" || p.cats.includes(filter)), [filter]);
  const n = list.length;

  return (
    <div id="arquivo" className="mt-8 md:mt-12">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-5">
        <h3 className="display text-[clamp(34px,4.4vw,64px)]">
          <Tx t={SECTIONS.all} />
        </h3>
        <ToggleGroup
          aria-label={lang === "en" ? "Filter projects" : "Filtrar projetos"}
          variant="outline"
          size="lg"
          value={[filter]}
          onValueChange={(v) => v[0] && changeFilter(v[0])}
          className="flex-wrap"
        >
          {FILTERS.map((f) => (
            <ToggleGroupItem key={f.id} value={f.id} className="h-11 px-4">
              <Tx t={f.label} />
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>
      <p aria-live="polite" className="mb-2 font-mono text-[13px] text-muted-foreground">
        {lang === "en" ? `${n} project${n === 1 ? "" : "s"}` : `${n} projeto${n === 1 ? "" : "s"}`}
      </p>
      <ul className="border-t">
        {list.map((p) => (
          <li key={p.name} className="grid gap-2 border-b py-6 transition-colors md:grid-cols-[180px_1fr_auto] md:gap-6 [@media(hover:hover)]:hover:bg-card/70">
            <span className="pt-1 font-mono text-[13px] text-muted-foreground">
              <Tx t={p.kind} />
            </span>
            <div>
              <h4 className="mb-1.5 text-xl font-semibold tracking-tight">{p.name}</h4>
              <p className="max-w-[62ch] text-[15px] text-muted-foreground">
                <Tx t={p.desc} />
              </p>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {p.tags.map((tag) => (
                  <li key={tag} className="rounded-full border px-2.5 py-0.5 font-mono text-xs text-muted-foreground">
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-2 flex flex-wrap gap-2 md:mt-0 md:justify-end">
              {p.links.map((l) => (
                <a key={l.href} href={l.href} {...ext} aria-label={`${l.label}: ${p.name}`} className={cn(buttonVariants({ variant: "outline" }), "h-11 gap-1.5 bg-transparent px-3.5 text-sm")}>
                  {l.label}
                  <ArrowUpRight data-icon="inline-end" />
                </a>
              ))}
            </div>
          </li>
        ))}
      </ul>
      <p className="sr-only">{tr({ pt: "Fim da lista de projetos", en: "End of project list" })}</p>
    </div>
  );
}

export function Stack() {
  return (
    <section id="stack" aria-labelledby="t-stack" className="py-14 md:py-24">
      <div className={wrap}>
        <SectionHead n={SECTIONS.stack.n} label={SECTIONS.stack.label} title={SECTIONS.stack.title} lead={SECTIONS.stack.lead} id="t-stack" />
      </div>
      <div className={cn(wrap,"grid gap-0 border-y sm:grid-cols-2 lg:grid-cols-3")}>
        {[
          {label:{pt:"Back-end",en:"Back end"}, items:STACK_ROWS[0].slice(0,6), proof:"MonitorCNJ · Conloq · Fórum Hub"},
          {label:{pt:"Banco de dados",en:"Databases"},items:STACK_ROWS[0].slice(6,10),proof:"Conloq · Voll.med API"},
          {label:{pt:"Front-end",en:"Front end"},items:STACK_ROWS[1].slice(0,6),proof:"MonitorCNJ · AluraBooks"},
          {label:{pt:"Qualidade e entrega",en:"Quality & delivery"},items:STACK_ROWS[1].filter(x=>["git","githubactions","vercel"].includes(x[0])),proof:"Conloq · Agent Toolbox"},
          {label:{pt:"Engenharia com IA",en:"AI engineering"},items:STACK_ROWS[1].filter(x=>["claude","modelcontextprotocol"].includes(x[0])),proof:"Agent Toolbox"},
          {label:{pt:"Ferramentas",en:"Tools"},items:[STACK_ROWS[0][11],STACK_ROWS[1][10]],proof:"APIs · protótipos"},
        ].map(g=><div key={g.label.pt} className="border-b p-5 sm:p-6 lg:border-r">
          <h3 className="mb-4 text-xl font-semibold"><Tx t={g.label}/></h3>
          <ul className="flex flex-wrap gap-x-4 gap-y-3">{g.items.map(([slug,name])=><li key={slug} className="flex items-center gap-2 text-sm">
            {/* eslint-disable-next-line @next/next/no-img-element -- SVG local */}
            <img src={`/assets/icons/${slug}.svg`} width={20} height={20} alt="" className="tech-icon size-5"/>{name}</li>)}</ul>
          <p className="mt-4 text-sm text-muted-foreground">{g.proof}</p>
        </div>)}
      </div>
      <div className={cn(wrap,"mt-6")}><Link href="/laboratorio/" className={cn(buttonVariants({variant:"outline"}),"h-12")}><Tx t={{pt:"Laboratório de IA e engenharia",en:"AI and engineering lab"}} /> <ArrowUpRight aria-hidden /></Link></div>
    </section>
  );
}

export function GitHubStats() {
  const entries = [
    {name:"Agent Toolbox",desc:{pt:"Skills, MCPs e configuração de agentes",en:"Skills, MCPs and agent configuration"},href:"https://github.com/haimonvieira/agent-toolbox"},
    {name:"Fórum Hub",desc:{pt:"API REST com Spring Boot e autenticação",en:"Spring Boot REST API and authentication"},href:"https://github.com/haimonvieira/challenge-forum-hub"},
    {name:"DSM Atlas",desc:{pt:"Materiais e projetos acadêmicos",en:"Academic materials and projects"},href:"https://github.com/haimonvieira/desenvolvimento-de-software-multiplataforma"},
  ];
  return <section id="github" aria-labelledby="t-gh" className={cn(wrap,"py-14 md:py-24")}>
    <SectionHead label={SECTIONS.github.label} title={SECTIONS.github.title} lead={SECTIONS.github.lead} id="t-gh" />
    <div className="grid gap-0 border-y md:grid-cols-3">{entries.map(e=><a key={e.name} href={e.href} {...ext} className="group grid gap-3 border-b p-5 hover:bg-card md:border-r md:p-7">
      <div className="flex items-center justify-between gap-3"><Code aria-hidden className="size-6 text-highlight"/><ArrowUpRight aria-hidden className="size-5 text-highlight transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"/></div>
      <h3 className="text-xl font-semibold">{e.name}</h3><p className="text-sm text-muted-foreground"><Tx t={e.desc}/></p>
    </a>)}</div>
    <a href="https://github.com/haimonvieira" {...ext} className={cn(buttonVariants({variant:"outline"}),"mt-5 h-11")}><Tx t={{pt:"Ver perfil no GitHub",en:"View GitHub profile"}} /> <ArrowUpRight aria-hidden /></a>
  </section>;
}

export function Path() {
  return (
    <section id="trajetoria" aria-labelledby="t-path" className={cn(wrap, "py-14 md:py-24")}>
      <SectionHead n={SECTIONS.path.n} label={SECTIONS.path.label} title={SECTIONS.path.title} id="t-path" />
      <ol className="grid border-l pl-6 lg:grid-cols-5 lg:border-l-0 lg:border-t lg:pl-0">
        {PATH.map((s) => (
          <li key={s.yr.pt} data-step className="relative pb-8 lg:pr-6 lg:pt-7 lg:pb-0 [&:not(:last-child)]:lg:mr-6 [&:not(:last-child)]:lg:border-r">
            <span
              className={cn(
                "absolute -left-[29px] top-1.5 size-2.5 rounded-full lg:-top-[5px] lg:left-0",
                s.now ? "bg-primary shadow-[0_0_0_5px_color-mix(in_oklch,var(--primary)_25%,transparent)]" : "bg-muted-foreground",
              )}
            />
            <span className="font-mono text-[13px] text-muted-foreground">
              <Tx t={s.yr} />
            </span>
            <h3 className="mb-2 mt-2.5 text-xl font-semibold leading-tight tracking-tight">
              <Tx t={s.h} />
            </h3>
            <p className="text-[15px] text-muted-foreground">
              <Tx t={s.p} />
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
