"use client";

import { FormEvent, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const FLAGSHIP_HUBS = [
  {
    city: "NEW YORK",
    address: "450 Mercer St, SoHo, NY 10013",
    hours: "Mon–Sun • 09:00 – 20:00 EST",
    phone: "+1 (212) 555-0194",
    email: "nyc-lab@airvelocity.run"
  },
  {
    city: "LONDON",
    address: "236 Oxford St, Fitzrovia, W1C 1DE",
    hours: "Mon–Sun • 09:30 – 20:00 GMT",
    phone: "+44 20 7946 0821",
    email: "london-lab@airvelocity.run"
  },
  {
    city: "TOKYO",
    address: "6-14 Jingumae, Shibuya-ku, 150-0001",
    hours: "Mon–Sun • 10:00 – 21:00 JST",
    phone: "+81 3-5555-0148",
    email: "tokyo-lab@airvelocity.run"
  },
  {
    city: "BERLIN",
    address: "Tauentzienstraße 9, 10789 Berlin",
    hours: "Mon–Sat • 10:00 – 20:00 CET",
    phone: "+49 30 5557 0120",
    email: "berlin-lab@airvelocity.run"
  }
];

const FAQS = [
  {
    q: "How does the 30-day Track Trial work?",
    a: "Run in your Air Velocity 01 outdoors or on the track for up to 30 days. If the carbon chassis isn't your fastest fit, return it for a full refund or free size exchange."
  },
  {
    q: "How many miles does the carbon-plated midsole last?",
    a: "Peak race-day energy return holds strong for 300–400 km, after which our Run Lab 48-Hour Resole & Refresh service can replace high-wear outsole pods."
  },
  {
    q: "Do I need a Run Lab appointment for gait scanning?",
    a: "Walk-ins are welcome, though booking via our Run Lab Services page guarantees 45 minutes of dedicated 240fps motion capture and force-plate time."
  },
  {
    q: "Do you ship internationally with express customs?",
    a: "Yes — complimentary 2–3 day express air shipping with duties included is available across North America, Europe, UK, and Japan."
  }
];

export default function ContactPage() {
  const pageRef = useRef<HTMLElement>(null);
  const [topic, setTopic] = useState("Sizing & Chassis Fit");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [ticketId, setTicketId] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useGSAP(
    () => {
      gsap.from(".hub-card", {
        y: 32,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".hub-grid",
          start: "top 82%",
          toggleActions: "play none none reverse"
        }
      });
    },
    { scope: pageRef }
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const id = `AV-${Math.floor(10000 + Math.random() * 89999)}`;
    setTicketId(id);
    setMessage("");
  };

  return (
    <main ref={pageRef} className="subpage">
      <section className="subpage-hero">
        <div className="section-shell">
          <p className="eyebrow">ATHLETE CONCIERGE</p>
          <h1 className="display-h1">DIRECT LINE TO THE LAB.</h1>
          <p className="lead-copy">
            Connect with our biomechanists, sizing specialists, and flagship
            Run Labs worldwide. Typical concierge response time: under 2 hours.
          </p>
        </div>
      </section>

      <section className="section-shell" style={{ marginTop: "3.5rem" }} aria-label="Global Flagship Hubs">
        <div className="hub-grid">
          {FLAGSHIP_HUBS.map((hub) => (
            <article key={hub.city} className="hub-card">
              <div className="hub-card__top">
                <span className="anatomy-card__index">{hub.city}</span>
                <span className="hub-card__status">● OPEN TODAY</span>
              </div>
              <p className="hub-card__address">{hub.address}</p>
              <p className="hub-card__meta">{hub.hours}</p>
              <p className="hub-card__meta">{hub.phone}</p>
              <a href={`mailto:${hub.email}`} className="hub-card__email">
                {hub.email}
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="section-shell booking-section" aria-label="Contact Concierge and FAQ">
        <div className="booking-grid">
          <div className="booking-panel" style={{ position: "static" }}>
            <p className="eyebrow">SEND A MESSAGE</p>
            <h2 className="display-h2">CONCIERGE DESK.</h2>

            {ticketId ? (
              <div className="booking-confirmed">
                <span className="drawer__check">✓</span>
                <h3>TICKET RECEIVED ({ticketId})</h3>
                <p>
                  Thanks, <strong>{name || "Athlete"}</strong>. A Run Lab
                  specialist will reply to <strong>{email}</strong> regarding{" "}
                  <strong>{topic}</strong>.
                </p>
                <button
                  type="button"
                  className="btn btn--ghost"
                  onClick={() => setTicketId(null)}
                >
                  SEND ANOTHER INQUIRY
                </button>
              </div>
            ) : (
              <form className="booking-form" onSubmit={handleSubmit}>
                <label className="form-field">
                  <span>TOPIC</span>
                  <select
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                  >
                    <option value="Sizing & Chassis Fit">Sizing & Chassis Fit</option>
                    <option value="Order & Express Shipping">Order & Express Shipping</option>
                    <option value="Run Lab Biomechanics">Run Lab Biomechanics</option>
                    <option value="Athlete & Press Inquiries">Athlete & Press Inquiries</option>
                  </select>
                </label>

                <label className="form-field">
                  <span>YOUR NAME</span>
                  <input
                    type="text"
                    required
                    placeholder="Alex Mercer"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </label>

                <label className="form-field">
                  <span>EMAIL ADDRESS</span>
                  <input
                    type="email"
                    required
                    placeholder="alex@domain.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </label>

                <label className="form-field">
                  <span>MESSAGE</span>
                  <textarea
                    required
                    rows={4}
                    placeholder="Tell us your target race, current shoe size, or question..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                </label>

                <button type="submit" className="btn btn--primary btn--full">
                  DISPATCH MESSAGE
                </button>
              </form>
            )}
          </div>

          <div className="faq-col">
            <p className="eyebrow">FREQUENTLY ASKED</p>
            <h2 className="display-h2" style={{ marginBottom: "1.5rem" }}>
              QUICK ANSWERS.
            </h2>

            <div className="faq-list">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className="faq-item">
                    <button
                      type="button"
                      className="faq-item__trigger"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                    >
                      <span>{item.q}</span>
                      <span className="faq-item__icon">{isOpen ? "−" : "+"}</span>
                    </button>
                    {isOpen && <p className="faq-item__body">{item.a}</p>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
