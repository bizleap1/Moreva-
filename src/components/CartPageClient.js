"use client";

import { useState } from "react";
import Link from "next/link";
import { PACKS, rupees } from "@/data/products";
import { site } from "@/data/site";
import { useCart } from "./CartProvider";

export default function CartPageClient() {
  const { lines, count, total, setQty, loaded } = useCart();
  const [coupon, setCoupon] = useState("");
  const [couponNote, setCouponNote] = useState("");

  function handleCouponSubmit(e) {
    e.preventDefault();
    if (!coupon.trim()) return;
    setCouponNote(
      "Coupon validation will be available once backend checkout is connected."
    );
  }

  return (
    <section className="wrap cart-page">
      <header className="cart-page-head">
        <h1>Your Cart</h1>
        {loaded && count > 0 && (
          <p className="cart-page-count">
            {count} {count === 1 ? "item" : "items"}
          </p>
        )}
      </header>

      {!loaded ? (
        <p className="cart-page-loading">Loading your cart…</p>
      ) : lines.length === 0 ? (
        <div className="cart-page-empty">
          <p>Your cart is currently empty.</p>
          <Link className="button cart-page-cta" href="/collections/products">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="cart-page-grid">
          <div className="cart-page-items">
            <ul className="cart-page-list">
              {lines.map(({ product: p, qty }) => (
                <li key={p.handle} className="cart-page-row">
                  <Link
                    href={`/products/${p.handle}`}
                    className="cart-page-thumb"
                    tabIndex={-1}
                    aria-hidden="true"
                  >
                    <img
                      src={PACKS[p.packs[0]].src}
                      width={PACKS[p.packs[0]].width}
                      height={PACKS[p.packs[0]].height}
                      alt={PACKS[p.packs[0]].alt}
                    />
                  </Link>

                  <div className="cart-page-info">
                    <h2>
                      <Link href={`/products/${p.handle}`}>{p.name}</Link>
                    </h2>
                    <p className="cart-page-size">{p.size}</p>
                    <p className="cart-page-unit">{rupees(p.price)} each</p>

                    <div className="cart-page-controls">
                      <div className="qty">
                        <button
                          type="button"
                          aria-label={`Decrease quantity of ${p.name}`}
                          disabled={qty <= 1}
                          onClick={() => setQty(p.handle, qty - 1)}
                        >
                          −
                        </button>
                        <span aria-live="polite">{qty}</span>
                        <button
                          type="button"
                          aria-label={`Increase quantity of ${p.name}`}
                          disabled={qty >= 20}
                          onClick={() => setQty(p.handle, qty + 1)}
                        >
                          +
                        </button>
                      </div>
                      <button
                        type="button"
                        className="text-link cart-page-remove"
                        aria-label={`Remove ${p.name} from cart`}
                        onClick={() => setQty(p.handle, 0)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>

                  <div className="cart-page-line-total">
                    <strong>{rupees(p.price * qty)}</strong>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <aside className="cart-page-summary" aria-label="Order summary">
            <h2>Order Summary</h2>

            <dl className="cart-summary-rows">
              <div>
                <dt>Subtotal ({count} {count === 1 ? "item" : "items"})</dt>
                <dd>{rupees(total)}</dd>
              </div>
              <div>
                <dt>Shipping</dt>
                <dd>Calculated at checkout</dd>
              </div>
            </dl>
            <p className="cart-summary-note">
              {total >= site.freeShippingFrom
                ? `Your order qualifies for free shipping (orders ₹${site.freeShippingFrom}+).`
                : `Free shipping on orders from ₹${site.freeShippingFrom}.`}
            </p>

            <form className="cart-coupon" onSubmit={handleCouponSubmit}>
              <label htmlFor="cart-coupon-input">Coupon code</label>
              <div className="cart-coupon-row">
                <input
                  id="cart-coupon-input"
                  type="text"
                  value={coupon}
                  onChange={(e) => {
                    setCoupon(e.target.value);
                    if (couponNote) setCouponNote("");
                  }}
                  placeholder="Enter code"
                />
                <button type="submit">Apply</button>
              </div>
              {couponNote && (
                <p className="cart-coupon-note" role="status">
                  {couponNote}
                </p>
              )}
            </form>

            <div className="cart-summary-actions">
              <Link className="button cart-page-cta" href="/checkout">
                Proceed to Checkout
              </Link>
              <Link className="cart-page-continue" href="/collections/products">
                Continue Shopping
              </Link>
            </div>
          </aside>
        </div>
      )}
    </section>
  );
}
