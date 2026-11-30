"use client";

import { useEffect } from "react";

/**
 * Entrada suave dos blocos marcados com `data-reveal` durante a rolagem.
 * Só esconde o que ainda está abaixo da tela: sem JavaScript, ou com
 * movimento reduzido, todo o conteúdo fica visível normalmente.
 */
export default function Reveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const elements = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          (entry.target as HTMLElement).dataset.reveal = "visible";
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );

    for (const element of elements) {
      if (element.getBoundingClientRect().top < window.innerHeight) continue;
      element.dataset.reveal = "pending";
      observer.observe(element);
    }

    return () => {
      observer.disconnect();
      for (const element of elements) element.dataset.reveal = "";
    };
  }, []);

  return null;
}
