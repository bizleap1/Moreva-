"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { site } from "@/data/site";

export default function BrandStory() {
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
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className={visible ? "pale story-band is-visible" : "pale story-band"}
      aria-labelledby="brand-story-heading"
    >
      <div className="wrap section">
        <div className="story-band-top">
          <div className="story-band-copy">
            <h2 id="brand-story-heading">Grown with Care. Made with Purpose.</h2>
            <p className="story-band-lead">
              From our own farm in Vidisha to your everyday routine.
            </p>
            <p className="story-band-note">
              Run by a mother and daughter{site.founders && `, ${site.founders}`}, every harvest is
              grown, solar-dried, and packed in our own unit.
            </p>
            <Link className="text-link story-band-link" href="/pages/about-us">
              <span>Our Story</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <figure className="story-band-portrait">
            <img
              src="/images/founders.webp"
              alt="The mother and daughter who run MOREVA, smiling together on their moringa farm"
              width="1148"
              height="862"
              loading="lazy"
            />
          </figure>
        </div>

        <div className="story-band-photos">
          <figure>
            <img
              src="/images/farm.webp"
              alt="The founders standing between rows of moringa trees on their farm in Vidisha"
              width="1788"
              height="1340"
              loading="lazy"
            />
            <figcaption>Our moringa farm in Vidisha, Madhya Pradesh.</figcaption>
          </figure>
          <figure>
            <img
              src="/images/dryer.webp"
              alt="Moringa leaves spread across the floor of the MOREVA solar tunnel dryer"
              width="1788"
              height="1340"
              loading="lazy"
            />
            <figcaption>Leaves drying in our solar tunnel dryer.</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
