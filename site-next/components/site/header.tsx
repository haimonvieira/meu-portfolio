"use client";

import { useEffect, useRef, useState } from "react";
import { DownloadSimple, List, Moon, Sun, X } from "@phosphor-icons/react";
import { buttonVariants } from "@/components/ui/button";
import { Tx, useLang } from "@/components/providers";
import { CV, NAV } from "@/lib/content";
import { cn } from "@/lib/utils";

const iconBtn = cn(buttonVariants({ variant: "outline", size: "icon-lg" }), "size-10 bg-transparent");

function ThemeToggle() {
  const { lang } = useLang();
  const btn = useRef<HTMLButtonElement>(null);
  const [dark, setDark] = useState(true);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- sincroniza com o tema aplicado antes da hidratação
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggle = () => {
    const root = document.documentElement;
    const next = !root.classList.contains("dark");
    const apply = () => {
      root.classList.toggle("dark", next);
      setDark(next);
      try {
        localStorage.setItem("theme", next ? "dark" : "light");
      } catch {}
    };
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || calm || !btn.current) return apply();

    // A gota: cai do botão e se espalha (claro) ou volta para o botão (escuro).
    const b = btn.current.getBoundingClientRect();
    const x = b.left + b.width / 2;
    const y = b.top + b.height / 2;
    const fall = 34;
    const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y + fall, innerHeight - y)) + 20;
    const drop = [`circle(0px at ${x}px ${y}px)`, `circle(12px at ${x}px ${y + fall}px)`, `circle(${r}px at ${x}px ${y + fall}px)`];
    const falling = !next;
    root.dataset.vt = falling ? "drop" : "return";
    const vt = document.startViewTransition(apply);
    vt.ready.then(() =>
      root.animate(
        { clipPath: falling ? drop : [...drop].reverse(), offset: falling ? [0, 0.22, 1] : [0, 0.78, 1] },
        {
          duration: 850,
          easing: falling ? "cubic-bezier(.65,0,.25,1)" : "cubic-bezier(.55,0,.35,1)",
          fill: "both",
          pseudoElement: falling ? "::view-transition-new(root)" : "::view-transition-old(root)",
        },
      ),
    );
    vt.finished.finally(() => delete root.dataset.vt);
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
  const [hidden, setHidden] = useState(false);
  const menuBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let last = scrollY;
    const onScroll = () => {
      const y = scrollY;
      setHidden(y > last && y > 400);
      last = y;
    };
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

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
        <a href="#contato" className="inline-block py-1 underline underline-offset-4">
          <Tx t={{ pt: "vamos conversar", en: "let's talk" }} />
        </a>
      </div>
      <header
        className={cn(
          "sticky top-0 z-50 border-b bg-background/80 backdrop-blur-xl transition-transform duration-500 ease-out-expo",
          hidden && !open && "-translate-y-full",
        )}
      >
        <div className="mx-auto flex h-[72px] max-w-[1440px] items-center gap-6 px-5 md:px-10">
          <a href="#topo" className="flex items-center gap-2.5 text-[17px] font-semibold tracking-tight" aria-label="Haimon, início">
            <span className="grid size-8 place-items-center rounded-md bg-primary font-mono text-xs font-semibold text-primary-foreground">HV</span>
            Haimon
          </a>
          <nav aria-label={en ? "Main" : "Principal"} className="ml-4 hidden gap-1 lg:flex">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} className="rounded-md px-3 py-2.5 text-[15px] text-muted-foreground transition-colors hover:text-foreground">
                <Tx t={n.label} />
              </a>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setLang(en ? "pt" : "en")}
              aria-label={en ? "Mudar para português" : "Switch to English"}
              className={cn(iconBtn, "font-mono text-xs")}
            >
              {en ? "PT" : "EN"}
            </button>
            <a href={CV} download className={cn(buttonVariants({ variant: "outline" }), "hidden h-10 gap-2 bg-transparent px-4 text-[15px] sm:inline-flex")}>
              <DownloadSimple data-icon="inline-start" />
              <Tx t={{ pt: "Currículo", en: "Résumé" }} />
            </a>
            <a href="#contato" className={cn(buttonVariants(), "hidden h-10 px-4 text-[15px] sm:inline-flex")}>
              <Tx t={{ pt: "Contato", en: "Contact" }} />
            </a>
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
                <a
                  key={n.href}
                  href={n.href}
                  onClick={() => setOpen(false)}
                  style={{ transitionDelay: open ? `${80 + i * 45}ms` : "0ms" }}
                  className="block -translate-y-2 border-b py-4 text-lg opacity-0 transition-[opacity,translate] duration-500 ease-out-expo group-data-[open]:translate-y-0 group-data-[open]:opacity-100"
                >
                  <Tx t={n.label} />
                </a>
              ))}
            </div>
          </div>
        </nav>
      </header>
    </>
  );
}
