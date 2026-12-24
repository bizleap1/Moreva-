"use client";

import { useMemo, useState } from "react";
import ProductCard from "./ProductCard";

const CATEGORY_ORDER = [
  { key: "powder", label: "Powder" },
  { key: "tablets", label: "Tablets" },
  { key: "bundles", label: "Bundles" },
];

export default function ShopCatalog({ products = [] }) {
  const [activeCategory, setActiveCategory] = useState("all");

  const availableFilters = useMemo(() => {
    const present = new Set(products.map((p) => p.category).filter(Boolean));
    const cats = CATEGORY_ORDER.filter((c) => present.has(c.key));
    return [{ key: "all", label: "All Products" }, ...cats];
  }, [products]);

  const singles = useMemo(
    () => products.filter((p) => p.category !== "bundles"),
    [products]
  );

  const bundles = useMemo(
    () => products.filter((p) => p.category === "bundles"),
    [products]
  );

  const filteredProducts = useMemo(() => {
    if (activeCategory === "all") return products;
    return products.filter((p) => p.category === activeCategory);
  }, [products, activeCategory]);

  return (
    <>
      {availableFilters.length > 1 && (
        <div className="shop-filters" role="group" aria-label="Product categories">
          {availableFilters.map((filter) => {
            const isActive = activeCategory === filter.key;
            return (
              <button
                key={filter.key}
                type="button"
                className={isActive ? "shop-filter is-active" : "shop-filter"}
                aria-pressed={isActive}
                onClick={() => setActiveCategory(filter.key)}
              >
                {filter.label}
              </button>
            );
          })}
        </div>
      )}

      {activeCategory === "all" ? (
        <>
          {singles.length > 0 && (
            <div className="cards">
              {singles.map((product) => (
                <ProductCard key={product.handle} product={product} />
              ))}
            </div>
          )}
          {bundles.length > 0 && (
            <>
              <h2 className="sub-heading shop-sub-heading">Wellness Bundles</h2>
              <div className="cards">
                {bundles.map((product) => (
                  <ProductCard key={product.handle} product={product} />
                ))}
              </div>
            </>
          )}
        </>
      ) : (
        <div className="cards">
          {filteredProducts.map((product) => (
            <ProductCard key={product.handle} product={product} />
          ))}
        </div>
      )}
    </>
  );
}
