"use client";

import { useEffect } from "react";

// Bloquea el zoom del admin en móvil. Reduce la accesibilidad (WCAG 1.4.4):
// es una decisión tomada a propósito. En escritorio no hace nada.
export default function NoZoom() {
  useEffect(() => {
    const movil = window.matchMedia("(max-width: 767px)");
    let ultimoToque = 0;

    const gesto = (e: Event) => {
      if (movil.matches) e.preventDefault();
    };
    const pellizco = (e: TouchEvent) => {
      if (movil.matches && e.touches.length > 1) e.preventDefault();
    };
    const dobleToque = (e: TouchEvent) => {
      const ahora = Date.now();
      // Los botones y campos quedan afuera para no perder toques rápidos.
      const control = (e.target as Element).closest(
        "a, button, input, select, textarea, label",
      );
      if (movil.matches && !control && ahora - ultimoToque < 300) {
        e.preventDefault();
      }
      ultimoToque = ahora;
    };

    const opciones = { passive: false } as const;
    const gestos = ["gesturestart", "gesturechange", "gestureend"];
    document.documentElement.classList.add("no-zoom");
    gestos.forEach((g) => document.addEventListener(g, gesto, opciones));
    document.addEventListener("touchstart", pellizco, opciones);
    document.addEventListener("touchmove", pellizco, opciones);
    document.addEventListener("touchend", dobleToque, opciones);

    return () => {
      document.documentElement.classList.remove("no-zoom");
      gestos.forEach((g) => document.removeEventListener(g, gesto));
      document.removeEventListener("touchstart", pellizco);
      document.removeEventListener("touchmove", pellizco);
      document.removeEventListener("touchend", dobleToque);
    };
  }, []);

  return null;
}
