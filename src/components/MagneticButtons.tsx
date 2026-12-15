"use client";

import { useEffect } from "react";
import gsap from "gsap";

const MAGNETIC_SELECTOR =
  ".btn, .nav__bag-btn, .nav__menu-btn, .wishlist-move-btn";

export default function MagneticButtons() {
  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!finePointer || reducedMotion) return;

    let activeEl: HTMLElement | null = null;

    const getConfig = (el: HTMLElement) => {
      if (el.classList.contains("btn--full")) {
        return { strength: 0.18, maxX: 7, maxY: 6 };
      }
      if (
        el.classList.contains("nav__bag-btn") ||
        el.classList.contains("nav__menu-btn")
      ) {
        return { strength: 0.35, maxX: 6, maxY: 6 };
      }
      return { strength: 0.32, maxX: 12, maxY: 10 };
    };

    const resetElement = (el: HTMLElement) => {
      gsap.to(el, {
        x: 0,
        y: 0,
        duration: 0.55,
        ease: "elastic.out(1, 0.42)",
        overwrite: "auto"
      });
    };

    const handlePointerMove = (e: PointerEvent) => {
      const target = (e.target as HTMLElement | null)?.closest(
        MAGNETIC_SELECTOR
      ) as HTMLElement | null;

      if (activeEl && activeEl !== target) {
        resetElement(activeEl);
        activeEl = null;
      }

      if (!target || (target as HTMLButtonElement).disabled) return;

      activeEl = target;
      const rect = target.getBoundingClientRect();
      const { strength, maxX, maxY } = getConfig(target);

      const offsetX = (e.clientX - (rect.left + rect.width / 2)) * strength;
      const offsetY = (e.clientY - (rect.top + rect.height / 2)) * strength;

      const x = Math.max(-maxX, Math.min(maxX, offsetX));
      const y = Math.max(-maxY, Math.min(maxY, offsetY));

      gsap.to(target, {
        x,
        y,
        duration: 0.3,
        ease: "power3.out",
        overwrite: "auto"
      });
    };

    const handlePointerLeave = () => {
      if (activeEl) {
        resetElement(activeEl);
        activeEl = null;
      }
    };

    document.addEventListener("pointermove", handlePointerMove, {
      passive: true
    });
    document.addEventListener("pointerleave", handlePointerLeave);
    window.addEventListener("blur", handlePointerLeave);

    return () => {
      document.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerleave", handlePointerLeave);
      window.removeEventListener("blur", handlePointerLeave);
      if (activeEl) {
        gsap.set(activeEl, { x: 0, y: 0 });
      }
    };
  }, []);

  return null;
}
