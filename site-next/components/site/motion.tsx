"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Rolagem suave (Lenis) e animações de entrada (GSAP).
 * Tudo usa gsap.from: se o JavaScript falhar, o conteúdo continua visível.
 * Com "reduzir movimento" ligado, nada anima.
 */
export function Motion() {
  useGSAP(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({ duration: 1.2, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Links internos: rola com Lenis e leva o foco do teclado até a seção.
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
      const id = a?.getAttribute("href");
      const target = id && id.length > 1 ? document.querySelector<HTMLElement>(id) : null;
      if (!target) return;
      e.preventDefault();
      if (id === "#topo") {
        lenis.scrollTo(0);
        return;
      }
      lenis.scrollTo(target, {
        offset: -80,
        onComplete: () => {
          if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
          target.focus({ preventScroll: true });
        },
      });
    };
    document.addEventListener("click", onClick);

    const ease = "expo.out";
    gsap.from("#t-hero [data-char]", { yPercent: 115, duration: 1.1, ease, stagger: 0.025, delay: 0.1 });
    gsap.from("[data-hero-fade]", { y: 30, opacity: 0, duration: 1, ease, stagger: 0.12, delay: 0.45 });

    gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) =>
      gsap.from(el, { y: 50, opacity: 0, duration: 1.1, ease, scrollTrigger: { trigger: el, start: "top 88%" } }),
    );

    gsap.utils.toArray<HTMLElement>("[data-frame]").forEach((el) => {
      gsap.fromTo(el, { clipPath: "inset(10% 6% 10% 6% round 12px)" }, { clipPath: "inset(0% 0% 0% 0% round 12px)", ease: "none", scrollTrigger: { trigger: el, start: "top 95%", end: "top 45%", scrub: true } });
      const img = el.querySelector("img");
      if (img) gsap.fromTo(img, { yPercent: -8 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
    });

    gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
      const o = { v: 0 };
      const to = Number(el.dataset.count);
      gsap.to(o, { v: to, duration: 1.6, ease: "power3.out", onUpdate: () => (el.textContent = String(Math.round(o.v))), scrollTrigger: { trigger: el, start: "top 85%" } });
    });

    gsap.from("[data-step]", { opacity: 0, x: -30, stagger: 0.12, duration: 0.9, ease, scrollTrigger: { trigger: "#trajetoria ol", start: "top 80%" } });
    gsap.from("[data-call] [data-char]", { yPercent: 115, duration: 1, ease, stagger: 0.02, scrollTrigger: { trigger: "[data-call]", start: "top 75%" } });

    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    // Filtro, troca de idioma e imagens mudam a altura da página:
    // recalcula onde cada animação dispara, senão ela fica presa escondida.
    let resizeTimer = 0;
    let lastHeight = document.body.scrollHeight;
    const ro = new ResizeObserver(() => {
      const h = document.body.scrollHeight;
      if (h === lastHeight) return;
      lastHeight = h;
      clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        lenis.resize();
        ScrollTrigger.refresh();
      }, 120);
    });
    ro.observe(document.body);

    return () => {
      document.removeEventListener("click", onClick);
      ro.disconnect();
      clearTimeout(resizeTimer);
      gsap.ticker.remove(tick);
      lenis.destroy();
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  });

  return null;
}
