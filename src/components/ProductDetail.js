"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { PACKS, rupees } from "@/data/products";
import { site } from "@/data/site";
import AddToCart from "./AddToCart";
import { useCart } from "./CartProvider";

export default function ProductDetail({ product, variants = [] }) {
  const [activeHandle, setActiveHandle] = useState(product.handle);
  const [qty, setQty] = useState(1);
  const [activeImg, setActiveImg] = useState(0);
  const [hoverZoom, setHoverZoom] = useState(false);
  const [origin, setOrigin] = useState({ x: 50, y: 50 });
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewZoom, setPreviewZoom] = useState(false);
  const [openSection, setOpenSection] = useState(0);
  const [buyNowNote, setBuyNowNote] = useState("");
  const previewDialog = useRef(null);
  const router = useRouter();
  const { add } = useCart();

  const activeProduct = useMemo(
    () => variants.find((v) => v.handle === activeHandle) || product,
    [variants, activeHandle, product]
  );

  const gallery = useMemo(() => {
    const seen = new Set();
    const items = [];
    for (const key of activeProduct.packs) {
      if (!seen.has(key) && PACKS[key]) {
        seen.add(key);
        items.push({
          key,
          src: PACKS[key].src,
          width: PACKS[key].width,
          height: PACKS[key].height,
          alt: PACKS[key].alt,
          isPack: true,
        });
      }
    }
    if (activeProduct.packs.includes("pouch")) {
      items.push({
        key: "powder-bowl",
        src: "/images/powder-bowl.webp",
        width: 860,
        height: 862,
        alt: "Freshly milled green moringa leaf powder in a wooden bowl",
        isPack: false,
      });
    }
    return items;
  }, [activeProduct]);

  const currentSlide = gallery[activeImg] || gallery[0];

  useEffect(() => {
    const dialog = previewDialog.current;
    if (!dialog) return;
    if (previewOpen && !dialog.open) {
      dialog.showModal();
    } else if (!previewOpen && dialog.open) {
      dialog.close();
    }
  }, [previewOpen]);

  const details = [
    {
      title: "Product Details",
      content: `${activeProduct.name} — ${activeProduct.size}. Grown, solar-dried, and packed by ${site.company}, ${site.address}. FSSAI Lic. No. ${site.fssai}.`,
    },
    {
      title: "Ingredients",
      content: activeProduct.ingredients,
    },
    {
      title: "How to Use",
      content: activeProduct.use,
    },
    {
      title: "Storage",
      content:
        "Keep the pouch or bottle tightly closed in a cool, dry place away from direct sunlight.",
    },
    {
      title: "Shipping & Returns",
      content: `Orders ship within 24 to 48 hours on business days across India. Shipping is free from ₹${site.freeShippingFrom}. For order support or returns, email ${site.email} or call ${site.phone} with your order number.`,
    },
  ];

  function selectVariant(v) {
    setActiveHandle(v.handle);
    setActiveImg(0);
    setHoverZoom(false);
    setPreviewZoom(false);
    setBuyNowNote("");
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", `/products/${v.handle}`);
    }
  }

  function handlePointerMove(e) {
    if (typeof window !== "undefined" && !window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    setOrigin({ x, y });
  }

  function handleMouseEnter() {
    if (typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      setHoverZoom(true);
    }
  }

  function handleMouseLeave() {
    setHoverZoom(false);
    setOrigin({ x: 50, y: 50 });
  }

  function openPreview() {
    setPreviewZoom(false);
    setPreviewOpen(true);
  }

  function closePreview() {
    setPreviewOpen(false);
    setPreviewZoom(false);
  }

  function handleBuyNow() {
    add(activeProduct.handle, qty, { openDrawer: false });
    router.push("/checkout");
  }

  return (
    <div className="wrap pdp-wrap">
      <nav className="pdp-breadcrumb" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/collections/products">Shop</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{activeProduct.name}</span>
      </nav>

      <div className="pdp-grid">
        <div className="pdp-gallery">
          <div className="pdp-gallery-stage">
            <div
              className={hoverZoom ? "pdp-main-frame is-zoomed" : "pdp-main-frame"}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              onMouseMove={handlePointerMove}
            >
              <Image
                src={currentSlide.src}
                width={currentSlide.width}
                height={currentSlide.height}
                sizes="(max-width: 799px) 92vw, 520px"
                alt={currentSlide.alt}
                priority
                className={currentSlide.isPack ? "pdp-img-pack" : "pdp-img-cover"}
                style={{ transformOrigin: `${origin.x}% ${origin.y}%` }}
                onClick={openPreview}
              />
              <button
                type="button"
                className="pdp-zoom-btn"
                aria-label="Open full-screen image preview"
                onClick={openPreview}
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
                  <circle cx="11" cy="11" r="6.5" />
                  <path d="m16 16 4.5 4.5" />
                  <path d="M11 8.5v5M8.5 11h5" />
                </svg>
              </button>
            </div>

            {gallery.length > 1 && (
              <div className="pdp-thumbs" role="group" aria-label="Product images">
                {gallery.map((item, idx) => (
                  <button
                    key={item.key}
                    type="button"
                    className={idx === activeImg ? "pdp-thumb is-active" : "pdp-thumb"}
                    aria-pressed={idx === activeImg}
                    aria-label={`View ${item.alt}`}
                    onClick={() => {
                      setActiveImg(idx);
                      setHoverZoom(false);
                    }}
                  >
                    <Image
                      src={item.src}
                      width={item.width}
                      height={item.height}
                      sizes="64px"
                      alt=""
                      loading="lazy"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="pdp-info">
          <h1>{activeProduct.name}</h1>
          <div className="pdp-meta-row">
            <strong className="pdp-price">{rupees(activeProduct.price)}</strong>
            <span className="pdp-size">{activeProduct.size}</span>
          </div>
          <p className="pdp-desc">{activeProduct.line}</p>

          <div className="pdp-variants">
            <span className="pdp-label">Pack size</span>
            <div className="pdp-variant-list" role="group" aria-label="Pack size">
              {variants.map((v) => {
                const isSelected = v.handle === activeProduct.handle;
                return (
                  <button
                    key={v.handle}
                    type="button"
                    className={isSelected ? "pdp-variant is-active" : "pdp-variant"}
                    aria-pressed={isSelected}
                    onClick={() => selectVariant(v)}
                  >
                    {v.size}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pdp-qty-row">
            <span className="pdp-label">Quantity</span>
            <div className="qty">
              <button
                type="button"
                aria-label="Decrease quantity"
                disabled={qty === 1}
                onClick={() => setQty((q) => Math.max(1, q - 1))}
              >
                −
              </button>
              <span aria-live="polite">{qty}</span>
              <button
                type="button"
                aria-label="Increase quantity"
                disabled={qty === 20}
                onClick={() => setQty((q) => Math.min(20, q + 1))}
              >
                +
              </button>
            </div>
          </div>

          <div className="pdp-actions">
            <AddToCart product={activeProduct} qty={qty} showIcon />
            <button
              type="button"
              className="pdp-buy-now"
              data-checkout-route="/checkout"
              onClick={handleBuyNow}
            >
              Buy Now
            </button>
          </div>
          {buyNowNote && (
            <p className="pdp-checkout-note" role="status">
              {buyNowNote}
            </p>
          )}

          <div className="pdp-accordions">
            {details.map((sec, idx) => {
              const isOpen = openSection === idx;
              const btnId = `pdp-acc-btn-${idx}`;
              const panelId = `pdp-acc-panel-${idx}`;
              return (
                <div key={sec.title} className={isOpen ? "faq-item is-open" : "faq-item"}>
                  <h2 className="faq-heading">
                    <button
                      id={btnId}
                      type="button"
                      className="faq-trigger"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenSection(isOpen ? -1 : idx)}
                    >
                      <span>{sec.title}</span>
                      <span className="faq-plus" aria-hidden="true" />
                    </button>
                  </h2>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={btnId}
                    aria-hidden={!isOpen}
                    className="faq-panel"
                  >
                    <div className="faq-panel-inner">
                      <p>{sec.content}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <dialog
        ref={previewDialog}
        className="pdp-lightbox"
        aria-label={`Image preview: ${currentSlide.alt}`}
        onClose={closePreview}
        onClick={(e) => {
          if (e.target === previewDialog.current) closePreview();
        }}
      >
        <div className="pdp-lightbox-bar">
          <span className="pdp-lightbox-hint">
            {previewZoom ? "Tap image to reset" : "Tap or pinch to zoom"}
          </span>
          <button
            type="button"
            className="pdp-lightbox-close"
            aria-label="Close preview"
            onClick={closePreview}
          >
            Close
          </button>
        </div>
        <div className={previewZoom ? "pdp-lightbox-stage is-zoomed" : "pdp-lightbox-stage"}>
          <img
            src={currentSlide.src}
            width={currentSlide.width}
            height={currentSlide.height}
            alt={currentSlide.alt}
            onClick={() => setPreviewZoom((z) => !z)}
          />
        </div>
      </dialog>
    </div>
  );
}
