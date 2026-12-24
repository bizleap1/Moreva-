"use client";

import { useState } from "react";
import Link from "next/link";
import { site } from "@/data/site";

const STAGES = [
  "Confirmed",
  "Packed",
  "Shipped",
  "Out for Delivery",
  "Delivered",
];

function isValidContact(val) {
  const trimmed = val.trim();
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) return true;
  const digits = trimmed.replace(/\D/g, "").replace(/^91(?=\d{10}$)/, "");
  return /^[6-9]\d{9}$/.test(digits);
}

export default function OrderTrackingClient({
  initialOrder = "",
  trackingResult = null,
  loading = false,
  error = "",
}) {
  const [orderNumber, setOrderNumber] = useState(initialOrder);
  const [contact, setContact] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [statusNote, setStatusNote] = useState("");

  function clearError(field) {
    if (fieldErrors[field]) {
      setFieldErrors((prev) => {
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
    if (!orderNumber.trim()) {
      next.orderNumber = "Enter your order number.";
    }
    if (!isValidContact(contact)) {
      next.contact = "Enter the registered email address or 10-digit mobile number.";
    }
    setFieldErrors(next);
    if (Object.keys(next).length > 0) return;

    setStatusNote(
      `Order verification API (/api/orders/track) is being connected. Orders are only shown after verifying your order number with your registered email or mobile. For immediate updates, email ${site.email} or call ${site.phone}.`
    );
  }

  const activeStageIndex = trackingResult
    ? STAGES.indexOf(trackingResult.status)
    : -1;

  return (
    <div className="track-wrap">
      <form
        className="track-form"
        onSubmit={handleSubmit}
        noValidate
        aria-label="Verify and track order"
      >
        <div className="checkout-row-2">
          <div className="checkout-field">
            <label htmlFor="trk-order">Order number</label>
            <input
              id="trk-order"
              type="text"
              value={orderNumber}
              onChange={(e) => {
                setOrderNumber(e.target.value);
                clearError("orderNumber");
              }}
              placeholder="e.g. MOR-1024"
              aria-invalid={Boolean(fieldErrors.orderNumber)}
              required
            />
            {fieldErrors.orderNumber && (
              <p className="checkout-error">{fieldErrors.orderNumber}</p>
            )}
          </div>

          <div className="checkout-field">
            <label htmlFor="trk-contact">Registered email or mobile</label>
            <input
              id="trk-contact"
              type="text"
              value={contact}
              onChange={(e) => {
                setContact(e.target.value);
                clearError("contact");
              }}
              placeholder="Email or 10-digit mobile"
              aria-invalid={Boolean(fieldErrors.contact)}
              required
            />
            {fieldErrors.contact && (
              <p className="checkout-error">{fieldErrors.contact}</p>
            )}
          </div>
        </div>

        <button
          type="submit"
          className="button inner-primary-btn track-submit"
          disabled={loading}
        >
          {loading ? "Checking order…" : "Track Order"}
        </button>

        {error && (
          <p className="checkout-error track-msg" role="alert">
            {error}
          </p>
        )}

        {statusNote && (
          <p className="auth-status-note track-msg" role="status">
            {statusNote}
          </p>
        )}
      </form>

      <div className="track-result-box" aria-live="polite">
        <div className="track-meta-grid">
          <div>
            <span>AWB Number</span>
            <strong>{trackingResult?.awbNumber || "Pending verification"}</strong>
          </div>
          <div>
            <span>Courier Partner</span>
            <strong>{trackingResult?.courier || "Pending verification"}</strong>
          </div>
          <div>
            <span>Estimated Delivery</span>
            <strong>{trackingResult?.estimatedDelivery || "Pending verification"}</strong>
          </div>
        </div>

        <ol className="track-timeline" aria-label="Order delivery stages">
          {STAGES.map((stage, index) => {
            const isDone = activeStageIndex >= index;
            const isCurrent = activeStageIndex === index;
            return (
              <li
                key={stage}
                className={
                  isCurrent
                    ? "track-step is-current"
                    : isDone
                    ? "track-step is-done"
                    : "track-step"
                }
              >
                <span className="track-dot" aria-hidden="true" />
                <span className="track-stage-name">{stage}</span>
              </li>
            );
          })}
        </ol>

        {!trackingResult && !loading && (
          <p className="track-empty-note">
            Enter your order number and registered email or mobile above to view live
            shipment updates once shipping, WhatsApp, and email notifications are
            connected. Need help?{" "}
            <Link href="/pages/contact" className="text-link">
              Contact support
            </Link>
            .
          </p>
        )}
      </div>
    </div>
  );
}
