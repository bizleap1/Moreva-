"use client";

import { useState } from "react";
import Link from "next/link";
import { rupees } from "@/data/products";
import OrderTrackingClient from "./OrderTrackingClient";

const SECTIONS = [
  { id: "overview", label: "Account Overview" },
  { id: "orders", label: "My Orders" },
  { id: "tracking", label: "Order Tracking" },
  { id: "addresses", label: "Saved Addresses" },
  { id: "profile", label: "Profile Settings" },
  { id: "password", label: "Password" },
];

export default function AccountPortal({
  user = null,
  orders = [],
  addresses = [],
  loading = false,
}) {
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const [actionNote, setActionNote] = useState("");

  function switchTab(id) {
    setActiveTab(id);
    setActionNote("");
  }

  if (loading) {
    return (
      <section className="wrap account-page">
        <div className="account-state" role="status">
          <h1>My Account</h1>
          <p>Loading your account details…</p>
        </div>
      </section>
    );
  }

  if (!user) {
    return (
      <section className="wrap account-page">
        <div className="account-unauth">
          <h1>My Account</h1>
          <p>
            Sign in to view your MOREVA orders, track shipments, and manage saved
            delivery addresses.
          </p>
          <div className="account-unauth-actions">
            <Link href="/login" className="button account-primary-btn">
              Sign In
            </Link>
            <Link href="/register" className="account-secondary-btn">
              Create Account
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const selectedOrder = orders.find((o) => o.id === selectedOrderId) || null;

  return (
    <section className="wrap account-page">
      <header className="account-head">
        <div>
          <h1>My Account</h1>
          <p>{user.email}</p>
        </div>
      </header>

      <div className="account-grid">
        <nav className="account-sidebar" aria-label="Account sections">
          {SECTIONS.map((sec) => (
            <button
              key={sec.id}
              type="button"
              className={activeTab === sec.id ? "account-nav-btn is-active" : "account-nav-btn"}
              aria-current={activeTab === sec.id ? "page" : undefined}
              onClick={() => switchTab(sec.id)}
            >
              {sec.label}
            </button>
          ))}
          <button
            type="button"
            className="account-nav-btn account-logout-btn"
            onClick={() =>
              setActionNote("Logout API (/api/auth/logout) is being connected.")
            }
          >
            Logout
          </button>
        </nav>

        <div className="account-content">
          {actionNote && (
            <p className="account-note" role="status">
              {actionNote}
            </p>
          )}

          {activeTab === "overview" && (
            <div className="account-panel">
              <h2>Account Overview</h2>
              <dl className="account-summary-list">
                <div>
                  <dt>Name</dt>
                  <dd>{user.name || "—"}</dd>
                </div>
                <div>
                  <dt>Email</dt>
                  <dd>{user.email || "—"}</dd>
                </div>
                <div>
                  <dt>Mobile</dt>
                  <dd>{user.phone || "—"}</dd>
                </div>
                <div>
                  <dt>Orders</dt>
                  <dd>{orders.length}</dd>
                </div>
              </dl>
            </div>
          )}

          {activeTab === "orders" && (
            <div className="account-panel">
              <h2>My Orders</h2>
              {orders.length === 0 ? (
                <div className="account-empty">
                  <p>You have not placed any orders yet.</p>
                  <Link href="/collections/products" className="text-link">
                    Explore MOREVA products
                  </Link>
                </div>
              ) : selectedOrder ? (
                <div className="account-order-detail">
                  <button
                    type="button"
                    className="text-link"
                    onClick={() => setSelectedOrderId(null)}
                  >
                    ← Back to orders
                  </button>
                  <h3>Order #{selectedOrder.number || selectedOrder.id}</h3>
                  <p>Status: {selectedOrder.status}</p>
                  <p>Total: {rupees(selectedOrder.total)}</p>
                </div>
              ) : (
                <ul className="account-order-list">
                  {orders.map((order) => (
                    <li key={order.id} className="account-order-row">
                      <div>
                        <strong>Order #{order.number || order.id}</strong>
                        <span>{order.createdAt}</span>
                      </div>
                      <div className="account-order-meta">
                        <span>{order.status}</span>
                        <strong>{rupees(order.total)}</strong>
                        <button
                          type="button"
                          className="text-link"
                          onClick={() => setSelectedOrderId(order.id)}
                        >
                          View details
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {activeTab === "tracking" && (
            <div className="account-panel">
              <h2>Order Tracking</h2>
              <OrderTrackingClient />
            </div>
          )}

          {activeTab === "addresses" && (
            <div className="account-panel">
              <h2>Saved Addresses</h2>
              {addresses.length === 0 ? (
                <p className="account-empty">No saved addresses yet.</p>
              ) : (
                <ul className="account-address-list">
                  {addresses.map((addr) => (
                    <li key={addr.id} className="account-address-item">
                      <strong>{addr.fullName}</strong>
                      <p>
                        {addr.houseNo}, {addr.street}
                        {addr.landmark ? `, ${addr.landmark}` : ""}
                        <br />
                        {addr.city}, {addr.state} — {addr.pinCode}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {activeTab === "profile" && (
            <div className="account-panel">
              <h2>Profile Settings</h2>
              <form
                className="account-inline-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  setActionNote(
                    "Profile update API (/api/account/profile) is being connected."
                  );
                }}
              >
                <div className="checkout-field">
                  <label htmlFor="acc-prof-name">Full name</label>
                  <input id="acc-prof-name" type="text" defaultValue={user.name || ""} />
                </div>
                <div className="checkout-field">
                  <label htmlFor="acc-prof-phone">Mobile number</label>
                  <input id="acc-prof-phone" type="tel" defaultValue={user.phone || ""} />
                </div>
                <button type="submit" className="button account-primary-btn">
                  Save Changes
                </button>
              </form>
            </div>
          )}

          {activeTab === "password" && (
            <div className="account-panel">
              <h2>Password</h2>
              <p className="account-empty">
                Password updates will be available once authentication APIs are connected.
              </p>
              <Link href="/reset-password" className="text-link">
                Go to reset password
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
