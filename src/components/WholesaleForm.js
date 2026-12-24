"use client";

import { useState } from "react";
import { site } from "@/data/site";

const INITIAL = {
  fullName: "",
  businessName: "",
  email: "",
  phone: "",
  businessType: "",
  products: "",
  quantity: "",
  message: "",
};

export default function WholesaleForm() {
  const [form, setForm] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [statusNote, setStatusNote] = useState("");

  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (statusNote) setStatusNote("");
  }

  function handleSubmit(e) {
    e.preventDefault();
    const next = {};
    if (!form.fullName.trim()) next.fullName = "Enter your full name.";
    if (!form.businessName.trim()) next.businessName = "Enter your business name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Enter a valid email address.";
    }
    const digits = form.phone.replace(/\D/g, "").replace(/^91(?=\d{10}$)/, "");
    if (!/^[6-9]\d{9}$/.test(digits)) {
      next.phone = "Enter a valid 10-digit Indian mobile number.";
    }
    if (!form.businessType) next.businessType = "Select a business type.";
    if (!form.products) next.products = "Select required products.";
    if (!form.quantity.trim()) next.quantity = "Enter estimated quantity.";
    if (!form.message.trim()) next.message = "Add your enquiry details.";

    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setStatusNote(
      `Wholesale enquiry API (/api/wholesale) and email delivery are being connected. For immediate quotes, email ${site.email} or call ${site.phone}.`
    );
  }

  return (
    <form className="b2b-form" onSubmit={handleSubmit} noValidate>
      <div className="checkout-row-2">
        <div className="checkout-field">
          <label htmlFor="ws-name">Full name</label>
          <input
            id="ws-name"
            type="text"
            value={form.fullName}
            onChange={(e) => update("fullName", e.target.value)}
            aria-invalid={Boolean(errors.fullName)}
            required
          />
          {errors.fullName && <p className="checkout-error">{errors.fullName}</p>}
        </div>

        <div className="checkout-field">
          <label htmlFor="ws-biz">Business name</label>
          <input
            id="ws-biz"
            type="text"
            value={form.businessName}
            onChange={(e) => update("businessName", e.target.value)}
            aria-invalid={Boolean(errors.businessName)}
            required
          />
          {errors.businessName && <p className="checkout-error">{errors.businessName}</p>}
        </div>
      </div>

      <div className="checkout-row-2">
        <div className="checkout-field">
          <label htmlFor="ws-email">Email address</label>
          <input
            id="ws-email"
            type="email"
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            aria-invalid={Boolean(errors.email)}
            required
          />
          {errors.email && <p className="checkout-error">{errors.email}</p>}
        </div>

        <div className="checkout-field">
          <label htmlFor="ws-phone">Phone number</label>
          <input
            id="ws-phone"
            type="tel"
            inputMode="numeric"
            placeholder="10-digit mobile"
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            required
          />
          {errors.phone && <p className="checkout-error">{errors.phone}</p>}
        </div>
      </div>

      <div className="checkout-row-2">
        <div className="checkout-field">
          <label htmlFor="ws-type">Business type</label>
          <select
            id="ws-type"
            value={form.businessType}
            onChange={(e) => update("businessType", e.target.value)}
            aria-invalid={Boolean(errors.businessType)}
            required
          >
            <option value="">Select type</option>
            <option value="Retail / Store">Retail / Store</option>
            <option value="Ayurveda & Wellness">Ayurveda &amp; Wellness</option>
            <option value="Food & Beverage">Food &amp; Beverage</option>
            <option value="Distributor">Distributor</option>
            <option value="Other">Other</option>
          </select>
          {errors.businessType && <p className="checkout-error">{errors.businessType}</p>}
        </div>

        <div className="checkout-field">
          <label htmlFor="ws-products">Required products</label>
          <select
            id="ws-products"
            value={form.products}
            onChange={(e) => update("products", e.target.value)}
            aria-invalid={Boolean(errors.products)}
            required
          >
            <option value="">Select products</option>
            <option value="Jivanti (Leptadenia reticulata)">
              Jivanti (Leptadenia reticulata)
            </option>
            <option value="Moringa Leaf Powder">Moringa Leaf Powder</option>
            <option value="Super Moringa Tablets">Super Moringa Tablets</option>
            <option value="Multiple / Custom">Multiple / Custom</option>
          </select>
          {errors.products && <p className="checkout-error">{errors.products}</p>}
        </div>
      </div>

      <div className="checkout-field">
        <label htmlFor="ws-qty">Estimated quantity</label>
        <input
          id="ws-qty"
          type="text"
          placeholder="e.g., 25 kg or 200 units"
          value={form.quantity}
          onChange={(e) => update("quantity", e.target.value)}
          aria-invalid={Boolean(errors.quantity)}
          required
        />
        {errors.quantity && <p className="checkout-error">{errors.quantity}</p>}
      </div>

      <div className="checkout-field">
        <label htmlFor="ws-msg">Message</label>
        <textarea
          id="ws-msg"
          rows={4}
          placeholder="Share required form, packaging preferences, and delivery location."
          value={form.message}
          onChange={(e) => update("message", e.target.value)}
          aria-invalid={Boolean(errors.message)}
          required
        />
        {errors.message && <p className="checkout-error">{errors.message}</p>}
      </div>

      <button type="submit" className="button inner-primary-btn b2b-submit">
        Submit Wholesale Enquiry
      </button>

      {statusNote && (
        <p className="auth-status-note" role="status">
          {statusNote}
        </p>
      )}
    </form>
  );
}
