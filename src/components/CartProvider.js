"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { getProduct } from "@/data/products";

const CartContext = createContext(null);
const KEY = "moreva-cart";
const MAX_QTY = 20;

export const useCart = () => useContext(CartContext);

function clampQty(qty) {
  const n = Math.floor(Number(qty));
  if (!Number.isFinite(n) || n < 1) return 0;
  return Math.min(MAX_QTY, n);
}

function normalizeItems(raw) {
  if (!Array.isArray(raw)) return [];
  const merged = new Map();
  for (const entry of raw) {
    if (!entry || typeof entry.handle !== "string" || !getProduct(entry.handle)) continue;
    const q = clampQty(entry.qty);
    if (q < 1) continue;
    merged.set(entry.handle, Math.min(MAX_QTY, (merged.get(entry.handle) || 0) + q));
  }
  return Array.from(merged, ([handle, qty]) => ({ handle, qty }));
}

export default function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) || "[]");
      setItems(normalizeItems(saved));
    } catch {}
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(items));
    } catch {}
  }, [items, loaded]);

  const add = useCallback((handle, qty = 1, options = {}) => {
    const { openDrawer = true } = options;
    if (!getProduct(handle)) return;
    const addQty = clampQty(qty);
    if (addQty < 1) return;

    setItems((now) =>
      now.some((i) => i.handle === handle)
        ? now.map((i) =>
            i.handle === handle ? { ...i, qty: Math.min(MAX_QTY, i.qty + addQty) } : i
          )
        : [...now, { handle, qty: addQty }]
    );
    if (openDrawer) setOpen(true);
  }, []);

  const setQty = useCallback((handle, qty) => {
    const nextQty = clampQty(qty);
    setItems((now) =>
      nextQty < 1
        ? now.filter((i) => i.handle !== handle)
        : now.map((i) => (i.handle === handle ? { ...i, qty: nextQty } : i))
    );
  }, []);

  const value = useMemo(() => {
    const lines = items
      .map((i) => ({ ...i, product: getProduct(i.handle) }))
      .filter((l) => Boolean(l.product));
    return {
      lines,
      loaded,
      add,
      setQty,
      open,
      setOpen,
      count: lines.reduce((n, l) => n + l.qty, 0),
      total: lines.reduce((n, l) => n + l.qty * l.product.price, 0),
    };
  }, [items, loaded, add, setQty, open]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
