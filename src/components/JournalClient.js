"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

export default function JournalClient({ articles = [], categories = [] }) {
  const [active, setActive] = useState("all");

  const availableCategories = useMemo(() => {
    const present = new Set(articles.map((a) => a.category));
    return [
      { key: "all", label: "All" },
      ...categories.filter((c) => present.has(c.key)),
    ];
  }, [articles, categories]);

  const visibleArticles = useMemo(() => {
    if (active === "all") return articles;
    return articles.filter((a) => a.category === active);
  }, [articles, active]);

  return (
    <>
      <div className="shop-filters" role="group" aria-label="Journal categories">
        {availableCategories.map((cat) => {
          const isActive = active === cat.key;
          return (
            <button
              key={cat.key}
              type="button"
              className={isActive ? "shop-filter is-active" : "shop-filter"}
              aria-pressed={isActive}
              onClick={() => setActive(cat.key)}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      <div className="journal-grid">
        {visibleArticles.map((article) => (
          <article key={article.slug} className="journal-item">
            <Link
              href={`/pages/information-corner/${article.slug}`}
              className="journal-thumb"
              tabIndex={-1}
              aria-hidden="true"
            >
              <img
                src={article.image.src}
                width={article.image.width}
                height={article.image.height}
                alt={article.image.alt}
                loading="lazy"
              />
            </Link>
            <div className="journal-meta">
              <span>{article.category}</span>
              <span>{article.readTime}</span>
            </div>
            <h2>
              <Link href={`/pages/information-corner/${article.slug}`}>
                {article.title}
              </Link>
            </h2>
            <p>{article.excerpt}</p>
            <Link
              href={`/pages/information-corner/${article.slug}`}
              className="text-link journal-read"
            >
              Read article →
            </Link>
          </article>
        ))}
      </div>
    </>
  );
}
