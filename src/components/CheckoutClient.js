"use client";

import { useState } from "react";
import Link from "next/link";
import { PACKS, rupees } from "@/data/products";
import { site } from "@/data/site";
import { useCart } from "./CartProvider";

const INITIAL_FORM = {
  fullName: "",
  email: "",
  phone: "",
  houseNo: "",
  street: "",
  landmark: "",
  city: "",
  state: "",
  pinCode: "",
  whatsappConsent: false,
};

function validateForm(values) {
  const errors = {};
  if (!values.fullName.trim()) errors.fullName = "Enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Enter a valid email address.";
  }
  const phoneDigits = values.phone.replace(/\D/g, "").replace(/^91(?=\d{10}$)/, "");
  if (!/^[6-9]\d{9}$/.test(phoneDigits)) {
    errors.phone = "Enter a valid 10-digit Indian mobile number.";
  }
  if (!values.houseNo.trim()) errors.houseNo = "Enter your house or flat number.";
  if (!values.street.trim()) errors.street = "Enter your street address.";
  if (!values.city.trim()) errors.city = "Enter your city.";
  if (!values.state.trim()) errors.state = "Enter your state.";
  if (!/^[1-9]\d{5}$/.test(values.pinCode.trim())) {
    errors.pinCode = "Enter a valid 6-digit PIN code.";
  }
  return errors;
}

export default function CheckoutClient() {
  const { lines, count, total, loaded } = useCart();
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [validated, setValidated] = useState(false);
  const [coupon, setCoupon] = useState("");
  const [couponNote, setCouponNote] = useState("");

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (validated) setValidated(false);
  }

  function handleValidateSubmit(e) {
    e.preventDefault();
    const nextErrors = validateForm(form);
    setErrors(nextErrors);
    setValidated(Object.keys(nextErrors).length === 0);
  }

  function handleCouponSubmit(e) {
    e.preventDefault();
    if (!coupon.trim()) return;
    setCouponNote(
      "Coupon validation will be available once backend checkout is connected."
    );
  }

  return (
    <section className="wrap checkout-page">
      <div className="checkout-top">
        <Link href="/" className="checkout-logo" aria-label="MOREVA home">
          <img src="/images/logo.png" alt="MOREVA" width="544" height="120" />
        </Link>
        <div className="checkout-top-meta">
          <span>Guest Checkout</span>
          <Link href="/cart" className="text-link">
            Back to cart
          </Link>
        </div>
      </div>

      <h1 className="checkout-title">Checkout</h1>

      {!loaded ? (
        <p className="checkout-status">Loading your order…</p>
      ) : lines.length === 0 ? (
        <div className="checkout-empty">
          <p>Your cart is empty. Add products before proceeding to checkout.</p>
          <div className="checkout-empty-actions">
            <Link className="button checkout-primary-btn" href="/collections/products">
              Shop MOREVA
            </Link>
            <Link className="checkout-secondary-link" href="/cart">
              View Cart
            </Link>
          </div>
        </div>
      ) : (
        <div className="checkout-grid">
          <form
            className="checkout-form"
            onSubmit={handleValidateSubmit}
            noValidate
            aria-label="Contact and delivery details"
          >
            <fieldset className="checkout-fieldset">
              <legend>Contact Information</legend>

              <div className="checkout-field">
                <label htmlFor="chk-name">Full name</label>
                <input
                  id="chk-name"
                  type="text"
                  autoComplete="name"
                  value={form.fullName}
                  onChange={(e) => updateField("fullName", e.target.value)}
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={errors.fullName ? "err-name" : undefined}
                  required
                />
                {errors.fullName && (
                  <p id="err-name" className="checkout-error">
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div className="checkout-row-2">
                <div className="checkout-field">
                  <label htmlFor="chk-email">Email address</label>
                  <input
                    id="chk-email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "err-email" : undefined}
                    required
                  />
                  {errors.email && (
                    <p id="err-email" className="checkout-error">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div className="checkout-field">
                  <label htmlFor="chk-phone">Mobile number</label>
                  <input
                    id="chk-phone"
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel"
                    placeholder="10-digit mobile"
                    value={form.phone}
                    onChange={(e) => updateField("phone", e.target.value)}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? "err-phone" : undefined}
                    required
                  />
                  {errors.phone && (
                    <p id="err-phone" className="checkout-error">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <label className="checkout-checkbox">
                <input
                  type="checkbox"
                  checked={form.whatsappConsent}
                  onChange={(e) => updateField("whatsappConsent", e.target.checked)}
                />
                <span>Send order updates on WhatsApp (optional)</span>
              </label>
            </fieldset>

            <fieldset className="checkout-fieldset">
              <legend>Delivery Address</legend>

              <div className="checkout-row-2">
                <div className="checkout-field">
                  <label htmlFor="chk-house">House / Flat number</label>
                  <input
                    id="chk-house"
                    type="text"
                    autoComplete="address-line1"
                    value={form.houseNo}
                    onChange={(e) => updateField("houseNo", e.target.value)}
                    aria-invalid={Boolean(errors.houseNo)}
                    aria-describedby={errors.houseNo ? "err-house" : undefined}
                    required
                  />
                  {errors.houseNo && (
                    <p id="err-house" className="checkout-error">
                      {errors.houseNo}
                    </p>
                  )}
                </div>

                <div className="checkout-field">
                  <label htmlFor="chk-landmark">Landmark (optional)</label>
                  <input
                    id="chk-landmark"
                    type="text"
                    value={form.landmark}
                    onChange={(e) => updateField("landmark", e.target.value)}
                  />
                </div>
              </div>

              <div className="checkout-field">
                <label htmlFor="chk-street">Street address</label>
                <input
                  id="chk-street"
                  type="text"
                  autoComplete="address-line2"
                  value={form.street}
                  onChange={(e) => updateField("street", e.target.value)}
                  aria-invalid={Boolean(errors.street)}
                  aria-describedby={errors.street ? "err-street" : undefined}
                  required
                />
                {errors.street && (
                  <p id="err-street" className="checkout-error">
                    {errors.street}
                  </p>
                )}
              </div>

              <div className="checkout-row-3">
                <div className="checkout-field">
                  <label htmlFor="chk-city">City</label>
                  <input
                    id="chk-city"
                    type="text"
                    autoComplete="address-level2"
                    value={form.city}
                    onChange={(e) => updateField("city", e.target.value)}
                    aria-invalid={Boolean(errors.city)}
                    aria-describedby={errors.city ? "err-city" : undefined}
                    required
                  />
                  {errors.city && (
                    <p id="err-city" className="checkout-error">
                      {errors.city}
                    </p>
                  )}
                </div>

                <div className="checkout-field">
                  <label htmlFor="chk-state">State</label>
                  <input
                    id="chk-state"
                    type="text"
                    autoComplete="address-level1"
                    value={form.state}
                    onChange={(e) => updateField("state", e.target.value)}
                    aria-invalid={Boolean(errors.state)}
                    aria-describedby={errors.state ? "err-state" : undefined}
                    required
                  />
                  {errors.state && (
                    <p id="err-state" className="checkout-error">
                      {errors.state}
                    </p>
                  )}
                </div>

                <div className="checkout-field">
                  <label htmlFor="chk-pin">PIN code</label>
                  <input
                    id="chk-pin"
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    autoComplete="postal-code"
                    value={form.pinCode}
                    onChange={(e) => updateField("pinCode", e.target.value)}
                    aria-invalid={Boolean(errors.pinCode)}
                    aria-describedby={errors.pinCode ? "err-pin" : undefined}
                    required
                  />
                  {errors.pinCode && (
                    <p id="err-pin" className="checkout-error">
                      {errors.pinCode}
                    </p>
                  )}
                </div>
              </div>

              <div className="checkout-field">
                <label htmlFor="chk-country">Country</label>
                <input id="chk-country" type="text" value="India" readOnly />
                <p className="checkout-hint">
                  Shipping across India only, pending international shipping approval.
                </p>
              </div>
            </fieldset>

            <div className="checkout-payment-box" data-payment-gateway="razorpay">
              <h2>Payment (Razorpay)</h2>
              <p className="checkout-hint">
                Online payment via Razorpay is prepared and will be enabled once backend
                order validation and payment gateway APIs are connected.
              </p>

              <div className="checkout-form-actions">
                <button type="submit" className="checkout-validate-btn">
                  Validate Delivery Details
                </button>
                <button
                  type="button"
                  className="button checkout-pay-btn"
                  disabled
                  aria-disabled="true"
                >
                  Pay with Razorpay (Backend Pending)
                </button>
              </div>

              {validated && (
                <p className="checkout-valid-note" role="status">
                  Delivery details are valid. Razorpay payment remains disabled until backend
                  integration is complete.
                </p>
              )}
            </div>
          </form>

          <aside className="checkout-summary" aria-label="Order summary">
            <h2>Order Summary</h2>

            <ul className="checkout-items">
              {lines.map(({ product: p, qty }) => (
                <li key={p.handle}>
                  <div className="checkout-item-thumb">
                    <img
                      src={PACKS[p.packs[0]].src}
                      width={PACKS[p.packs[0]].width}
                      height={PACKS[p.packs[0]].height}
                      alt={PACKS[p.packs[0]].alt}
                    />
                  </div>
                  <div className="checkout-item-info">
                    <strong>{p.name}</strong>
                    <span>
                      {p.size} · Qty {qty}
                    </span>
                  </div>
                  <strong className="checkout-item-price">
                    {rupees(p.price * qty)}
                  </strong>
                </li>
              ))}
            </ul>

            <form className="cart-coupon" onSubmit={handleCouponSubmit}>
              <label htmlFor="checkout-coupon-input">Coupon code</label>
              <div className="cart-coupon-row">
                <input
                  id="checkout-coupon-input"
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

            <dl className="cart-summary-rows checkout-totals">
              <div>
                <dt>
                  Subtotal ({count} {count === 1 ? "item" : "items"})
                </dt>
                <dd>{rupees(total)}</dd>
              </div>
              <div>
                <dt>Shipping</dt>
                <dd>
                  {total >= site.freeShippingFrom
                    ? "Free (orders ₹500+)"
                    : "Calculated at confirmation"}
                </dd>
              </div>
              <div>
                <dt>Applicable charges &amp; taxes</dt>
                <dd>Calculated at confirmation</dd>
              </div>
            </dl>
          </aside>
        </div>
      )}
    </section>
  );
}
