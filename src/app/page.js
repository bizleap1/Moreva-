import BrandStory from "@/components/BrandStory";
import Faqs from "@/components/Faqs";
import Intro from "@/components/Intro";
import ProductCollection from "@/components/ProductCollection";
import ReviewsSection from "@/components/ReviewsSection";
import RitualSection from "@/components/RitualSection";
import Story from "@/components/Story";
import TrustStrip from "@/components/TrustStrip";
import WhyMoringa from "@/components/WhyMoringa";
import { faqs } from "@/data/faqs";
import { products } from "@/data/products";
import { reviews } from "@/data/reviews";
import { site } from "@/data/site";

export const metadata = { alternates: { canonical: "/" } };

export default function Home() {
  const faqData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  const singles = products.filter((p) => p.type === "single");
  const bundles = products.filter((p) => p.type === "bundle");

  return (
    <>
      <Intro />
      <Story />

      <TrustStrip />

      <div className="home-flow">
        <ProductCollection singles={singles} bundles={bundles} />

        <RitualSection />

        <WhyMoringa />

        <BrandStory />

        <ReviewsSection data={reviews} />

        <section className="wrap section faq-section" id="faqs">
          <div className="faq-layout">
            <h2>Frequently Asked Questions</h2>
            <Faqs items={faqs} />
            <div className="faq-support">
              <img
                className="faq-sprig"
                src="/images/sprig.webp"
                alt=""
                width="140"
                height="208"
                aria-hidden="true"
                loading="lazy"
              />
              <h3>Still have questions?</h3>
              <p>We&rsquo;re here to help.</p>
              <div className="faq-support-actions">
                <a
                  className="faq-support-btn"
                  href={`https://wa.me/${site.phone.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.55L4 20l1.1-4.3A8.5 8.5 0 1 1 21 11.5Z" />
                  </svg>
                  <span>WhatsApp</span>
                </a>
                <a className="faq-support-btn" href={`mailto:${site.email}`}>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="m3 7 9 6 9-6" />
                  </svg>
                  <span>Email</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData) }}
      />
    </>
  );
}
