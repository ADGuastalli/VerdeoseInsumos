"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Monta los IntersectionObservers de "reveal on scroll" y de contadores animados.
// Se re-escanea el DOM en cada cambio de ruta (usePathname como dependencia) porque
// el layout no se remonta entre páginas — solo cambia el contenido de la página.
export default function ScrollEffects() {
  const pathname = usePathname();

  useEffect(() => {
    // A diferencia de un reveal "de una sola vez", acá NO se hace unobserve: la clase
    // "in-view" se agrega y se saca según el elemento entra o sale del viewport, así las
    // cards y los textos se animan cada vez que aparecen scrolleando (subir y bajar).
    const revealIo = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle("in-view", entry.isIntersecting);
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" },
    );
    document
      .querySelectorAll(".reveal, .reveal-scale, .reveal-pop, .reveal-text")
      .forEach((el) => revealIo.observe(el));

    const counterIo = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          const target = Number(el.dataset.target);
          let cur = 0;
          const step = Math.max(1, Math.round(target / 30));
          const t = setInterval(() => {
            cur += step;
            if (cur >= target) {
              cur = target;
              clearInterval(t);
            }
            el.textContent = String(cur);
          }, 40);
          counterIo.unobserve(el);
        });
      },
      { threshold: 0.5 },
    );
    document
      .querySelectorAll(".counter")
      .forEach((el) => counterIo.observe(el));

    return () => {
      revealIo.disconnect();
      counterIo.disconnect();
    };
  }, [pathname]);

  return null;
}
