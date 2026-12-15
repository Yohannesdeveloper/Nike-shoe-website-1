"use client";

import Link from "next/link";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ANATOMY_LAYERS, LAB_SERVICES } from "@/data/catalog";
import { useCart } from "@/context/CartContext";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const TELEMETRY = [
  { value: "188G", label: "MENS US 9 WEIGHT" },
  { value: "85%", label: "ENERGY RETURN" },
  { value: "8MM", label: "HEEL-TO-TOE DROP" },
  { value: "42.2KM", label: "MARATHON RATED" }
];

export default function HomeSections() {
  const rootRef = useRef<HTMLDivElement>(null);
  const horizontalWrapRef = useRef<HTMLDivElement>(null);
  const horizontalTrackRef = useRef<HTMLDivElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);

  const { products, addItem } = useCart();

  useGSAP(
    () => {
      gsap.from(".anatomy-card", {
        y: 44,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".anatomy",
          start: "top 75%",
          toggleActions: "play none none reverse"
        }
      });

      if (marqueeRef.current) {
        gsap.to(marqueeRef.current, {
          xPercent: -25,
          ease: "none",
          scrollTrigger: {
            trigger: ".telemetry",
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6
          }
        });
      }

      gsap.from(".telemetry__stat", {
        y: 30,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".telemetry__grid",
          start: "top 82%",
          toggleActions: "play none none reverse"
        }
      });

      const wrapEl = horizontalWrapRef.current;
      const trackEl = horizontalTrackRef.current;
      if (wrapEl && trackEl) {
        const mm = gsap.matchMedia();
        mm.add("(min-width: 769px)", () => {
          gsap.to(trackEl, {
            x: () => -(trackEl.scrollWidth - window.innerWidth + 64),
            ease: "none",
            scrollTrigger: {
              trigger: wrapEl,
              pin: true,
              start: "top top",
              end: () => `+=${Math.max(900, trackEl.scrollWidth - window.innerWidth)}`,
              scrub: 0.6,
              invalidateOnRefresh: true
            }
          });
        });
      }
    },
    { scope: rootRef }
  );

  return (
    <div ref={rootRef}>
      {/* Section 2: Anatomy of Speed */}
      <section className="anatomy" id="specs" aria-label="Shoe engineering layers">
        <div className="section-shell">
          <div className="section-head">
            <p className="eyebrow">ANATOMY OF SPEED</p>
            <h2 className="display-h2">FOUR LAYERS. ZERO COMPROMISE.</h2>
            <p className="lead-copy">
              Every gram removed from the upper is reinvested into supercritical
              foam and full-length carbon propulsion below.
            </p>
          </div>

          <div className="anatomy__grid">
            {ANATOMY_LAYERS.map((layer) => (
              <article key={layer.index} className="anatomy-card">
                <div className="anatomy-card__top">
                  <span className="anatomy-card__index">{layer.index}</span>
                  <span className="anatomy-card__metric">{layer.metric}</span>
                </div>
                <h3 className="anatomy-card__title">{layer.name}</h3>
                <p className="anatomy-card__copy">{layer.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Scroll-linked Kinetic Marquee + Telemetry */}
      <section className="telemetry" aria-label="Wind tunnel and track telemetry">
        <div className="telemetry__marquee-wrap" aria-hidden="true">
          <div ref={marqueeRef} className="telemetry__marquee">
            <span>AIR VELOCITY 01 // 85% ENERGY RETURN // 188G CHASSIS // </span>
            <span>AIR VELOCITY 01 // 85% ENERGY RETURN // 188G CHASSIS // </span>
          </div>
        </div>

        <div className="section-shell">
          <div className="telemetry__grid">
            {TELEMETRY.map((item) => (
              <div key={item.label} className="telemetry__stat">
                <p className="telemetry__value">{item.value}</p>
                <p className="telemetry__label">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Live Store Catalog Preview */}
      <section className="configurator" aria-label="Store catalog preview">
        <div className="section-shell">
          <div className="h-services__header" style={{ marginBottom: "2.5rem" }}>
            <div>
              <p className="eyebrow">STORE INVENTORY</p>
              <h2 className="display-h2">LATEST RELEASES.</h2>
            </div>
            <Link href="/shop" className="btn btn--ghost">
              VIEW SHOP ({products.length})
            </Link>
          </div>

          {products.length === 0 ? (
            <div className="shop-empty">
              <p>New collection drops are arriving soon. Explore our Run Lab or check back shortly.</p>
              <Link href="/services" className="btn btn--primary">
                EXPLORE RUN LAB
              </Link>
            </div>
          ) : (
            <div className="shop-grid" style={{ marginTop: 0 }}>
              {products.slice(0, 3).map((product) => (
                <article key={product.id} className="shop-card">
                  <div className="shop-card__visual shop-card__visual--photo">
                    {product.imageUrl ? (
                      <img
                        src={product.imageUrl}
                        alt={product.name}
                        className="shop-card__photo"
                      />
                    ) : (
                      <div className="shop-card__emblem" style={{ borderColor: "#D9141E" }}>
                        <span>#{product.shoeNo}</span>
                      </div>
                    )}
                    <span className="shop-card__badge">#{product.shoeNo}</span>
                  </div>
                  <div className="shop-card__body">
                    <div className="shop-card__head">
                      <div>
                        <p className="shop-card__cat">{product.category}</p>
                        <h3 className="shop-card__title">{product.name}</h3>
                      </div>
                      <p className="shop-card__price">${product.price}</p>
                    </div>
                    <p className="shop-card__tagline">{product.description}</p>
                    <button
                      type="button"
                      className="btn btn--primary btn--full"
                      onClick={() =>
                        addItem({
                          id: product.id,
                          name: product.name,
                          shoeNo: product.shoeNo,
                          price: product.price,
                          size: product.sizes[0] || "US 9.5",
                          imageUrl: product.imageUrl,
                          accent: "#D9141E"
                        })
                      }
                    >
                      ADD TO BAG — ${product.price}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Section 5: Pinned Horizontal Scroll-Driven Services Track */}
      <section
        ref={horizontalWrapRef}
        className="h-services"
        aria-label="Run Lab Services horizontal showcase"
      >
        <div className="h-services__header">
          <div>
            <p className="eyebrow">RUN LAB SERVICES</p>
            <h2 className="display-h2">ENGINEERED AROUND YOUR STRIDE.</h2>
          </div>
          <Link href="/services" className="btn btn--ghost">
            BOOK A LAB SESSION →
          </Link>
        </div>

        <div ref={horizontalTrackRef} className="h-services__track">
          {LAB_SERVICES.map((service) => (
            <article key={service.id} className="h-service-card">
              <div className="h-service-card__top">
                <span className="h-service-card__index">{service.index}</span>
                <span className="h-service-card__meta">
                  {service.duration} • ${service.price}
                </span>
              </div>
              <h3 className="h-service-card__title">{service.title}</h3>
              <p className="h-service-card__copy">{service.summary}</p>
              <ul className="h-service-card__list">
                {service.deliverables.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <Link href="/services" className="h-service-card__link">
                RESERVE IN LAB →
              </Link>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
