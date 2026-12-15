"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import type { Product } from "@/data/catalog";
import { useCart } from "@/context/CartContext";

const CATEGORIES = [
  "All",
  "Running",
  "Sneakers",
  "Men",
  "Women",
  "Kids",
  "Sports",
  "Formal"
] as const;

function ShopContent() {
  const searchParams = useSearchParams();
  const urlQuery = searchParams.get("q") || "";

  const {
    products,
    addItem,
    toggleWishlist,
    isWishlisted,
    trackViewed
  } = useCart();

  const [category, setCategory] = useState<string>("All");
  const [search, setSearch] = useState(urlQuery);
  const [sortBy, setSortBy] = useState<"newest" | "asc" | "desc">("newest");
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({});
  const [quickView, setQuickView] = useState<Product | null>(null);

  useEffect(() => {
    setSearch(urlQuery);
  }, [urlQuery]);

  const filteredProducts = useMemo(() => {
    let base =
      category === "All"
        ? products
        : products.filter((p) => p.category === category);

    if (search.trim()) {
      const q = search.trim().toLowerCase();
      base = base.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.shoeNo.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }

    if (sortBy === "asc") return [...base].sort((a, b) => a.price - b.price);
    if (sortBy === "desc") return [...base].sort((a, b) => b.price - a.price);
    return base;
  }, [products, category, search, sortBy]);

  const getSizeFor = (product: Product) =>
    selectedSizes[product.id] || product.sizes[0] || "US 9.5";

  const handleAdd = (product: Product) => {
    trackViewed(product.id);
    addItem({
      id: product.id,
      name: product.name,
      shoeNo: product.shoeNo,
      price: product.price,
      size: getSizeFor(product),
      imageUrl: product.imageUrl,
      accent: "#D4193C"
    });
  };

  return (
    <main className="subpage">
      <section className="subpage-hero">
        <div className="section-shell">
          <p className="eyebrow">FOOTWEAR STORE</p>
          <h1 className="display-h1">SHOP COLLECTION.</h1>
          <p className="lead-copy">
            Browse every shoe published from the Admin inventory. Filter by
            category, search by Shoe No, save favorites, or add directly to your
            bag.
          </p>
        </div>
      </section>

      <section className="section-shell shop-controls">
        <div className="filter-pills" role="tablist" aria-label="Product categories">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={category === cat}
              onClick={() => setCategory(cat)}
              className={`filter-pill ${category === cat ? "filter-pill--active" : ""}`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="shop-right-controls">
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name or Shoe No..."
            aria-label="Search shop products"
            className="shop-search-input"
          />

          <label className="sort-select">
            <span>Sort</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as "newest" | "asc" | "desc")}
            >
              <option value="newest">Newest</option>
              <option value="asc">Price: Low to High</option>
              <option value="desc">Price: High to Low</option>
            </select>
          </label>
        </div>
      </section>

      <section className="section-shell shop-grid" aria-label="Product catalog">
        {filteredProducts.length === 0 ? (
          <div className="shop-empty">
            <p>
              {products.length === 0
                ? "New footwear drops are coming soon."
                : "No shoes match your current filter or search."}
            </p>
            {products.length > 0 && (
              <button
                type="button"
                className="btn btn--ghost"
                onClick={() => {
                  setCategory("All");
                  setSearch("");
                }}
              >
                RESET FILTERS
              </button>
            )}
          </div>
        ) : (
          filteredProducts.map((product) => {
            const activeSize = getSizeFor(product);
            const saved = isWishlisted(product.id);

            return (
              <article key={product.id} className="shop-card">
                <div className="shop-card__visual shop-card__visual--photo">
                  {product.imageUrl ? (
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      className="shop-card__photo"
                    />
                  ) : (
                    <div className="shop-card__emblem" style={{ borderColor: "#D4193C" }}>
                      <span>#{product.shoeNo}</span>
                    </div>
                  )}

                  <span className="shop-card__badge">#{product.shoeNo}</span>

                  <button
                    type="button"
                    className={`shop-card__wish ${saved ? "shop-card__wish--active" : ""}`}
                    onClick={() => toggleWishlist(product.id)}
                    aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}
                  >
                    {saved ? "♥" : "♡"}
                  </button>

                  <button
                    type="button"
                    className="shop-card__quickview"
                    onClick={() => {
                      trackViewed(product.id);
                      setQuickView(product);
                    }}
                  >
                    DETAILS
                  </button>
                </div>

                <div className="shop-card__body">
                  <div className="shop-card__head">
                    <div>
                      <p className="shop-card__cat">
                        {product.category} • #{product.shoeNo}
                      </p>
                      <h2 className="shop-card__title">{product.name}</h2>
                    </div>
                    <div className="shop-card__price-wrap">
                      <p className="shop-card__price">${product.price}</p>
                      {product.originalPrice && (
                        <span className="shop-card__old-price">
                          ${product.originalPrice}
                        </span>
                      )}
                    </div>
                  </div>

                  <p className="shop-card__tagline">{product.description}</p>

                  <div className="shop-card__sizes">
                    {product.sizes.map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() =>
                          setSelectedSizes((prev) => ({
                            ...prev,
                            [product.id]: sz
                          }))
                        }
                        className={`mini-size ${activeSize === sz ? "mini-size--active" : ""}`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    className="btn btn--primary btn--full"
                    onClick={() => handleAdd(product)}
                  >
                    ADD TO BAG — ${product.price}
                  </button>
                </div>
              </article>
            );
          })
        )}
      </section>

      {quickView && (
        <div
          className="modal-backdrop"
          onClick={() => setQuickView(null)}
          role="presentation"
        >
          <div
            className="modal"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={quickView.name}
          >
            <button
              type="button"
              className="drawer__close modal__close"
              onClick={() => setQuickView(null)}
              aria-label="Close details"
            >
              ✕
            </button>
            {quickView.imageUrl && (
              <img
                src={quickView.imageUrl}
                alt={quickView.name}
                className="modal__img"
              />
            )}
            <p className="eyebrow">
              {quickView.category} • SHOE #{quickView.shoeNo}
            </p>
            <h2 className="display-h2">{quickView.name}</h2>
            <p className="modal__price">${quickView.price}</p>
            <p className="modal__desc">{quickView.description}</p>
            <button
              type="button"
              className="btn btn--primary btn--full"
              onClick={() => {
                handleAdd(quickView);
                setQuickView(null);
              }}
            >
              ADD TO BAG — ${quickView.price}
            </button>
          </div>
        </div>
      )}
    </main>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<main className="subpage" />}>
      <ShopContent />
    </Suspense>
  );
}
