"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__top">
          <div className="footer__brand-col">
            <p className="footer__eyebrow">AIR VELOCITY // 01</p>
            <h2 className="footer__heading">ENGINEERED FOR SUB-2:00 AMBITION.</h2>
            <p className="footer__copy">
              Receive early prototype drops, marathon pacing clinics, and private
              Run Lab invites.
            </p>
            {subscribed ? (
              <p className="footer__confirmed">
                ✓ You&apos;re on the Velocity Drop list.
              </p>
            ) : (
              <form className="footer__form" onSubmit={handleSubmit}>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="athlete@domain.com"
                  aria-label="Email address for drop alerts"
                  className="footer__input"
                />
                <button type="submit" className="btn btn--primary">
                  JOIN LAB
                </button>
              </form>
            )}
          </div>

          <div className="footer__cols">
            <div>
              <h3 className="footer__col-title">EXPERIENCE</h3>
              <ul className="footer__links">
                <li>
                  <Link href="/">Exploded Hero</Link>
                </li>
                <li>
                  <Link href="/shop">Shop Collection</Link>
                </li>
                <li>
                  <Link href="/services">Run Lab Services</Link>
                </li>
                <li>
                  <Link href="/technology">Chassis Tech</Link>
                </li>
                <li>
                  <Link href="/contact">Contact & Labs</Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="footer__col-title">FLAGSHIP LABS</h3>
              <ul className="footer__links footer__links--muted">
                <li>New York — 450 Mercer St</li>
                <li>London — 236 Oxford St</li>
                <li>Tokyo — 6-14 Jingumae</li>
                <li>Berlin — Tauentzienstraße 9</li>
              </ul>
            </div>

            <div>
              <h3 className="footer__col-title">CONCIERGE</h3>
              <ul className="footer__links footer__links--muted">
                <li>concierge@airvelocity.run</li>
                <li>+1 (212) 555-0194</li>
                <li>Mon–Sun 09:00 – 20:00</li>
                <li>
                  <Link href="/contact">Open Support Ticket →</Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <p>© 2026 AIR VELOCITY LABS. ALL RIGHTS RESERVED.</p>
          <p>30-DAY TRACK TRIAL • FREE EXPRESS RETURNS</p>
        </div>
      </div>
    </footer>
  );
}
