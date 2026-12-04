"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

export function Motion() {
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    let dispose: (() => void) | undefined;
    const setup = () => {
      dispose?.();
      dispose = undefined;
      if (media.matches) return;
      // Touch remains native for responsiveness on phones; wheel uses Lenis.
      const lenis = new Lenis({ duration: 1.05, smoothWheel: true, syncTouch: false, autoRaf: true });
      lenis.on("scroll", ScrollTrigger.update);
      const stopCurrentScroll = () => lenis.scrollTo(window.scrollY, { immediate: true, force: true });
      window.addEventListener("portfolio:theme-start", stopCurrentScroll);

      const onClick = (e: MouseEvent) => {
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        const a = (e.target as Element | null)?.closest<HTMLAnchorElement>("a[href]");
        if (!a || a.target || a.hasAttribute("download")) return;
        const url = new URL(a.href, location.href);
        if (url.origin !== location.origin || url.pathname !== location.pathname || url.search !== location.search || !url.hash || url.hash === "#conteudo") return;
        const target = document.getElementById(url.hash.slice(1));
        if (!target) return;
        e.preventDefault();
        if (location.hash !== url.hash) history.pushState(null, "", url.hash);
        lenis.scrollTo(target, { offset: 0, lock: false, onComplete: () => {
          if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
          target.focus({ preventScroll: true });
        }});
      };
      // Capture before Next Link, but let its onClick run (e.g. close menu).
      document.addEventListener("click", onClick, true);
      const ctx = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>("[data-reveal], [data-step], [data-frame]").forEach(el => {
          if (el.getBoundingClientRect().top < innerHeight) return;
          // Never hide text or controls: subtle transform only, once on entry.
          gsap.fromTo(el, { y: 18 }, { y: 0, duration: 0.65, ease: "power3.out", clearProps: "transform",
            scrollTrigger: { trigger: el, start: "top 92%", once: true } });
        });
      });
      let alive = true;
      document.fonts?.ready.then(() => { if (alive) ScrollTrigger.refresh(); });
      let timer = 0;
      const ro = new ResizeObserver(() => {
        clearTimeout(timer);
        timer = window.setTimeout(() => { if (alive) { lenis.resize(); ScrollTrigger.refresh(); } }, 120);
      });
      ro.observe(document.body);
      dispose = () => {
        alive = false;
        clearTimeout(timer);
        ro.disconnect();
        document.removeEventListener("click", onClick, true);
        window.removeEventListener("portfolio:theme-start", stopCurrentScroll);
        ctx.revert();
        lenis.destroy();
      };
    };
    setup();
    media.addEventListener("change", setup);
    return () => { media.removeEventListener("change", setup); dispose?.(); };
  }, []);
  return null;
}
