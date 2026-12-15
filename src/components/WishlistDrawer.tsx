"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function WishlistDrawer() {
  const {
    products,
    wishlistIds,
    isWishlistOpen,
    closeWishlist,
    toggleWishlist,
    addItem
  } = useCart();

  if (!isWishlistOpen) return null;

  const savedProducts = products.filter((p) => wishlistIds.includes(p.id));

  return (
    <div className="drawer-backdrop" onClick={closeWishlist} role="presentation">
      <aside
        className="drawer"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Saved wishlist"
      >
        <div className="drawer__header">
          <div>
            <p className="drawer__eyebrow">SAVED ROTATION</p>
            <h2 className="drawer__title">WISHLIST ({savedProducts.length})</h2>
          </div>
          <button
            type="button"
            className="drawer__close"
            onClick={closeWishlist}
            aria-label="Close wishlist"
          >
            ✕
          </button>
        </div>

        <div className="drawer__body">
          {savedProducts.length === 0 ? (
            <div className="drawer__empty">
              <p>No saved shoes yet. Tap ♡ on any product to save it.</p>
              <Link
                href="/shop"
                className="btn btn--primary"
                onClick={closeWishlist}
              >
                BROWSE SHOP
              </Link>
            </div>
          ) : (
            <ul className="drawer__list">
              {savedProducts.map((product) => (
                <li key={product.id} className="drawer__item">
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
                      aria-hidden="true"
                    />
                  )}
                  <div className="drawer__item-info">
                    <h3>{product.name}</h3>
                    <p className="drawer__item-meta">
                      Shoe #{product.shoeNo} • {product.category}
                    </p>
                    <div className="drawer__qty">
                      <button
                        type="button"
                        className="wishlist-move-btn"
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
                        MOVE TO BAG
                      </button>
                      <button
                        type="button"
                        className="drawer__remove"
                        onClick={() => toggleWishlist(product.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                  <p className="drawer__item-price">${product.price}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </aside>
    </div>
  );
}
