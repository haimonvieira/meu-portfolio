"use client";
import { useEffect } from "react";
export function Motion() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.documentElement.classList.add("native-motion");
    return () => document.documentElement.classList.remove("native-motion");
  }, []);
  return null;
}
