"use client";
import Link from "next/link";
import { flushSync } from "react-dom";

import { useEffect, useRef, useState } from "react";
import { DownloadSimple, List, Moon, Sun, X } from "@phosphor-icons/react";
import { buttonVariants } from "@/components/ui/button";
import { Tx, useLang } from "@/components/providers";
import { CV, NAV } from "@/lib/content";
import { cn } from "@/lib/utils";

const iconBtn = cn(buttonVariants({ variant: "outline", size: "icon-lg" }), "size-11 bg-transparent");

function ThemeToggle() {
  const { lang } = useLang();
  const btn = useRef<HTMLButtonElement>(null);
  const [dark, setDark] = useState(true);
  const active = useRef<ViewTransition | null>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- sincroniza com o tema aplicado antes da hidratação
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  useEffect(() => () => active.current?.skipTransition(), []);

  const toggle = () => {
    const root = document.documentElement;
    if (active.current) {
      // Uma segunda interação não deve empilhar snapshots.
      active.current.skipTransition();
      return;
    }
    const next = !root.classList.contains("dark");
    let applied = false;
    const apply = () => {
      if (applied) return;
      applied = true;
      root.classList.toggle("dark", next);
      flushSync(() => setDark(next));
      try { localStorage.setItem("theme", next ? "dark" : "light"); } catch {}
    };
    if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches || !btn.current || document.hidden) {
      apply();
      return;
    }

    const b = btn.current.getBoundingClientRect();
    const x = b.left + b.width / 2;
    const y = b.top + b.height / 2;
    const fall = 34;
    const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y + fall, innerHeight - y)) + 20;
    root.style.setProperty("--vt-x", x + "px");
    root.style.setProperty("--vt-y", y + "px");
    root.style.setProperty("--vt-fall", y + fall + "px");
    root.style.setProperty("--vt-radius", r + "px");
    root.dataset.vt = next ? "return" : "drop";

    // Interrompe apenas a rolagem programática em curso, sem bloquear o usuário.
    window.dispatchEvent(new Event("portfolio:theme-start"));
    let vt: ViewTransition;
    try { vt = document.startViewTransition(apply); }
    catch {
      apply();
      delete root.dataset.vt;
      for (const k of ["x", "y", "fall", "radius"]) root.style.removeProperty("--vt-" + k);
      return;
    }
    active.current = vt;
    const skip = () => vt.skipTransition();
    const onKey = (e: KeyboardEvent) => {
      if (["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(e.key)) skip();
    };
    const onVisibility = () => { if (document.hidden) skip(); };
    window.addEventListener("wheel", skip, { passive: true, capture: true });
    window.addEventListener("touchmove", skip, { passive: true, capture: true });
    window.addEventListener("resize", skip);
    window.addEventListener("keydown", onKey);
    document.addEventListener("visibilitychange", onVisibility);
    const timer = window.setTimeout(() => { skip(); apply(); }, 1400);
    // ready pode rejeitar se a transição for cancelada ou não suportada.
    void vt.ready.catch(() => {});
    void vt.updateCallbackDone.catch(() => { apply(); });
    const cleanup = () => {
      clearTimeout(timer);
      window.removeEventListener("wheel", skip, true);
      window.removeEventListener("touchmove", skip, true);
      window.removeEventListener("resize", skip);
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("visibilitychange", onVisibility);
      if (active.current === vt) {
        active.current = null;
        delete root.dataset.vt;
        for (const k of ["x", "y", "fall", "radius"]) root.style.removeProperty("--vt-" + k);
      }
    };
    void vt.finished.then(cleanup, cleanup);
  };

  const label = dark ? (lang === "en" ? "Switch to light mode" : "Ativar modo claro") : lang === "en" ? "Switch to dark mode" : "Ativar modo escuro";
  return (
    <button ref={btn} type="button" onClick={toggle} aria-label={label} title={label} className={iconBtn}>
      {dark ? <Sun className="size-[18px]" /> : <Moon className="size-[18px]" />}
    </button>
  );
}

export function Header() {
  const { lang, setLang } = useLang();
  const [open, setOpen] = useState(false);
  const menuBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuBtn.current?.focus();
      }
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  const en = lang === "en";
  const navLinks = [...NAV, { href: "#contato", label: { pt: "Contato", en: "Contact" } }];

  return (
    <>
      <span id="topo" className="absolute top-0" aria-hidden />
      <a href="#conteudo" className="fixed left-3 -top-16 z-[100] rounded-md bg-primary px-4 py-2.5 font-medium text-primary-foreground focus:top-3">
        <Tx t={{ pt: "Pular para o conteúdo", en: "Skip to content" }} />
      </a>
      <div className="bg-primary px-5 py-2 text-center text-sm font-medium text-primary-foreground">
        <Tx t={{ pt: "Aberto a estágio ou vaga júnior —", en: "Open to internships and junior roles —" }} />{" "}
        <Link href="/#contato" className="inline-block py-1 underline underline-offset-4">
          <Tx t={{ pt: "vamos conversar", en: "let's talk" }} />
        </Link>
      </div>
      <header
        className={cn(
          "sticky top-0 z-50 border-b bg-background/80 backdrop-blur-xl transition-transform duration-500 ease-out-expo",
        )}
      >
        <div className="mx-auto flex h-[72px] max-w-[1440px] items-center gap-3 px-5 md:gap-6 md:px-10">
          <Link href="/" className="flex items-center gap-2.5 text-[17px] font-semibold tracking-tight">
            <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-[#e5f5f0] ring-1 ring-border">
              {/* eslint-disable-next-line @next/next/no-img-element -- small static brand mark */}
              <img src="/assets/brand-hv.png" alt="" width={40} height={40} className="size-10 object-contain" />
            </span>
            Haimon
          </Link>
          <nav aria-label={en ? "Main" : "Principal"} className="ml-4 hidden gap-1 lg:flex">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href.startsWith("#") ? "/"+n.href : n.href} className="rounded-md px-3 py-2.5 text-[15px] text-muted-foreground transition-colors hover:text-foreground">
                <Tx t={n.label} />
              </Link>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setLang(en ? "pt" : "en")}
              aria-label={en ? "PT: Mudar para português" : "EN: Switch to English"}
              className={cn(iconBtn, "font-mono text-xs")}
            >
              {en ? "PT" : "EN"}
            </button>
            <a href={CV} download className={cn(buttonVariants({ variant: "outline" }), "hidden h-11 gap-2 bg-transparent px-4 text-[15px] sm:inline-flex")}>
              <DownloadSimple data-icon="inline-start" />
              <Tx t={{ pt: "Currículo", en: "Résumé" }} />
            </a>
            <Link href="/#contato" className={cn(buttonVariants(), "hidden h-11 px-4 text-[15px] sm:inline-flex")}>
              <Tx t={{ pt: "Contato", en: "Contact" }} />
            </Link>
            <button
              ref={menuBtn}
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="menu-mobile"
              aria-label={open ? (en ? "Close menu" : "Fechar menu") : en ? "Open menu" : "Abrir menu"}
              className={cn(iconBtn, "lg:hidden")}
            >
              <span className="relative grid size-5 place-items-center">
                <List aria-hidden className={cn("absolute size-5 transition duration-300 ease-out-expo", open && "rotate-90 scale-50 opacity-0")} />
                <X aria-hidden className={cn("absolute size-5 transition duration-300 ease-out-expo", !open && "-rotate-90 scale-50 opacity-0")} />
              </span>
            </button>
          </div>
        </div>
        {/* Abre deslizando (grid-rows 0fr → 1fr); links entram em sequência. Fechado, fica inerte para teclado e leitor de tela. */}
        <nav
          id="menu-mobile"
          aria-label={en ? "Main" : "Principal"}
          inert={!open}
          data-open={open || undefined}
          className="group absolute inset-x-0 top-full grid grid-rows-[0fr] bg-background shadow-lg transition-[grid-template-rows] duration-500 ease-out-expo data-[open]:grid-rows-[1fr] lg:hidden"
        >
          <div className="min-h-0 overflow-hidden">
            <div className="border-t px-5 pb-4">
              {navLinks.map((n, i) => (
                <Link
                  key={n.href}
                  href={n.href.startsWith("#") ? "/"+n.href : n.href}
                  onClick={() => setOpen(false)}
                  style={{ transitionDelay: open ? `${80 + i * 45}ms` : "0ms" }}
                  className="block -translate-y-2 border-b py-4 text-lg opacity-0 transition-[opacity,translate] duration-500 ease-out-expo group-data-[open]:translate-y-0 group-data-[open]:opacity-100"
                >
                  <Tx t={n.label} />
                </Link>
              ))}
            </div>
          </div>
        </nav>
      </header>
    </>
  );
}
