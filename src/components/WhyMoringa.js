"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

const highlights = [
  "100% Moringa oleifera leaf",
  "Nothing added or blended",
  "Solar-dried on the farm and finely milled",
];

export default function WhyMoringa() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      typeof IntersectionObserver === "undefined"
    ) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className={visible ? "wrap section why-section is-visible" : "wrap section why-section"}
      aria-labelledby="why-moringa-heading"
    >
      <div className="why-grid">
        <div className="why-media">
          <img
            src="/images/powder-bowl.webp"
            alt="Freshly milled green moringa leaf powder in a wooden bowl beside a moringa sprig"
            width="860"
            height="862"
            loading="lazy"
          />
        </div>

        <div className="why-content">
          <h2 id="why-moringa-heading">Rooted in Nature.</h2>
          <p className="why-lead">Plant-based nutrition for everyday living.</p>

          <ul className="why-list">
            {highlights.map((item) => (
              <li key={item}>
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
                  <path d="M5 12.5 9.5 17 19 7.5" />
                </svg>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <Link className="text-link why-link" href="/pages/information-corner">
            <span>Discover Moringa</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
