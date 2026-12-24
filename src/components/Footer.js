"use client";

import { useState } from "react";
import Link from "next/link";
import { site } from "@/data/site";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [newsletterNote, setNewsletterNote] = useState("");

  function handleNewsletterSubmit(e) {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setNewsletterNote("Enter a valid email address.");
      return;
    }
    setNewsletterNote(
      "Newsletter sign-up is being connected to our backend and is not active yet."
    );
  }

  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <img src="/images/logo.png" alt="MOREVA" width="544" height="120" loading="lazy" />
          <p>
            {site.company}
            <br />
            {site.address}
          </p>
          <p className="footer-fssai">FSSAI Lic. No. {site.fssai}</p>
          <div className="footer-contact-links">
            <a href={site.phoneHref}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92Z" />
              </svg>
              <span>{site.phone}</span>
            </a>
            <a href={`mailto:${site.email}`}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
              <span>{site.email}</span>
            </a>
          </div>
        </div>

        <nav aria-label="Shop">
          <h2>Shop</h2>
          <Link href="/products/moreva-moringa-powder-100g">Powder</Link>
          <Link href="/products/moreva-super-moringa-tablets-60">Tablets</Link>
          <Link href="/collections/products">All Products</Link>
        </nav>

        <nav aria-label="Company">
          <h2>Company</h2>
          <Link href="/pages/about-us">Our Story</Link>
          <Link href="/pages/information-corner">Journal</Link>
          <Link href="/pages/jivanti">Wholesale</Link>
        </nav>

        <nav aria-label="Support">
          <h2>Support</h2>
          <Link href="/pages/contact">Contact</Link>
          <Link href="/#faqs">FAQs</Link>
          <Link href="/track-order">Order Tracking</Link>
        </nav>

        <nav aria-label="Legal">
          <h2>Legal</h2>
          <Link href="/privacy-policy">Privacy</Link>
          <Link href="/terms-and-conditions">Terms</Link>
          <Link href="/shipping-policy">Shipping</Link>
          <Link href="/refund-policy">Returns</Link>
        </nav>

        <div className="footer-newsletter">
          <h2>Newsletter</h2>
          <p className="footer-news-copy">
            Join the MOREVA Journal for stories, recipes and updates.
          </p>
          <form onSubmit={handleNewsletterSubmit} noValidate aria-label="Newsletter signup">
            <div className="footer-news-field">
              <label htmlFor="footer-newsletter" className="skip">
                Email address
              </label>
              <input
                id="footer-newsletter"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (newsletterNote) setNewsletterNote("");
                }}
                placeholder="Email address"
                required
              />
              <button
                type="submit"
                className="footer-news-submit"
                aria-label="Subscribe to newsletter"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14" />
                  <path d="m13 6 6 6-6 6" />
                </svg>
              </button>
            </div>
            {newsletterNote && (
              <p className="footer-form-note" role="status">
                {newsletterNote}
              </p>
            )}
          </form>

          <a
            href={site.instagram}
            target="_blank"
            rel="noreferrer"
            className="footer-social-btn"
            aria-label="MOREVA on Instagram"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
            </svg>
          </a>
        </div>
      </div>

      <div className="wrap copyright">
        <p>
          © {new Date().getFullYear()} MOREVA · {site.company}. All rights reserved.
        </p>
        <p>
          Powered by{" "}
          <a
            href="https://www.bizleap.in/"
            target="_blank"
            rel="noopener noreferrer"
          >
            BizLeapINC
          </a>
        </p>
      </div>
    </footer>
  );
}
