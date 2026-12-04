"use client";
import Link from "next/link";

import { useState, type FormEvent } from "react";
import { EnvelopeSimple, GithubLogo, InstagramLogo, LinkedinLogo, WhatsappLogo } from "@phosphor-icons/react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";
import { Tx, useLang } from "@/components/providers";
import { CV, EMAIL, FORM_ENDPOINT, NAV, SECTIONS, SOCIAL, WHATSAPP } from "@/lib/content";
import { cn } from "@/lib/utils";

const wrap = "mx-auto w-full max-w-[1440px] px-5 md:px-10";
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
type Status = { type: "" | "ok" | "err"; msg: string };

export function Contact() {
  const { lang } = useLang();
  const en = lang === "en";
  const [errors, setErrors] = useState<Record<string,string>>({});
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<Status>({ type: "", msg: "" });

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      const next: Record<string,string> = {};
      for (const input of Array.from(form.querySelectorAll<HTMLInputElement|HTMLTextAreaElement>("input[required], textarea[required]"))) {
        if (!input.validity.valid) next[input.name] = input.name === "email" ? (en ? "Enter a valid email address." : "Informe um e-mail válido.") : (en ? "Fill in this field." : "Preencha este campo.");
      }
      setErrors(next);
      setStatus({ type: "err", msg: en ? "Check the highlighted fields." : "Verifique os campos indicados." });
      form.querySelector<HTMLElement>(":invalid")?.focus();
      return;
    }
    setErrors({});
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
      const result = await r.json();
      if (result.success === false || result.success === "false") throw new Error("FormSubmit rejected");
      form.reset();
      setStatus({ type: "ok", msg: en ? "Message sent. I'll reply by e-mail." : "Mensagem enviada. Respondo por e-mail." });
    } catch {
      setStatus({ type: "err", msg: en ? `Could not send. Write to ${EMAIL}.` : `Não foi possível enviar. Escreva para ${EMAIL}.` });
    } finally {
      setSending(false);
    }
  }

  return (
    <section id="contato" aria-labelledby="t-call" className={cn(wrap, "py-14 md:py-24")}>
      <h2 id="t-call" data-call className="display text-[clamp(36px,6vw,88px)]">
        <span className="block"><Tx t={SECTIONS.call.l1} /></span>
        <span className="block text-highlight"><Tx t={SECTIONS.call.l2} /></span>
      </h2>
      <div className="mt-8 grid gap-8 md:mt-12 md:grid-cols-2 md:gap-12">
        <div data-reveal>
          <a href={`mailto:${EMAIL}`} className="break-all border-b-2 border-primary text-[clamp(18px,2.1vw,30px)] font-semibold tracking-tight">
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
            <a href={WHATSAPP} {...ext} className={cn(buttonVariants({variant:"outline"}),"h-11 gap-2 bg-transparent px-4")}><WhatsappLogo aria-hidden/> WhatsApp</a>
          </div>
        </div>
        <form data-reveal noValidate onSubmit={submit}>
          <FieldGroup>
          <Field>
            <FieldLabel htmlFor="f-name"><Tx t={{ pt: "Nome", en: "Name" }} /></FieldLabel>
            <Input id="f-name" name="name" aria-invalid={!!errors.name} aria-describedby={errors.name ? "f-name-error" : undefined} onInput={() => setErrors(e => ({...e,name:""}))} autoComplete="name" required className="h-12 text-base" />
            {errors.name && <p id="f-name-error" className="text-sm text-destructive">{errors.name}</p>}
          </Field>
          <Field>
            <FieldLabel htmlFor="f-email">E-mail</FieldLabel>
            <Input id="f-email" name="email" aria-invalid={!!errors.email} aria-describedby={errors.email ? "f-email-error" : undefined} onInput={() => setErrors(e => ({...e,email:""}))} type="email" spellCheck={false} autoComplete="email" required className="h-12 text-base" />
            {errors.email && <p id="f-email-error" className="text-sm text-destructive">{errors.email}</p>}
          </Field>
          <Field>
            <FieldLabel htmlFor="f-msg"><Tx t={{ pt: "Mensagem", en: "Message" }} /></FieldLabel>
            <Textarea id="f-msg" name="message" aria-invalid={!!errors.message} aria-describedby={errors.message ? "f-msg-error" : undefined} onInput={() => setErrors(e => ({...e,message:""}))} required className="min-h-36 text-base" />
            {errors.message && <p id="f-msg-error" className="text-sm text-destructive">{errors.message}</p>}
          </Field>
          <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
          <Button type="submit" disabled={sending} className="h-12 text-[15px]">
            <Tx t={sending ? {pt:"Enviando…",en:"Sending…"} : { pt: "Enviar mensagem", en: "Send message" }} />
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
        { label: { pt: "Todos os projetos", en: "All projects" }, href: "/projetos/" },
      ],
    },
    {
      h: { pt: "Formação", en: "Education" },
      items: [
        { label: { pt: "Desenvolvimento de Software Multiplataforma · Fatec Registro", en: "Multiplatform Software Development · Fatec Registro" } },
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
      <div className={cn(wrap, "pt-16 md:pt-14")}>
        <div className="flex flex-wrap items-start justify-between gap-8 border-b pb-12">
          <div>
            <Link href="/" className="display block text-[clamp(28px,4vw,56px)]">
              Haimon Cugler Vieira
            </Link>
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
        <div className="hidden gap-6 border-b py-8 md:grid md:grid-cols-5">
          {cols.map((c) => (
            <div key={c.h.pt}>
              <h3 className="eyebrow mb-4">
                <Tx t={c.h} />
              </h3>
              <ul className="grid gap-2.5 text-[15px] text-muted-foreground">
                {c.items.map((it) => (
                  <li key={it.label.pt}>
                    {"href" in it && it.href ? (
                      <a href={it.href.startsWith("#") ? "/"+it.href : it.href} {...("ext" in it && it.ext ? ext : {})} {...(it.href === CV ? { download: true } : {})} className="transition-colors hover:text-foreground">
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
        <div className="flex flex-wrap justify-between gap-3 py-7 pb-8 font-mono text-[13px] text-muted-foreground md:pb-7">
          <span>© {new Date().getFullYear()} Haimon Cugler Vieira</span>
          <Link href="/" className="hover:text-foreground">
            <Tx t={{ pt: "Voltar ao topo ↑", en: "Back to top ↑" }} />
          </Link>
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
