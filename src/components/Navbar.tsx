"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { useCart } from "@/context/CartContext";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/services", label: "Services" },
  { href: "/technology", label: "Technology" },
  { href: "/contact", label: "Contact" }
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const {
    products,
    totalItems,
    wishlistCount,
    openCart,
    openWishlist,
    addItem
  } = useCart();

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 40);
    }
  }, [searchOpen]);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
      }
    };
    document.addEventListener("mousedown", onOutside);
    return () => document.removeEventListener("mousedown", onOutside);
  }, []);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products.slice(0, 5);
    return products
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.shoeNo.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      )
      .slice(0, 6);
  }, [products, query]);

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    setSearchOpen(false);
    router.push(trimmed ? `/shop?q=${encodeURIComponent(trimmed)}` : "/shop");
  };

  return (
    <header ref={navRef} className={`nav ${scrolled ? "nav--scrolled" : ""}`}>
      <div className="nav__inner">
        <Link href="/" className="nav__brand">
          <img
            src="/logo.png"
            alt="Air Velocity Logo"
            className="gnav__logo-img"
            width={36}
            height={36}
          />
          <span className="nav__brand-text">VELOCITY // 01</span>
        </Link>

        <nav className="nav__links" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`nav__link ${active ? "nav__link--active" : ""}`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="nav__actions">
          <button
            type="button"
            className="nav__bag-btn nav__search-toggle"
            onClick={() => setSearchOpen((prev) => !prev)}
            aria-label="Search products"
            aria-expanded={searchOpen}
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </button>

          <button
            type="button"
            className="nav__bag-btn"
            onClick={openWishlist}
            aria-label={`Open wishlist (${wishlistCount} saved)`}
          >
            <span>♡</span>
            <span className="nav__bag-count">{wishlistCount}</span>
          </button>

          <button
            type="button"
            className="nav__bag-btn"
            onClick={openCart}
            aria-label={`Open shopping bag (${totalItems} items)`}
          >
            <span>BAG</span>
            <span className="nav__bag-count">{totalItems}</span>
          </button>

          <button
            type="button"
            className="nav__menu-btn"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      {searchOpen && (
        <div className="nav__search-panel" role="search">
          <form className="nav__search-form" onSubmit={handleSearchSubmit}>
            <input
              ref={searchInputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search shoes by name, Shoe No, or category..."
              aria-label="Search products"
              className="nav__search-input"
            />
            <button type="submit" className="btn btn--primary">
              SEARCH
            </button>
          </form>

          <div className="nav__search-results">
            {products.length === 0 ? (
              <p className="nav__search-empty">
                No products available in the store yet.
              </p>
            ) : matches.length === 0 ? (
              <p className="nav__search-empty">
                No shoes match &ldquo;{query}&rdquo;.
              </p>
            ) : (
              <ul className="nav__search-list">
                {matches.map((product) => (
                  <li key={product.id} className="nav__search-item">
                    {product.imageUrl ? (
                      <img
                        src={product.imageUrl}
                        alt={product.name}
                        className="drawer__thumb"
                      />
                    ) : (
                      <div
                        className="drawer__swatch"
                        style={{ backgroundColor: "#D9141E" }}
                      />
                    )}
                    <div className="nav__search-info">
                      <strong>{product.name}</strong>
                      <small>
                        #{product.shoeNo} • {product.category} • ${product.price}
                      </small>
                    </div>
                    <div className="nav__search-actions">
                      <button
                        type="button"
                        className="btn btn--ghost"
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
                        + BAG
                      </button>
                      <Link
                        href={`/shop?q=${encodeURIComponent(product.name)}`}
                        className="btn btn--primary"
                        onClick={() => setSearchOpen(false)}
                      >
                        VIEW
                      </Link>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}

      {mobileOpen && (
        <nav className="nav__mobile" aria-label="Mobile navigation">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`nav__mobile-link ${active ? "nav__mobile-link--active" : ""}`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      )}
    </header>
  );
}
