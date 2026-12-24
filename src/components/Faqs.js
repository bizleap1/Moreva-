"use client";

import { useState } from "react";
import { faqs as defaultFaqs } from "@/data/faqs";

export default function Faqs({ items = defaultFaqs }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="faqs">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const buttonId = `faq-btn-${index}`;
        const panelId = `faq-panel-${index}`;

        return (
          <div key={item.q} className={isOpen ? "faq-item is-open" : "faq-item"}>
            <h3 className="faq-heading">
              <button
                id={buttonId}
                type="button"
                className="faq-trigger"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? -1 : index)}
              >
                <span>{item.q}</span>
                <span className="faq-plus" aria-hidden="true" />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              aria-hidden={!isOpen}
              className="faq-panel"
            >
              <div className="faq-panel-inner">
                <p>{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
