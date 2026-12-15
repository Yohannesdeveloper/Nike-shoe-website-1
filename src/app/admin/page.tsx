"use client";

import Link from "next/link";
import { ChangeEvent, FormEvent, useState } from "react";
import type { ProductCategory } from "@/data/catalog";
import { useCart } from "@/context/CartContext";

const CATEGORIES: ProductCategory[] = [
  "Running",
  "Sneakers",
  "Men",
  "Women",
  "Kids",
  "Sports",
  "Formal"
];

const DEFAULT_SIZES = ["US 7", "US 8", "US 9", "US 9.5", "US 10", "US 11", "US 12"];

export default function AdminPage() {
  const { products, addProduct, deleteProduct, clearProducts } = useCart();

  const [name, setName] = useState("");
  const [shoeNo, setShoeNo] = useState("");
  const [category, setCategory] = useState<ProductCategory>("Running");
  const [price, setPrice] = useState("");
  const [originalPrice, setOriginalPrice] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [description, setDescription] = useState("");
  const [selectedSizes, setSelectedSizes] = useState<string[]>([
    "US 8",
    "US 9",
    "US 9.5",
    "US 10"
  ]);
  const [savedBanner, setSavedBanner] = useState<string | null>(null);

  const handleFileUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setImageUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const toggleSize = (size: string) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const numericPrice = Number(price);
    const numericOriginal = originalPrice ? Number(originalPrice) : undefined;

    if (!name.trim() || !shoeNo.trim() || !numericPrice || numericPrice <= 0) {
      return;
    }

    const created = addProduct({
      name: name.trim(),
      shoeNo: shoeNo.trim(),
      category,
      price: numericPrice,
      originalPrice:
        numericOriginal && numericOriginal > numericPrice
          ? numericOriginal
          : undefined,
      imageUrl: imageUrl.trim(),
      sizes: selectedSizes.length > 0 ? selectedSizes : ["US 9.5"],
      description: description.trim()
    });

    setSavedBanner(`Added "${created.name}" (#${created.shoeNo}) to Shop.`);
    setName("");
    setShoeNo("");
    setPrice("");
    setOriginalPrice("");
    setImageUrl("");
    setDescription("");
  };

  return (
    <main className="subpage">
      <section className="subpage-hero">
        <div className="section-shell">
          <p className="eyebrow">STORE ADMIN // INVENTORY</p>
          <h1 className="display-h1">ADD & MANAGE SHOES.</h1>
          <p className="lead-copy">
            Upload a shoe image, set the Shoe No, price, sizes, and
            description. Products published here appear immediately in the{" "}
            <Link href="/shop" className="admin-inline-link">
              Shop
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="section-shell booking-section" aria-label="Add product form">
        <div className="booking-grid">
          <form className="booking-panel admin-form" onSubmit={handleSubmit}>
            <p className="eyebrow">NEW PRODUCT</p>
            <h2 className="display-h2" style={{ marginBottom: "1rem" }}>
              PUBLISH TO SHOP
            </h2>

            {savedBanner && (
              <div className="admin-toast">
                <span>✓ {savedBanner}</span>
                <Link href="/shop">View in Shop →</Link>
              </div>
            )}

            <div className="booking-form">
              <label className="form-field">
                <span>SHOE IMAGE (UPLOAD OR PASTE URL)</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="admin-file-input"
                />
                <input
                  type="url"
                  placeholder="https://... or upload an image above"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                />
              </label>

              {imageUrl && (
                <div className="admin-preview">
                  <img src={imageUrl} alt="Shoe preview" />
                </div>
              )}

              <div className="admin-row-2">
                <label className="form-field">
                  <span>SHOE NAME *</span>
                  <input
                    type="text"
                    required
                    placeholder="Air Velocity Pro"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </label>

                <label className="form-field">
                  <span>SHOE NO / SKU *</span>
                  <input
                    type="text"
                    required
                    placeholder="AV-001"
                    value={shoeNo}
                    onChange={(e) => setShoeNo(e.target.value)}
                  />
                </label>
              </div>

              <div className="admin-row-3">
                <label className="form-field">
                  <span>CATEGORY</span>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as ProductCategory)}
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="form-field">
                  <span>PRICE ($) *</span>
                  <input
                    type="number"
                    required
                    min="1"
                    step="0.01"
                    placeholder="220"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                  />
                </label>

                <label className="form-field">
                  <span>COMPARE AT ($)</span>
                  <input
                    type="number"
                    min="1"
                    step="0.01"
                    placeholder="Optional"
                    value={originalPrice}
                    onChange={(e) => setOriginalPrice(e.target.value)}
                  />
                </label>
              </div>

              <div className="form-field">
                <span>AVAILABLE SIZES</span>
                <div className="size-grid">
                  {DEFAULT_SIZES.map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => toggleSize(sz)}
                      className={`size-btn ${selectedSizes.includes(sz) ? "size-btn--active" : ""}`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>

              <label className="form-field">
                <span>DESCRIPTION *</span>
                <textarea
                  required
                  rows={4}
                  placeholder="Describe the upper, midsole foam, carbon plate, and fit..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </label>

              <button type="submit" className="btn btn--primary btn--full">
                ADD PRODUCT TO STORE
              </button>
            </div>
          </form>

          <div className="admin-inventory">
            <div className="admin-inventory__head">
              <div>
                <p className="eyebrow">CATALOG ({products.length})</p>
                <h2 className="display-h2">PUBLISHED SHOES</h2>
              </div>
              {products.length > 0 && (
                <button
                  type="button"
                  className="btn btn--ghost"
                  onClick={clearProducts}
                >
                  CLEAR ALL
                </button>
              )}
            </div>

            {products.length === 0 ? (
              <div className="shop-empty">
                <p>No products added yet. Use the form to add your first shoe.</p>
              </div>
            ) : (
              <div className="admin-list">
                {products.map((product) => (
                  <article key={product.id} className="admin-item">
                    {product.imageUrl ? (
                      <img
                        src={product.imageUrl}
                        alt={product.name}
                        className="admin-item__img"
                      />
                    ) : (
                      <div className="admin-item__placeholder">NO IMG</div>
                    )}

                    <div className="admin-item__info">
                      <p className="shop-card__cat">
                        SHOE #{product.shoeNo} • {product.category}
                      </p>
                      <h3>{product.name}</h3>
                      <p className="admin-item__desc">{product.description}</p>
                      <p className="admin-item__meta">
                        <strong>${product.price}</strong>
                        {product.originalPrice && (
                          <span className="shop-card__old-price">
                            ${product.originalPrice}
                          </span>
                        )}
                        <span>• Sizes: {product.sizes.join(", ")}</span>
                      </p>
                    </div>

                    <button
                      type="button"
                      className="btn btn--ghost"
                      onClick={() => deleteProduct(product.id)}
                    >
                      DELETE
                    </button>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
