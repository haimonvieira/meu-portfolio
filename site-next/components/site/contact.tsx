"use client";

import { useState, type FormEvent } from "react";
import { EnvelopeSimple, GithubLogo, InstagramLogo, LinkedinLogo, WhatsappLogo } from "@phosphor-icons/react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";
import { Tx, useLang } from "@/components/providers";
import { Chars } from "@/components/site/hero";
import { CV, EMAIL, FORM_ENDPOINT, NAV, SECTIONS, SOCIAL, WHATSAPP } from "@/lib/content";
import { cn } from "@/lib/utils";

const wrap = "mx-auto w-full max-w-[1440px] px-5 md:px-10";
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
type Status = { type: "" | "ok" | "err"; msg: string };

export function Contact() {
  const { lang } = useLang();
  const en = lang === "en";
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<Status>({ type: "", msg: "" });

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      setStatus({ type: "err", msg: en ? "Fill in name, a valid e-mail and the message." : "Preencha nome, um e-mail válido e a mensagem." });
      form.querySelector<HTMLElement>(":invalid")?.focus();
      return;
    }
    const d = new FormData(form);
    setSending(true);
    setStatus({ type: "", msg: en ? "Sending…" : "Enviando…" });
    try {
      const r = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: d.get("name"),
          email: d.get("email"),
          message: d.get("message"),
          _honey: d.get("_honey"),
          _replyto: d.get("email"),
          _subject: "Contato pelo portfólio",
          _template: "table",
          _captcha: "false",
        }),
      });
      if (!r.ok) throw new Error(String(r.status));
      form.reset();
      setStatus({ type: "ok", msg: en ? "Message sent. I'll reply by e-mail." : "Mensagem enviada. Respondo por e-mail." });
    } catch {
      setStatus({ type: "err", msg: en ? `Could not send. Write to ${EMAIL}.` : `Não foi possível enviar. Escreva para ${EMAIL}.` });
    } finally {
      setSending(false);
    }
  }

  return (
    <section id="contato" aria-labelledby="t-call" className={cn(wrap, "py-24 md:py-40")}>
      <h2 id="t-call" data-call className="display text-[clamp(56px,13.6vw,230px)] md:text-[calc((min(100vw,1440px)-80px)/8.6)]">
        <Chars t={SECTIONS.call.l1} />
        <Chars t={SECTIONS.call.l2} className="text-highlight" />
      </h2>
      <div className="mt-14 grid gap-12 md:mt-24 md:grid-cols-2 md:gap-24">
        <div data-reveal>
          <a href={`mailto:${EMAIL}`} className="break-all border-b-2 border-primary text-[clamp(21px,2.6vw,38px)] font-semibold tracking-tight">
            {EMAIL}
          </a>
          <p className="mb-7 mt-5 max-w-[44ch] text-muted-foreground">
            <Tx t={SECTIONS.call.lead} />
          </p>
          <div className="flex flex-wrap gap-2.5">
            <a href={SOCIAL.linkedin} {...ext} className={cn(buttonVariants({ variant: "outline" }), "h-11 gap-2 bg-transparent px-4 text-[15px]")}>
              <LinkedinLogo data-icon="inline-start" /> LinkedIn
            </a>
            <a href={SOCIAL.github} {...ext} className={cn(buttonVariants({ variant: "outline" }), "h-11 gap-2 bg-transparent px-4 text-[15px]")}>
              <GithubLogo data-icon="inline-start" /> GitHub
            </a>
          </div>
        </div>
        <form data-reveal noValidate onSubmit={submit}>
          <FieldGroup>
          <Field>
            <FieldLabel htmlFor="f-name"><Tx t={{ pt: "Nome", en: "Name" }} /></FieldLabel>
            <Input id="f-name" name="name" autoComplete="name" required className="h-12 text-base" />
          </Field>
          <Field>
            <FieldLabel htmlFor="f-email">E-mail</FieldLabel>
            <Input id="f-email" name="email" type="email" autoComplete="email" required className="h-12 text-base" />
          </Field>
          <Field>
            <FieldLabel htmlFor="f-msg"><Tx t={{ pt: "Mensagem", en: "Message" }} /></FieldLabel>
            <Textarea id="f-msg" name="message" required className="min-h-36 text-base" />
          </Field>
          <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
          <Button type="submit" disabled={sending} className="h-12 text-[15px]">
            <Tx t={{ pt: "Enviar mensagem", en: "Send message" }} />
          </Button>
          <p role="status" aria-live="polite" className={cn("min-h-6 text-sm", status.type === "ok" && "text-highlight", status.type === "err" && "text-destructive")}>
            {status.msg}
          </p>
          </FieldGroup>
        </form>
      </div>
    </section>
  );
}

export function Footer() {
  const cols = [
    { h: { pt: "Navegar", en: "Navigate" }, items: NAV.slice(0, 4).map((n) => ({ label: n.label, href: n.href })) },
    {
      h: { pt: "Projetos", en: "Work" },
      items: [
        { label: { pt: "MonitorCNJ", en: "MonitorCNJ" }, href: "https://monitorcnj.com/", ext: true },
        { label: { pt: "Mash", en: "Mash" }, href: "https://frontend-a6u4.onrender.com", ext: true },
        { label: { pt: "Agent Toolbox", en: "Agent Toolbox" }, href: "https://github.com/haimonvieira/agent-toolbox", ext: true },
        { label: { pt: "Todos os projetos", en: "All projects" }, href: "#arquivo" },
      ],
    },
    {
      h: { pt: "Formação", en: "Education" },
      items: [
        { label: { pt: "DSM · Fatec Registro", en: "Software Dev · Fatec Registro" } },
        { label: { pt: "ONE · Oracle + Alura", en: "ONE · Oracle + Alura" } },
        { label: { pt: "Java com ML · SENAI", en: "Java with ML · SENAI" } },
      ],
    },
    {
      h: { pt: "Documentos", en: "Documents" },
      items: [
        { label: { pt: "Currículo (PDF)", en: "Résumé (PDF)" }, href: CV },
        { label: { pt: "Código do site", en: "Site source code" }, href: "https://github.com/haimonvieira/meu-portfolio", ext: true },
      ],
    },
    {
      h: { pt: "Contato", en: "Contact" },
      items: [
        { label: { pt: "E-mail", en: "E-mail" }, href: `mailto:${EMAIL}` },
        { label: { pt: "WhatsApp", en: "WhatsApp" }, href: WHATSAPP, ext: true },
        { label: { pt: "Registro, SP", en: "Registro, Brazil" } },
      ],
    },
  ];
  const socials = [
    { href: SOCIAL.github, label: "GitHub", Icon: GithubLogo },
    { href: SOCIAL.linkedin, label: "LinkedIn", Icon: LinkedinLogo },
    { href: SOCIAL.instagram, label: "Instagram", Icon: InstagramLogo },
    { href: `mailto:${EMAIL}`, label: "E-mail", Icon: EnvelopeSimple },
  ];

  return (
    <footer className="border-t bg-card">
      <div className={cn(wrap, "pt-16 md:pt-24")}>
        <div className="flex flex-wrap items-start justify-between gap-8 border-b pb-12">
          <div>
            <a href="#topo" className="display block text-[clamp(40px,7vw,112px)]">
              Haimon Cugler Vieira
            </a>
            <p className="mt-5 max-w-[42ch] text-muted-foreground">
              <Tx t={{ pt: "Desenvolvedor full stack de Registro, SP. Aberto a estágio ou vaga júnior.", en: "Full stack developer from Registro, Brazil. Open to internships and junior roles." }} />
            </p>
          </div>
          <ul className="flex gap-2">
            {socials.map(({ href, label, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  aria-label={label}
                  {...(href.startsWith("http") ? ext : {})}
                  className={cn(buttonVariants({ variant: "outline", size: "icon-lg" }), "size-12 bg-transparent hover:border-primary hover:bg-primary hover:text-primary-foreground")}
                >
                  <Icon className="size-5" />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="grid grid-cols-2 gap-8 border-b py-12 md:grid-cols-5">
          {cols.map((c) => (
            <div key={c.h.pt}>
              <h3 className="eyebrow mb-4">
                <Tx t={c.h} />
              </h3>
              <ul className="grid gap-2.5 text-[15px] text-muted-foreground">
                {c.items.map((it) => (
                  <li key={it.label.pt}>
                    {"href" in it && it.href ? (
                      <a href={it.href} {...("ext" in it && it.ext ? ext : {})} {...(it.href === CV ? { download: true } : {})} className="transition-colors hover:text-foreground">
                        <Tx t={it.label} />
                      </a>
                    ) : (
                      <Tx t={it.label} />
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap justify-between gap-3 py-7 pb-24 font-mono text-[13px] text-muted-foreground md:pb-7">
          <span>© {new Date().getFullYear()} Haimon Cugler Vieira</span>
          <a href="#topo" className="hover:text-foreground">
            <Tx t={{ pt: "Voltar ao topo ↑", en: "Back to top ↑" }} />
          </a>
        </div>
      </div>
    </footer>
  );
}

export function WhatsAppButton() {
  const { lang } = useLang();
  return (
    <a
      href={WHATSAPP}
      {...ext}
      aria-label={lang === "en" ? "Chat on WhatsApp" : "Conversar no WhatsApp"}
      className="fixed bottom-4 right-4 z-40 grid size-[52px] place-items-center rounded-full bg-primary text-primary-foreground shadow-[0_10px_30px_-10px_var(--primary)] transition-transform duration-300 hover:scale-105 md:bottom-6 md:right-6 md:size-14"
    >
      <WhatsappLogo weight="fill" className="size-7" />
    </a>
  );
}
