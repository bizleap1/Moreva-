"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { PACKS } from "@/data/products";

const rituals = [
  {
    title: "Mix. Blend. Enjoy.",
    description: "For smoothies and everyday meals.",
    href: "/products/moreva-moringa-powder-100g",
    cta: "Explore Powder",
    image: PACKS.pouch,
  },
  {
    title: "Simple. Convenient.",
    description: "For your on-the-go routine.",
    href: "/products/moreva-super-moringa-tablets-60",
    cta: "Explore Tablets",
    image: PACKS["tablets-60"],
  },
];

export default function RitualSection() {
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
      className={visible ? "pale ritual-section is-visible" : "pale ritual-section"}
      aria-labelledby="ritual-heading"
    >
      <div className="wrap section">
        <header className="sec-head ritual-head">
          <h2 id="ritual-heading">Find Your Daily Ritual</h2>
        </header>

        <div className="ritual-grid">
          {rituals.map((item, index) => (
            <article
              key={item.href}
              className="ritual-col"
              style={{ "--ritual-index": index }}
            >
              <Link
                href={item.href}
                className="ritual-media"
                tabIndex={-1}
                aria-hidden="true"
              >
                <img
                  src={item.image.src}
                  width={item.image.width}
                  height={item.image.height}
                  alt={item.image.alt}
                  loading="lazy"
                />
              </Link>
              <div className="ritual-copy">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <Link className="text-link ritual-link" href={item.href}>
                  <span>{item.cta}</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
