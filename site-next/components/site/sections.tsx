"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  BellRinging,
  Certificate,
  ClockCounterClockwise,
  Code,
  CreditCard,
  FolderSimple,
  GraduationCap,
  ShieldCheck,
  Star,
  Translate,
} from "@phosphor-icons/react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Tx, useLang } from "@/components/providers";
import { ABOUT, CASES, FILTERS, GITHUB_USER, PATH, PROJECTS, PROOF, SECTIONS, STACK_ROWS, type T } from "@/lib/content";
import { cn } from "@/lib/utils";

const wrap = "mx-auto w-full max-w-[1440px] px-5 md:px-10";
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

export function SectionHead({ label, title, lead, id, center }: { n?: string; label: T; title: T; lead?: T; id: string; center?: boolean }) {
  return (
    <div data-reveal className={cn("mb-12 grid gap-5 md:mb-20 md:grid-cols-[220px_1fr]", center && "max-md:justify-items-center max-md:text-center")}>
      <p className="eyebrow pt-3">
        <Tx t={label} />
      </p>
      <div>
        <h2 id={id} className="display text-[clamp(44px,7.4vw,124px)]">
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
    <section id="sobre" aria-labelledby="t-sobre" className={cn(wrap, "py-24 md:py-40")}>
      <SectionHead n="01" label={SECTIONS.about.label} title={ABOUT.title} id="t-sobre" center />
      <div className="grid items-start gap-10 md:grid-cols-[minmax(220px,340px)_1fr] md:gap-20">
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

function Counter({ to }: { to: number }) {
  return (
    <b data-count={to} className="display text-[clamp(72px,10vw,170px)] text-highlight">
      {to}
    </b>
  );
}

export function Cases() {
  const { tr } = useLang();
  return (
    <section id="projetos" aria-labelledby="t-proj" className={cn(wrap, "py-24 md:py-40")}>
      <SectionHead n={SECTIONS.work.n} label={SECTIONS.work.label} title={SECTIONS.work.title} lead={SECTIONS.work.lead} id="t-proj" />
      {CASES.map((c) => (
        <article key={c.name} className="grid gap-8 border-t py-12 md:grid-cols-[minmax(280px,.8fr)_1.2fr] md:gap-20 md:py-20">
          <div data-reveal className="self-start md:sticky md:top-28">
            <p className="mb-5 flex justify-between font-mono text-[13px] text-muted-foreground">
              <Tx t={c.meta} />
              <span className="text-highlight">{c.year}</span>
            </p>
            <h3 className="display mb-6 text-[clamp(40px,5vw,80px)]">{c.name}</h3>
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
              {c.links.map((l, i) => (
                <a key={l.href} href={l.href} {...ext} className={cn(buttonVariants({ variant: i ? "outline" : "default" }), "h-11 gap-2 bg-clip-border px-4 text-[15px]", i && "bg-transparent")}>
                  <Tx t={l.label} />
                  <ArrowUpRight data-icon="inline-end" />
                </a>
              ))}
            </div>
          </div>
          <div>
            {c.image ? (
              <>
                <a data-frame href={c.links[0].href} {...ext} tabIndex={-1} aria-hidden className="block aspect-[16/10] overflow-hidden rounded-xl border bg-card">
                  {/* eslint-disable-next-line @next/next/no-img-element -- export estático sem otimizador de imagens */}
                  <img src={c.image} alt="" loading="lazy" className="h-[115%] w-full object-cover object-top will-change-transform" />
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
              <div data-reveal className="grid min-h-[clamp(240px,26vw,380px)] grid-cols-2 gap-px overflow-hidden rounded-xl border bg-border">
                {c.stats?.map((s) => (
                  <div key={s.value} className="flex flex-col justify-between bg-card p-6 md:p-9" aria-label={`${s.value} ${tr(s.label)}`}>
                    <Counter to={s.value} />
                    <span className="text-muted-foreground">
                      <Tx t={s.label} />
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </article>
      ))}
      <Archive />
      <aside data-reveal aria-label="Contato" className="mt-16 grid gap-6 rounded-2xl bg-primary p-7 text-primary-foreground md:mt-24 md:grid-cols-[1fr_auto] md:items-end md:p-12">
        <div>
          <p className="display text-[clamp(32px,4.4vw,64px)]">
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

function Archive() {
  const { tr, lang } = useLang();
  const [filter, setFilter] = useState<string>("all");
  const list = useMemo(() => PROJECTS.filter((p) => filter === "all" || p.cats.includes(filter)), [filter]);
  const n = list.length;

  return (
    <div id="arquivo" className="mt-16 md:mt-28">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-5">
        <h3 className="display text-[clamp(34px,4.4vw,64px)]">
          <Tx t={SECTIONS.all} />
        </h3>
        <ToggleGroup
          aria-label={lang === "en" ? "Filter projects" : "Filtrar projetos"}
          variant="outline"
          size="lg"
          value={[filter]}
          onValueChange={(v) => v[0] && setFilter(v[0])}
          className="flex-wrap"
        >
          {FILTERS.map((f) => (
            <ToggleGroupItem key={f.id} value={f.id} className="h-10 px-4">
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
                <a key={l.href} href={l.href} {...ext} aria-label={`${l.label}: ${p.name}`} className={cn(buttonVariants({ variant: "outline" }), "h-10 gap-1.5 bg-transparent px-3.5 text-sm")}>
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
    <section id="stack" aria-labelledby="t-stack" className="py-24 md:py-40">
      <div className={wrap}>
        <SectionHead n={SECTIONS.stack.n} label={SECTIONS.stack.label} title={SECTIONS.stack.title} lead={SECTIONS.stack.lead} id="t-stack" />
      </div>
      <ul className="sr-only">
        {STACK_ROWS.flat().map(([, name]) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
      {STACK_ROWS.map((row, r) => (
        <div key={r} aria-hidden className="belt-track overflow-hidden border-b first:border-t [mask:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
          <div className="belt flex w-max" style={{ ["--speed" as string]: r ? "62s" : "55s", animationDirection: r ? "reverse" : "normal" }}>
            {[...row, ...row].map(([slug, name], i) => (
              <span key={`${slug}-${i}`} className="group grid h-[clamp(128px,12vw,172px)] w-[clamp(148px,15vw,224px)] place-items-center content-center gap-3 border-r">
                {/* eslint-disable-next-line @next/next/no-img-element -- ícones SVG locais */}
                <img src={`/assets/icons/${slug}.svg`} alt="" width={64} height={64} className="tech-icon size-[clamp(44px,4.4vw,64px)] opacity-60 transition duration-300 group-hover:-translate-y-1 group-hover:opacity-100" />
                <span className="font-mono text-xs text-muted-foreground transition group-hover:text-highlight [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100">
                  {name}
                </span>
              </span>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}

type Gh = { repos: number; stars: number; last: number; langs: [string, number][] };
const COLORS = ["oklch(0.8 0.15 178)", "oklch(0.75 0.13 230)", "oklch(0.8 0.14 90)", "oklch(0.7 0.16 25)", "oklch(0.72 0.12 300)", "oklch(0.6 0.015 170)"];

export function GitHubStats() {
  const { lang, tr } = useLang();
  const [gh, setGh] = useState<Gh | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const ok = (r: Response) => (r.ok ? r.json() : Promise.reject(r.status));
    Promise.all([
      fetch(`https://api.github.com/users/${GITHUB_USER}`).then(ok),
      fetch(`https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&type=owner&sort=pushed`).then(ok),
    ])
      .then(([u, repos]: [{ public_repos: number }, { language: string | null; stargazers_count: number; pushed_at: string }[]]) => {
        const count: Record<string, number> = {};
        repos.forEach((r) => {
          if (r.language) count[r.language] = (count[r.language] || 0) + 1;
        });
        setGh({
          repos: u.public_repos,
          stars: repos.reduce((a, r) => a + r.stargazers_count, 0),
          last: Math.max(...repos.map((r) => Date.parse(r.pushed_at))),
          langs: Object.entries(count).sort((a, b) => b[1] - a[1]),
        });
      })
      .catch(() => setFailed(true));
  }, []);

  const en = lang === "en";
  // eslint-disable-next-line react-hooks/purity -- dias desde o último push, calculado no navegador
  const days = gh ? Math.max(0, Math.round((Date.now() - gh.last) / 864e5)) : null;
  const top = gh ? gh.langs.slice(0, 5) : [];
  const rest = gh ? gh.langs.slice(5).reduce((a, l) => a + l[1], 0) : 0;
  const all: [string, number][] = rest ? [...top, [en ? "Others" : "Outras", rest]] : top;
  const total = all.reduce((a, l) => a + l[1], 0);

  const cells = [
    { Icon: FolderSimple, v: gh ? gh.repos : 33, l: { pt: "repositórios públicos", en: "public repositories" } },
    { Icon: Code, v: gh ? gh.langs.length : "—", l: { pt: "linguagens nos repositórios", en: "languages in repos" } },
    { Icon: Star, v: gh ? gh.stars : "—", l: { pt: "estrelas recebidas", en: "stars received" } },
    { Icon: ClockCounterClockwise, v: days === null ? "—" : days === 0 ? (en ? "today" : "hoje") : `${days}d`, l: { pt: "desde o último push", en: "since last push" } },
  ];

  return (
    <section id="github" aria-labelledby="t-gh" className={cn(wrap, "py-24 md:py-40")}>
      <SectionHead n={SECTIONS.github.n} label={SECTIONS.github.label} title={SECTIONS.github.title} lead={SECTIONS.github.lead} id="t-gh" />
      <div data-reveal className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border bg-border lg:grid-cols-4">
        {cells.map(({ Icon, v, l }) => (
          <div key={l.pt} className="bg-background p-5 md:p-9">
            <Icon className="mb-4 size-6 text-highlight" aria-hidden />
            <b className="display block text-[clamp(44px,5.4vw,88px)]">{v}</b>
            <span className="text-muted-foreground">
              <Tx t={l} />
            </span>
          </div>
        ))}
      </div>
      {gh && (
        <>
          <div aria-hidden className="mt-7 flex h-2.5 overflow-hidden rounded-full bg-muted">
            {all.map((l, i) => (
              <i key={l[0]} style={{ width: `${(l[1] / total) * 100}%`, background: COLORS[i] }} />
            ))}
          </div>
          <p className="mt-3 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[13px] text-muted-foreground">
            {all.map((l, i) => (
              <span key={l[0]} className="inline-flex items-center gap-2">
                <i className="size-2.5 rounded-sm" style={{ background: COLORS[i] }} />
                {l[0]} {l[1]}
              </span>
            ))}
          </p>
        </>
      )}
      <p className="mt-4 font-mono text-[13px] text-muted-foreground">
        {failed
          ? tr({ pt: "Não deu para falar com a API do GitHub agora. O número de repositórios é o último conhecido.", en: "Could not reach the GitHub API right now. The repository count is the last known one." })
          : gh
            ? tr({ pt: "Linguagem principal por repositório.", en: "Main language per repository." })
            : ""}
      </p>
    </section>
  );
}

export function Path() {
  return (
    <section id="trajetoria" aria-labelledby="t-path" className={cn(wrap, "py-24 md:py-40")}>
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
