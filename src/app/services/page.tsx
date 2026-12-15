"use client";

import { FormEvent, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { LAB_SERVICES } from "@/data/catalog";
import { useCart } from "@/context/CartContext";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const LAB_LOCATIONS = [
  "NYC — SoHo Run Lab",
  "London — Oxford Circus Lab",
  "Tokyo — Harajuku Lab",
  "Berlin — Kudamm Lab"
];

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "240fps Gait Capture",
    copy: "Dual-camera optical tracking records ankle pronation, knee flexion, and cadence under race-pace load."
  },
  {
    step: "02",
    title: "Force-Plate Mapping",
    copy: "1,024-sensor runway measures peak plantar pressure and ground-contact symmetry down to 0.002s."
  },
  {
    step: "03",
    title: "Carbon Stiffness Match",
    copy: "Our biomechanists pair your stride profile with the optimal carbon plate curve and midsole density."
  },
  {
    step: "04",
    title: "Track Validation",
    copy: "Verify heart-rate efficiency and split consistency on our 200m indoor telemetry oval."
  }
];

export default function ServicesPage() {
  const pageRef = useRef<HTMLElement>(null);
  const [selectedServiceId, setSelectedServiceId] = useState(LAB_SERVICES[0].id);
  const [location, setLocation] = useState(LAB_LOCATIONS[0]);
  const [date, setDate] = useState("2026-12-22");
  const [athleteName, setAthleteName] = useState("");
  const [bookingCode, setBookingCode] = useState<string | null>(null);
  const { addItem } = useCart();

  const activeService =
    LAB_SERVICES.find((s) => s.id === selectedServiceId) || LAB_SERVICES[0];

  useGSAP(
    () => {
      gsap.from(".service-step", {
        y: 36,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".service-steps",
          start: "top 78%",
          toggleActions: "play none none reverse"
        }
      });
    },
    { scope: pageRef }
  );

  const handleBook = (e: FormEvent) => {
    e.preventDefault();
    const code = `LAB-${Math.floor(1000 + Math.random() * 9000)}`;
    setBookingCode(code);
  };

  return (
    <main ref={pageRef} className="subpage">
      <section className="subpage-hero">
        <div className="section-shell">
          <p className="eyebrow">RUN LAB SERVICES</p>
          <h1 className="display-h1">PRECISION TUNING FOR EVERY STRIDE.</h1>
          <p className="lead-copy">
            Book 1-on-1 biomechanical diagnostics, custom carbon plate matching,
            and 48-hour chassis maintenance across our global flagship labs.
          </p>
        </div>
      </section>

      <section className="section-shell service-steps" aria-label="Lab workflow">
        <div className="anatomy__grid">
          {WORKFLOW_STEPS.map((item) => (
            <article key={item.step} className="anatomy-card service-step">
              <div className="anatomy-card__top">
                <span className="anatomy-card__index">{item.step}</span>
                <span className="anatomy-card__metric">PROTOCOL</span>
              </div>
              <h2 className="anatomy-card__title">{item.title}</h2>
              <p className="anatomy-card__copy">{item.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-shell booking-section" aria-label="Service catalog and booking">
        <div className="booking-grid">
          <div className="booking-list">
            {LAB_SERVICES.map((service) => {
              const active = service.id === selectedServiceId;
              return (
                <article
                  key={service.id}
                  onClick={() => {
                    setSelectedServiceId(service.id);
                    setBookingCode(null);
                  }}
                  className={`service-select-card ${active ? "service-select-card--active" : ""}`}
                >
                  <div className="service-select-card__head">
                    <span className="anatomy-card__index">{service.index}</span>
                    <span className="service-select-card__price">
                      {service.duration} • ${service.price}
                    </span>
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.summary}</p>
                  <ul className="h-service-card__list">
                    {service.deliverables.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>

          <div className="booking-panel">
            <p className="eyebrow">RESERVE SESSION</p>
            <h2 className="display-h2">{activeService.title}</h2>
            <p className="booking-panel__meta">
              {activeService.duration} • ${activeService.price} •{" "}
              {activeService.location}
            </p>

            {bookingCode ? (
              <div className="booking-confirmed">
                <span className="drawer__check">✓</span>
                <h3>SESSION RESERVED ({bookingCode})</h3>
                <p>
                  {athleteName || "Athlete"}, your{" "}
                  <strong>{activeService.title}</strong> is confirmed at{" "}
                  <strong>{location}</strong> for <strong>{date}</strong>.
                </p>
                <button
                  type="button"
                  className="btn btn--ghost"
                  onClick={() => setBookingCode(null)}
                >
                  BOOK ANOTHER SESSION
                </button>
              </div>
            ) : (
              <form className="booking-form" onSubmit={handleBook}>
                <label className="form-field">
                  <span>ATHLETE NAME</span>
                  <input
                    type="text"
                    required
                    placeholder="Jordan Blake"
                    value={athleteName}
                    onChange={(e) => setAthleteName(e.target.value)}
                  />
                </label>

                <label className="form-field">
                  <span>FLAGSHIP LAB</span>
                  <select
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                  >
                    {LAB_LOCATIONS.map((loc) => (
                      <option key={loc} value={loc}>
                        {loc}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="form-field">
                  <span>PREFERRED DATE</span>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                  />
                </label>

                <div className="booking-form__actions">
                  <button type="submit" className="btn btn--primary btn--full">
                    CONFIRM RESERVATION
                  </button>
                  <button
                    type="button"
                    className="btn btn--ghost btn--full"
                    onClick={() =>
                      addItem({
                        id: activeService.id,
                        name: activeService.title,
                        price: activeService.price,
                        size: activeService.duration,
                        accent: "#D9141E"
                      })
                    }
                  >
                    ADD VOUCHER TO BAG — ${activeService.price}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
