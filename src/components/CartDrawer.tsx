"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function CartDrawer() {
  const {
    items,
    isOpen,
    subtotal,
    closeCart,
    updateQuantity,
    removeItem,
    clearCart
  } = useCart();
  const [checkedOut, setCheckedOut] = useState(false);

  if (!isOpen) return null;

  const handleCheckout = () => {
    setCheckedOut(true);
    clearCart();
  };

  const handleClose = () => {
    setCheckedOut(false);
    closeCart();
  };

  return (
    <div className="drawer-backdrop" onClick={handleClose} role="presentation">
      <aside
        className="drawer"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Shopping bag"
      >
        <div className="drawer__header">
          <div>
            <p className="drawer__eyebrow">RACE KIT</p>
            <h2 className="drawer__title">YOUR BAG</h2>
          </div>
          <button
            type="button"
            className="drawer__close"
            onClick={handleClose}
            aria-label="Close bag"
          >
            ✕
          </button>
        </div>

        <div className="drawer__body">
          {checkedOut ? (
            <div className="drawer__confirmed">
              <span className="drawer__check">✓</span>
              <h3>ORDER CONFIRMED</h3>
              <p>
                Your Air Velocity gear is queued for priority dispatch from our
                flagship hub.
              </p>
              <button
                type="button"
                className="btn btn--primary"
                onClick={handleClose}
              >
                CONTINUE EXPLORING
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="drawer__empty">
              <p>Your race bag is currently empty.</p>
              <Link
                href="/shop"
                className="btn btn--primary"
                onClick={handleClose}
              >
                BROWSE COLLECTION
              </Link>
            </div>
          ) : (
            <ul className="drawer__list">
              {items.map((item) => (
                <li
                  key={`${item.id}-${item.size}`}
                  className="drawer__item"
                >
                  {item.imageUrl ? (
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="drawer__thumb"
                    />
                  ) : (
                    <div
                      className="drawer__swatch"
                      style={{ backgroundColor: item.accent }}
                      aria-hidden="true"
                    />
                  )}
                  <div className="drawer__item-info">
                    <h3>{item.name}</h3>
                    <p className="drawer__item-meta">Size: {item.size}</p>
                    <div className="drawer__qty">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, item.size, -1)}
                        aria-label="Decrease quantity"
                      >
                        −
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, item.size, 1)}
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                      <button
                        type="button"
                        className="drawer__remove"
                        onClick={() => removeItem(item.id, item.size)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                  <p className="drawer__item-price">
                    ${item.price * item.quantity}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>

        {!checkedOut && items.length > 0 && (
          <div className="drawer__footer">
            <div className="drawer__total-row">
              <span>Estimated Total</span>
              <strong>${subtotal}</strong>
            </div>
            <p className="drawer__shipping">
              Complimentary express shipping & 30-day wear test included.
            </p>
            <button
              type="button"
              className="btn btn--primary btn--full"
              onClick={handleCheckout}
            >
              COMPLETE CHECKOUT
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
