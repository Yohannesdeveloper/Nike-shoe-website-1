"use client";

import Link from "next/link";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const METRICS = [
  {
    label: "Energy Return (Supercritical Zoom Foam)",
    value: "85%",
    fill: 0.85
  },
  {
    label: "Mass Reduction vs. Standard EVA Trainer",
    value: "-38%",
    fill: 0.72
  },
  {
    label: "Forefoot Bending Stiffness (Carbon Chassis)",
    value: "94 / 100",
    fill: 0.94
  },
  {
    label: "Wet Asphalt Traction Coefficient",
    value: "91 / 100",
    fill: 0.91
  }
];

export default function TechnologyPage() {
  const pageRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".tech-bar__fill", {
        scaleX: 0,
        transformOrigin: "left center",
        duration: 1,
        stagger: 0.14,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".tech-bars",
          start: "top 80%",
          toggleActions: "play none none reverse"
        }
      });
    },
    { scope: pageRef }
  );

  return (
    <main ref={pageRef} className="subpage">
      <section className="subpage-hero">
        <div className="section-shell">
          <p className="eyebrow">CHASSIS ARCHITECTURE</p>
          <h1 className="display-h1">THE SCIENCE OF 188 GRAMS.</h1>
          <p className="lead-copy">
            Developed across 1,400 hours of wind-tunnel and force-plate
            testing, Air Velocity 01 pairs aerospace carbon geometry with
            nitrogen-infused foam.
          </p>
        </div>
      </section>

      <section className="section-shell tech-bars" aria-label="Laboratory benchmarks">
        <h2 className="display-h2" style={{ marginBottom: "2rem" }}>
          LAB BENCHMARK TELEMETRY
        </h2>
        <div className="tech-bars__list">
          {METRICS.map((m) => (
            <div key={m.label} className="tech-bar">
              <div className="tech-bar__head">
                <span>{m.label}</span>
                <strong>{m.value}</strong>
              </div>
              <div className="tech-bar__track">
                <div
                  className="tech-bar__fill"
                  style={{ width: `${m.fill * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="tech-cta">
          <Link href="/" className="btn btn--ghost">
            ← REPLAY EXPLODED VIEW
          </Link>
          <Link href="/shop" className="btn btn--primary">
            SHOP AIR VELOCITY 01
          </Link>
        </div>
      </section>
    </main>
  );
}
