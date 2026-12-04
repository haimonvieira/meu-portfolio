"use client";
import Link from "next/link";
import { flushSync } from "react-dom";

import { useCallback, useEffect, useRef, useState } from "react";
import { CaretDown, Check, Desktop, DownloadSimple, List, Moon, Sun, X } from "@phosphor-icons/react";
import { buttonVariants } from "@/components/ui/button";
import { Tx, useLang } from "@/components/providers";
import { CV, NAV } from "@/lib/content";
import { cn } from "@/lib/utils";

const iconBtn = cn(buttonVariants({ variant: "outline", size: "icon-lg" }), "size-11 bg-transparent");

type ThemeMode = "system" | "light" | "dark";
const resolveTheme = (mode: ThemeMode) => mode === "dark" || (mode === "system" && matchMedia("(prefers-color-scheme: dark)").matches);

function ThemeToggle() {
  const { lang } = useLang();
  const btn = useRef<HTMLButtonElement>(null);
  const [dark, setDark] = useState(true);
  const [mode, setMode] = useState<ThemeMode>("system");
  const modeRef = useRef<ThemeMode>("system");
  const [open, setOpen] = useState(false);
  const group = useRef<HTMLDivElement>(null);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const active = useRef<ViewTransition | null>(null);
  const version = useRef(0);

  const changeTheme = useCallback((next: boolean) => {
    const root = document.documentElement;
    const request = ++version.current;
    let applied = false;
    const apply = () => {
      if (applied || request !== version.current) return;
      applied = true;
      root.classList.toggle("dark", next);
      flushSync(() => setDark(next));
      window.dispatchEvent(new Event("portfolio:theme-applied"));
    };
    if (active.current) {
      active.current.skipTransition();
      apply();
      return;
    }
    if (root.classList.contains("dark") === next) { setDark(next); return; }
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
      window.dispatchEvent(new Event("portfolio:theme-end"));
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
        window.dispatchEvent(new Event("portfolio:theme-end"));
      }
    };
    void vt.finished.then(cleanup, cleanup);
  }, []);

  const choose = useCallback((next: ThemeMode, persist = true) => {
    modeRef.current = next;
    document.documentElement.dataset.themeMode = next;
    setMode(next);
    if (persist) { try { localStorage.setItem("theme", next); } catch {} }
    changeTheme(resolveTheme(next));
  }, [changeTheme]);

  useEffect(() => {
    const root = document.documentElement;
    const initial = root.dataset.themeMode;
    const preference: ThemeMode = initial === "dark" || initial === "light" ? initial : "system";
    modeRef.current = preference;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- synchronize the pre-paint preference
    setMode(preference);
    setDark(root.classList.contains("dark"));
    const media = matchMedia("(prefers-color-scheme: dark)");
    const onSystem = () => { if (modeRef.current === "system") changeTheme(media.matches); };
    const onStorage = (e: StorageEvent) => {
      if (e.key !== "theme" && e.key !== null) return;
      choose(e.newValue === "light" || e.newValue === "dark" ? e.newValue : "system", false);
    };
    media.addEventListener("change", onSystem);
    window.addEventListener("storage", onStorage);
    return () => { media.removeEventListener("change", onSystem); window.removeEventListener("storage", onStorage); active.current?.skipTransition(); };
  }, [changeTheme, choose]);

  useEffect(() => {
    if (!open) return;
    const close = (e: PointerEvent) => { if (!group.current?.contains(e.target as Node)) setOpen(false); };
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); menuBtn.current?.focus(); } };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", key);
    return () => { document.removeEventListener("pointerdown", close); document.removeEventListener("keydown", key); };
  }, [open]);

  const en = lang === "en";
  const label = dark ? (en ? "Switch to light mode" : "Ativar modo claro") : en ? "Switch to dark mode" : "Ativar modo escuro";
  const options = [
    { id: "system" as const, icon: Desktop, name: en ? "Device" : "Dispositivo", desc: en ? "Follow system appearance" : "Seguir o tema do sistema" },
    { id: "light" as const, icon: Sun, name: en ? "Light" : "Claro", desc: en ? "Always light" : "Sempre claro" },
    { id: "dark" as const, icon: Moon, name: en ? "Dark" : "Escuro", desc: en ? "Always dark" : "Sempre escuro" },
  ];
  const current = options.find(o => o.id === mode)!;
  return (
    <div ref={group} className="relative flex shrink-0 items-center rounded-lg border border-border" onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}>
      <button ref={btn} type="button" onClick={() => choose(document.documentElement.classList.contains("dark") ? "light" : "dark")} aria-label={label} title={label}
        className="relative grid size-11 place-items-center rounded-l-lg transition-colors hover:bg-accent">
        {dark ? <Sun aria-hidden className="size-[18px]" /> : <Moon aria-hidden className="size-[18px]" />}
        {mode === "system" && <span aria-hidden className="absolute right-1.5 top-1.5 size-1.5 rounded-full bg-highlight" />}
      </button>
      <button ref={menuBtn} type="button" onClick={() => setOpen(v => !v)} aria-expanded={open} aria-controls="theme-options"
        aria-label={en ? "Theme options" : "Opções de tema"} title={current.name}
        className="grid h-11 w-11 place-items-center rounded-r-lg border-l transition-colors hover:bg-accent">
        <CaretDown aria-hidden className={cn("size-4 transition-transform", open && "rotate-180")} />
      </button>
      {open && <div id="theme-options" role="group" aria-label={en ? "Appearance" : "Aparência"} className="absolute right-[-100px] top-[calc(100%+8px)] z-[60] w-60 rounded-xl border bg-popover p-2 shadow-lg sm:right-0">
        <p className="px-3 pb-2 pt-1 text-xs font-medium text-muted-foreground">{en ? "Appearance" : "Aparência"}</p>
        {options.map(o => <button key={o.id} type="button" aria-pressed={mode === o.id}
          onClick={() => { setOpen(false); menuBtn.current?.focus({preventScroll:true}); choose(o.id); }}
          className={cn("flex min-h-12 w-full items-center gap-3 rounded-md px-3 py-2 text-left hover:bg-accent", mode === o.id && "bg-accent")}>
          <o.icon aria-hidden className="size-5 shrink-0" />
          <span className="min-w-0 flex-1"><span className="block text-sm font-medium">{o.name}</span><span className="block text-xs text-muted-foreground">{o.desc}</span></span>
          {mode === o.id && <Check aria-hidden className="size-4 text-highlight" />}
        </button>)}
      </div>}
    </div>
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
            <span className="sr-only min-[360px]:not-sr-only">Haimon</span>
          </Link>
          <nav aria-label={en ? "Main" : "Principal"} className="ml-4 hidden gap-1 lg:flex">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href.startsWith("#") ? "/"+n.href : n.href} className="rounded-md px-3 py-2.5 text-[15px] text-muted-foreground transition-colors hover:text-foreground">
                <Tx t={n.label} />
              </Link>
            ))}
          </nav>
          <div className="ml-auto flex shrink-0 items-center gap-1.5 sm:gap-2">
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
