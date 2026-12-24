"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "./CartProvider";

const links = [
  ["Home", "/"],
  ["Shop", "/collections/products"],
  ["Our Story", "/pages/about-us"],
  ["Journal", "/pages/information-corner"],
  ["Wholesale", "/pages/jivanti"],
  ["Contact", "/pages/contact"],
];

function isLinkActive(pathname, href) {
  if (href === "/") return pathname === "/";
  if (href === "/collections/products") {
    return pathname === href || pathname.startsWith("/products/");
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Header() {
  const { count, setOpen } = useCart();
  const pathname = usePathname();
  const [clear, setClear] = useState(pathname === "/");
  // Prepared for authenticated session state; unauthenticated users route to /login.
  const accountHref = "/login";

  // See-through while the film is behind the menu, cream everywhere else.
  useEffect(() => {
    const story = document.querySelector(".story");
    if (!story) {
      setClear(false);
      return;
    }
    // See-through exactly while the film is behind the menu. Nothing else decides it, so the
    // menu can never turn cream over the hero.
    const stage = story.querySelector(".stage");
    const check = () => setClear((stage || story).getBoundingClientRect().bottom > 92);
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, [pathname]);

  return (
    <header className={clear ? "header is-clear" : "header"}>
      <div className="header-bar">
        <Link href="/" className="logo"><img src="/images/logo.png" alt="MOREVA home" width="544" height="120" /></Link>
        <nav className="nav" aria-label="Main">
          {links.map(([name, href]) => {
            const active = isLinkActive(pathname, href);
            return (
              <Link
                key={href}
                href={href}
                className={active ? "is-active" : undefined}
                aria-current={active ? "page" : undefined}
              >
                {name}
              </Link>
            );
          })}
        </nav>
        <div className="header-actions">
          <details className="menu">
            <summary>Menu</summary>
            <nav aria-label="Mobile">
              {links.map(([name, href]) => {
                const active = isLinkActive(pathname, href);
                return (
                  <Link
                    key={href}
                    href={href}
                    className={active ? "is-active" : undefined}
                    aria-current={active ? "page" : undefined}
                  >
                    {name}
                  </Link>
                );
              })}
            </nav>
          </details>
          <Link href={accountHref} className="account-button" aria-label="Account">
            <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="8" r="4" />
              <path d="M4.5 20a7.5 7.5 0 0 1 15 0" />
            </svg>
          </Link>
          <button className="cart-button" type="button" onClick={() => setOpen(true)} aria-label={`Open cart, ${count} ${count === 1 ? "item" : "items"}`}>
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5.5 8h13l1 12.5h-15z" />
              <path d="M8.75 10.5V7a3.25 3.25 0 0 1 6.5 0v3.5" />
            </svg>
            {count > 0 && <span>{count}</span>}
          </button>
        </div>
      </div>
    </header>
  );
}