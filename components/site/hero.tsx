"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowDown, Waves } from "@phosphor-icons/react";
import { buttonVariants } from "@/components/ui/button";
import { Tx, useLang } from "@/components/providers";
import { CV, HERO, type T } from "@/lib/content";
import { cn } from "@/lib/utils";

const FRAG = `precision highp float;uniform vec2 r;uniform float t;uniform float L;uniform vec4 d[8];
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p*=2.03;a*=.5;}return v;}
void main(){vec2 uv=gl_FragCoord.xy/r;float k=r.x/r.y;vec2 p=uv*vec2(k,1.);float w=0.;
for(int i=0;i<8;i++){float age=t-d[i].z;if(age<0.||age>5.)continue;float dist=length(p-d[i].xy*vec2(k,1.));
w+=sin(dist*40.-age*8.)*exp(-dist*2.5)*exp(-age*.9)*d[i].w*(1.-smoothstep(age*.42-.12,age*.42+.06,dist));}
vec2 q=p*2.6+vec2(t*.035,-t*.02);float s=fbm(q+fbm(q*1.6+t*.06)+w*.8);
float c=pow(abs(sin(s*11.+t*.35)),9.);
vec3 deep=mix(vec3(.03,.07,.07),vec3(.80,.90,.90),L),mid=mix(vec3(.06,.22,.23),vec3(.62,.84,.84),L),lite=mix(vec3(.55,1.,.9),vec3(1.),L);
vec3 col=mix(deep,mid,smoothstep(.05,1.1,uv.y)+s*.18);
col+=lite*(c*.22+max(w,0.)*.45)*(.35+uv.y*.65);
col*=1.-.4*(1.-L*.75)*length(uv-vec2(.5,.65));gl_FragColor=vec4(col,1.);}`;

/** Superfície de água que reage ao mouse. Sem WebGL ou com "reduzir movimento", fica o degradê do CSS. */
function Water({ onUnavailable }: { onUnavailable: () => void }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const gl = cv.getContext("webgl", { antialias: false, alpha: false });
    if (!gl) { onUnavailable(); return; }
    const sh = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const pr = gl.createProgram()!;
    const vertex = sh(gl.VERTEX_SHADER, "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}");
    const fragment = sh(gl.FRAGMENT_SHADER, FRAG);
    gl.attachShader(pr, vertex);
    gl.attachShader(pr, fragment);
    gl.linkProgram(pr);
    gl.deleteShader(vertex);
    gl.deleteShader(fragment);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { gl.deleteProgram(pr); onUnavailable(); return; }
    gl.useProgram(pr);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const uR = gl.getUniformLocation(pr, "r"), uT = gl.getUniformLocation(pr, "t"), uD = gl.getUniformLocation(pr, "d"), uL = gl.getUniformLocation(pr, "L");

    const drops = new Float32Array(32).fill(-99);
    let di = 0, last = 0, visible = true, raf = 0, lastDraw = -Infinity, transitioning = false;
    const t0 = performance.now();
    const now = () => (performance.now() - t0) / 1000;
    const drop = (cx: number, cy: number, amp: number) => {
      const b = cv.getBoundingClientRect();
      drops.set([(cx - b.left) / b.width, 1 - (cy - b.top) / b.height, now(), amp], (di++ % 8) * 4);
    };
    const host = cv.parentElement!;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "touch" && performance.now() - last > 140) {
        last = performance.now();
        drop(e.clientX, e.clientY, 0.35);
      }
    };
    const down = (e: PointerEvent) => { if (!(e.target as Element).closest("button,a")) drop(e.clientX, e.clientY, 1.1); };
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerdown", down);
    const size = () => {
      // Cap internal resolution; the fluid texture does not need native device pixels.
      const dpr = Math.min(devicePixelRatio, 1, Math.sqrt(420000 / Math.max(1, cv.clientWidth * cv.clientHeight)));
      cv.width = Math.max(1, Math.round(cv.clientWidth * dpr));
      cv.height = Math.max(1, Math.round(cv.clientHeight * dpr));
      gl.viewport(0, 0, cv.width, cv.height);
    };
    size();
    addEventListener("resize", size);
    const draw = () => {
      gl.uniform2f(uR, cv.width, cv.height);
      gl.uniform1f(uT, now());
      gl.uniform1f(uL, document.documentElement.classList.contains("dark") ? 0 : 1);
      gl.uniform4fv(uD, drops);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (cv.dataset.ready !== "true") cv.dataset.ready = "true";
    };
    const frame = (time: number) => {
      raf = 0;
      if (!visible || document.hidden || transitioning) return;
      if (time - lastDraw >= 1000 / 30) { draw(); lastDraw = time; }
      raf = requestAnimationFrame(frame);
    };
    const resume = () => { if (visible && !document.hidden && !transitioning && !raf) raf = requestAnimationFrame(frame); };
    const pause = () => { if (raf) cancelAnimationFrame(raf); raf = 0; };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) resume(); else pause();
    });
    io.observe(cv);
    const onVis = () => { if (document.hidden) pause(); else resume(); };
    const onStart = () => { transitioning = true; pause(); };
    const onApplied = () => { if (visible && !document.hidden) draw(); };
    const onEnd = () => { transitioning = false; resume(); };
    const onLost = (e: Event) => { e.preventDefault(); pause(); onUnavailable(); };
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("portfolio:theme-start", onStart);
    window.addEventListener("portfolio:theme-applied", onApplied);
    window.addEventListener("portfolio:theme-end", onEnd);
    cv.addEventListener("webglcontextlost", onLost);
    const first = setTimeout(() => {
      const b = cv.getBoundingClientRect();
      drop(b.left + b.width * 0.62, b.top + b.height * 0.4, 1);
    }, 400);
    raf = requestAnimationFrame(frame);
    return () => {
      pause();
      clearTimeout(first);
      io.disconnect();
      removeEventListener("resize", size);
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("portfolio:theme-start", onStart);
      window.removeEventListener("portfolio:theme-applied", onApplied);
      window.removeEventListener("portfolio:theme-end", onEnd);
      cv.removeEventListener("webglcontextlost", onLost);
      delete cv.dataset.ready;
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerdown", down);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(pr);
    };
  }, [onUnavailable]);

  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 size-full opacity-0 data-[ready=true]:opacity-100" />;
}

/** Quebra um texto em letras dentro de máscaras, para a animação de entrada do GSAP. */
export function Chars({ t, className }: { t: T; className?: string }) {
  const text = useLang().tr(t);
  return (
    <span className={cn("line-mask", className)} aria-label={text} role="text">
      {text.split(" ").map((word, w, words) => (
        // Cada palavra fica inteira: a linha só quebra entre palavras, nunca no meio.
        <span key={`${text}-${w}`} aria-hidden className="inline-block whitespace-nowrap">
          {Array.from(word).map((c, i) => (
            <span key={i} data-char className="inline-block">
              {c}
            </span>
          ))}
          {w < words.length - 1 && <span className="inline-block w-[0.25em]"> </span>}
        </span>
      ))}
    </span>
  );
}

export function Hero() {
  const [water, setWater] = useState(true);
  const [ready, setReady] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  const markUnavailable = useCallback(() => setUnavailable(true), []);
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- synchronize the stored browser preference
    setReduced(media.matches);
    try { setWater(localStorage.getItem("water-effect") !== "off"); } catch {}
    const onMotion = () => setReduced(media.matches);
    const onStorage = (e: StorageEvent) => { if (e.key === "water-effect") setWater(e.newValue !== "off"); };
    media.addEventListener("change", onMotion);
    window.addEventListener("storage", onStorage);
    // Start decorative GPU work after initial content paint.
    const timer = window.setTimeout(() => setReady(true), 450);
    return () => { clearTimeout(timer); media.removeEventListener("change", onMotion); window.removeEventListener("storage", onStorage); };
  }, []);
  const enabled = water && !reduced && !unavailable;
  const toggleWater = () => {
    const next = !water;
    setWater(next);
    try { localStorage.setItem("water-effect", next ? "on" : "off"); } catch {}
  };
  return (
    <section
      aria-labelledby="t-hero"
      className="relative grid md:min-h-[min(650px,calc(100svh-110px))] content-center overflow-hidden"
      style={{ background: "radial-gradient(120% 80% at 70% 0%, var(--hero-a), transparent 60%), linear-gradient(180deg, var(--hero-b), var(--background) 92%)" }}
    >
      {ready && enabled && <Water onUnavailable={markUnavailable} />}
      {ready && enabled && <div aria-hidden className="pointer-events-none absolute inset-0" style={{background:"linear-gradient(180deg, color-mix(in oklch, var(--background) 36%, transparent), color-mix(in oklch, var(--background) 58%, transparent) 70%, var(--background))"}}/>}
      <div className="pointer-events-none relative mx-auto w-full max-w-[1440px] px-5 py-12 md:px-10 md:py-16 [&_a]:pointer-events-auto">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 md:mb-4">
          <p className="text-base font-semibold tracking-tight md:text-xl">Haimon Cugler Vieira</p>
          <div className="pointer-events-auto flex flex-col items-start gap-1 md:items-end">
            <button type="button" role="switch" aria-checked={enabled} aria-describedby="water-hint" disabled={reduced || unavailable}
              onClick={toggleWater} className="flex min-h-11 items-center gap-2.5 rounded-full border border-border bg-background/95 px-3.5 py-2 text-sm font-medium text-foreground shadow-sm backdrop-blur-sm hover:bg-card disabled:cursor-default">
              <Waves aria-hidden className="size-5 text-highlight"/>
              <Tx t={{pt:"Água interativa",en:"Interactive water"}}/>
              <span aria-hidden className={cn("relative h-5 w-9 shrink-0 rounded-full border border-border transition-colors",enabled ? "bg-primary" : "bg-muted")}>
                <span className={cn("absolute left-0.5 top-0.5 size-3.5 rounded-full transition-transform",enabled ? "translate-x-4 bg-primary-foreground" : "translate-x-0 bg-muted-foreground")}/>
              </span>
              <span aria-hidden className="text-xs text-muted-foreground"><Tx t={enabled ? {pt:"Ativa",en:"On"} : {pt:"Pausada",en:"Off"}}/></span>
            </button>
            <p id="water-hint" className="text-xs font-medium text-foreground">
              <Tx t={reduced ? {pt:"Pausada pela preferência de movimento",en:"Paused by motion preference"} : unavailable ? {pt:"Efeito indisponível neste dispositivo",en:"Effect unavailable on this device"} : enabled ? {pt:"Interaja com a água ou pause o efeito",en:"Interact with the water or pause the effect"} : {pt:"Ative para interagir com a água",en:"Enable to interact with the water"}}/>
            </p>
          </div>
        </div>
        <p data-hero-fade className="mb-6 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[13px] text-muted-foreground">
          <span className="inline-flex items-center gap-2">
            <span className="size-2 rounded-full bg-primary shadow-[0_0_0_4px_color-mix(in_oklch,var(--primary)_25%,transparent)]" />
            <Tx t={HERO.where} />
          </span>
          <Tx t={HERO.study} />
        </p>
        <h1 id="t-hero" className="display text-[clamp(32px,11vw,144px)]">
          <span className="block"><Tx t={HERO.line1} /></span>{" "}
          <span className="block text-highlight"><Tx t={HERO.line2} /></span>
        </h1>
        <div data-hero-fade className="mt-8 grid items-end gap-7 border-t border-foreground/20 pt-6 md:grid-cols-[minmax(0,1fr)_auto]">
          <p className="max-w-[54ch] text-[17px] leading-relaxed text-muted-foreground md:text-[19px]">
            <Tx t={HERO.lead} />{" "}
            <strong className="font-semibold text-foreground">
              <Tx t={HERO.leadStrong} />
            </strong>
          </p>
          <div className="flex flex-wrap gap-2.5">
            <a href="#projetos" className={cn(buttonVariants(), "h-12 gap-2 px-5 text-[15px]")}>
              <Tx t={{ pt: "Ver projetos", en: "See work" }} />
              <ArrowDown data-icon="inline-end" />
            </a>
            <a href={CV} download className={cn(buttonVariants({ variant: "outline" }), "h-12 bg-background/70 px-5 text-[15px] backdrop-blur")}>
              <Tx t={{ pt: "Baixar currículo", en: "Download résumé" }} />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
