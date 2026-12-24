"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { PACKS, rupees } from "@/data/products";
import { site } from "@/data/site";
import { useCart } from "./CartProvider";

export default function CartDrawer() {
  const { lines, count, total, open, setOpen, setQty } = useCart();
  const dialog = useRef(null);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();

    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const left = site.freeShippingFrom - total;

  return (
    <dialog
      className="cart"
      ref={dialog}
      aria-labelledby="cart-title"
      onClose={() => setOpen(false)}
      onClick={(e) => {
        if (e.target === dialog.current) setOpen(false);
      }}
    >
      <div className="cart-inner">
        <div className="cart-head">
          <div>
            <h2 id="cart-title">Your cart</h2>
            {count > 0 && (
              <span className="cart-count">
                {count} {count === 1 ? "item" : "items"}
              </span>
            )}
          </div>
          <button
            className="text-link"
            type="button"
            aria-label="Close cart"
            onClick={() => setOpen(false)}
          >
            Close
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="cart-empty">
            <p>Your cart is empty.</p>
            <Link
              className="button"
              href="/collections/products"
              onClick={() => setOpen(false)}
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <>
            <div className="shipping">
              <p>
                {left > 0
                  ? `Add ${rupees(left)} more for free shipping.`
                  : "Your order qualifies for free shipping."}
              </p>
              <div className="bar">
                <span
                  style={{
                    transform: `scaleX(${Math.min(1, total / site.freeShippingFrom)})`,
                  }}
                />
              </div>
            </div>

            <ul className="cart-lines">
              {lines.map(({ product: p, qty }) => (
                <li key={p.handle}>
                  <Link
                    href={`/products/${p.handle}`}
                    className="cart-thumb"
                    onClick={() => setOpen(false)}
                    tabIndex={-1}
                    aria-hidden="true"
                  >
                    <img src={PACKS[p.packs[0]].src} alt="" width="56" height="98" />
                  </Link>
                  <div>
                    <Link
                      href={`/products/${p.handle}`}
                      className="cart-item-title"
                      onClick={() => setOpen(false)}
                    >
                      <strong>{p.name}</strong>
                    </Link>
                    <span className="cart-item-size">{p.size}</span>
                    <div className="qty">
                      <button
                        type="button"
                        aria-label={`Remove one ${p.name}`}
                        disabled={qty <= 1}
                        onClick={() => setQty(p.handle, qty - 1)}
                      >
                        −
                      </button>
                      <span aria-live="polite">{qty}</span>
                      <button
                        type="button"
                        aria-label={`Add one ${p.name}`}
                        disabled={qty >= 20}
                        onClick={() => setQty(p.handle, qty + 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <div className="cart-price">
                    <strong>{rupees(p.price * qty)}</strong>
                    <button
                      className="text-link"
                      type="button"
                      aria-label={`Remove ${p.name} from cart`}
                      onClick={() => setQty(p.handle, 0)}
                    >
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            <div className="cart-foot">
              <p className="cart-subtotal">
                <span>Subtotal ({count} {count === 1 ? "item" : "items"})</span>
                <strong>{rupees(total)}</strong>
              </p>
              <Link
                className="button cart-checkout-btn"
                href="/checkout"
                onClick={() => setOpen(false)}
              >
                Proceed to Checkout
              </Link>
              <div className="cart-foot-links">
                <Link
                  className="cart-secondary-btn"
                  href="/cart"
                  onClick={() => setOpen(false)}
                >
                  View Cart
                </Link>
                <button
                  type="button"
                  className="text-link"
                  onClick={() => setOpen(false)}
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}
