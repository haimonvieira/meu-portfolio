"use client";

import dynamic from "next/dynamic";

// GSAP e Lenis só carregam depois da primeira pintura: o texto aparece antes.
export const MotionLazy = dynamic(() => import("./motion").then((m) => m.Motion), { ssr: false });
