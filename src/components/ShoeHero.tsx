"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const FRAME_COUNT = 240;
const CONCURRENT_FETCHES = 6;

function getFramePath(index: number): string {
  const padded = String(index + 1).padStart(4, "0");
  return `/frames/frame_${padded}.jpg`;
}

export default function ShoeHero() {
  const heroRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const scrollCueRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const heroEl = heroRef.current;
      const canvas = canvasRef.current;
      const headerEl = headerRef.current;
      const scrollCueEl = scrollCueRef.current;
      const progressEl = progressRef.current;

      if (!heroEl || !canvas) return;

      const ctx = canvas.getContext("2d", {
        alpha: false,
        desynchronized: true
      });
      if (!ctx) return;

      let destroyed = false;
      const bitmaps: Array<ImageBitmap | null> = new Array(FRAME_COUNT).fill(null);

      let targetProgress = 0;
      let currentProgress = 0;
      let lastRenderedFrame = -1;

      // Precomputed cover-fit draw rectangle (recalculated only on resize)
      let drawX = 0;
      let drawY = 0;
      let drawW = 0;
      let drawH = 0;
      let sourceW = 1920;
      let sourceH = 1080;

      const computeCoverRect = () => {
        const canvasW = canvas.width;
        const canvasH = canvas.height;
        const canvasRatio = canvasW / canvasH;
        const imgRatio = sourceW / sourceH;

        if (canvasRatio < 1.1) {
          // Portrait/mobile: fit to width so the entire shoe stays in frame
          drawW = canvasW;
          drawH = canvasW / imgRatio;
        } else if (canvasRatio > imgRatio) {
          drawW = canvasW;
          drawH = canvasW / imgRatio;
        } else {
          drawH = canvasH;
          drawW = canvasH * imgRatio;
        }

        drawX = (canvasW - drawW) * 0.5;
        drawY =
          canvasRatio < 1.1
            ? (canvasH - drawH) * 0.54
            : (canvasH - drawH) * 0.5;
      };

      const findNearestBitmap = (index: number): ImageBitmap | null => {
        if (bitmaps[index]) return bitmaps[index];
        for (let offset = 1; offset < FRAME_COUNT; offset++) {
          if (index - offset >= 0 && bitmaps[index - offset]) {
            return bitmaps[index - offset];
          }
          if (index + offset < FRAME_COUNT && bitmaps[index + offset]) {
            return bitmaps[index + offset];
          }
        }
        return null;
      };

      const drawFrame = (index: number) => {
        const clamped = Math.min(FRAME_COUNT - 1, Math.max(0, index));
        const bitmap = findNearestBitmap(clamped);
        if (!bitmap) return;

        const isLetterboxed = drawH < canvas.height - 2;

        if (isLetterboxed) {
          const bgGrad = ctx.createRadialGradient(
            canvas.width * 0.5,
            canvas.height * 0.45,
            canvas.width * 0.08,
            canvas.width * 0.5,
            canvas.height * 0.5,
            canvas.height * 0.75
          );
          bgGrad.addColorStop(0, "#D4193C");
          bgGrad.addColorStop(0.55, "#8F001A");
          bgGrad.addColorStop(1, "#2B010B");
          ctx.fillStyle = bgGrad;
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        }

        ctx.drawImage(bitmap, drawX, drawY, drawW, drawH);

        if (isLetterboxed) {
          const feather = Math.max(24, drawH * 0.16);
          const topFade = ctx.createLinearGradient(0, drawY, 0, drawY + feather);
          topFade.addColorStop(0, "rgba(143, 0, 26, 0.92)");
          topFade.addColorStop(1, "rgba(143, 0, 26, 0)");
          ctx.fillStyle = topFade;
          ctx.fillRect(0, drawY, canvas.width, feather);

          const bottomFade = ctx.createLinearGradient(
            0,
            drawY + drawH - feather,
            0,
            drawY + drawH
          );
          bottomFade.addColorStop(0, "rgba(43, 1, 11, 0)");
          bottomFade.addColorStop(1, "rgba(92, 0, 18, 0.94)");
          ctx.fillStyle = bottomFade;
          ctx.fillRect(0, drawY + drawH - feather, canvas.width, feather);
        }

        lastRenderedFrame = clamped;
      };

      const resizeCanvas = () => {
        // Use up to 2x DPR for crisp Retina mobile & desktop rendering
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const width = Math.max(1, Math.floor(canvas.clientWidth * dpr));
        const height = Math.max(1, Math.floor(canvas.clientHeight * dpr));

        if (canvas.width !== width || canvas.height !== height) {
          canvas.width = width;
          canvas.height = height;
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = "high";
          computeCoverRect();
          lastRenderedFrame = -1;
          drawFrame(Math.round(currentProgress * (FRAME_COUNT - 1)));
        }
      };

      // Build a progressive load order: frame 0 first, then coarse-to-fine strides
      // so scrubbing works smoothly even while remaining frames stream in.
      const loadOrder: number[] = [];
      const seen = new Uint8Array(FRAME_COUNT);
      for (const stride of [16, 8, 4, 2, 1]) {
        for (let i = 0; i < FRAME_COUNT; i += stride) {
          if (!seen[i]) {
            seen[i] = 1;
            loadOrder.push(i);
          }
        }
      }

      let queueCursor = 0;
      const loadWorker = async () => {
        while (!destroyed && queueCursor < loadOrder.length) {
          const frameIndex = loadOrder[queueCursor++];
          try {
            const res = await fetch(getFramePath(frameIndex));
            if (!res.ok || destroyed) continue;
            const blob = await res.blob();
            if (destroyed) continue;
            const bitmap = await createImageBitmap(blob);
            if (destroyed) {
              bitmap.close();
              continue;
            }
            bitmaps[frameIndex] = bitmap;

            if (frameIndex === 0) {
              sourceW = bitmap.width;
              sourceH = bitmap.height;
              computeCoverRect();
              drawFrame(0);
            }
          } catch {
            // Ignore transient fetch/decode errors on individual frames
          }
        }
      };

      for (let w = 0; w < CONCURRENT_FETCHES; w++) {
        void loadWorker();
      }

      window.addEventListener("resize", resizeCanvas, { passive: true });
      resizeCanvas();

      // Pinned ScrollTrigger drives targetProgress; GSAP ticker interpolates smoothly
      ScrollTrigger.create({
        trigger: heroEl,
        start: "top top",
        end: "+=200%",
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          targetProgress = self.progress;
        }
      });

      if (headerEl && scrollCueEl) {
        gsap.to([headerEl, scrollCueEl], {
          opacity: 0,
          y: -28,
          ease: "power1.out",
          scrollTrigger: {
            trigger: heroEl,
            start: "top top",
            end: "+=60%",
            scrub: 0.5
          }
        });
      }

      const tick = (_time: number, deltaTime: number) => {
        const dt = Math.min(deltaTime / 1000, 0.05);
        const diff = targetProgress - currentProgress;

        if (Math.abs(diff) > 0.0001) {
          // Frame-rate-independent exponential smoothing (snappy yet silky)
          const alpha = 1 - Math.exp(-14 * dt);
          currentProgress += diff * alpha;
        } else if (currentProgress !== targetProgress) {
          currentProgress = targetProgress;
        } else {
          return;
        }

        const targetFrame = Math.min(
          FRAME_COUNT - 1,
          Math.max(0, Math.round(currentProgress * (FRAME_COUNT - 1)))
        );

        if (targetFrame !== lastRenderedFrame) {
          drawFrame(targetFrame);
        }

        if (progressEl) {
          progressEl.style.transform = `scaleX(${currentProgress.toFixed(4)})`;
        }
      };

      gsap.ticker.add(tick);

      return () => {
        destroyed = true;
        gsap.ticker.remove(tick);
        window.removeEventListener("resize", resizeCanvas);
        for (let i = 0; i < bitmaps.length; i++) {
          bitmaps[i]?.close();
          bitmaps[i] = null;
        }
      };
    },
    { scope: heroRef }
  );

  return (
    <section
      ref={heroRef}
      className="hero"
      id="hero"
      aria-label="Red running shoe exploded-view hero"
    >
      <canvas
        ref={canvasRef}
        id="hero-canvas"
        className="hero__canvas"
        aria-label="Interactive scroll-driven exploded view of a red running shoe"
      />

      <div className="hero__overlay">
        <header ref={headerRef} className="hero__header">
          <p className="hero__eyebrow">AIR VELOCITY // 01</p>
          <h1 className="hero__title">
            BUILT TO
            <br />
            BREAK FREE
          </h1>
          <p className="hero__subtitle">
            Scroll to deconstruct every layer of the carbon-plated chassis.
          </p>
        </header>

        <div ref={scrollCueRef} className="hero__scroll-cue" aria-hidden="true">
          <span className="hero__scroll-text">SCROLL TO EXPLODE</span>
          <span className="hero__scroll-line" />
        </div>
      </div>

      <div ref={progressRef} className="hero__progress" aria-hidden="true" />
    </section>
  );
}
