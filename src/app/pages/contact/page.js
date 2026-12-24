import ContactForm from "@/components/ContactForm";
import { site } from "@/data/site";

export const metadata = {
  title: "Let's Connect — Contact Us",
  description: "Call, email, or message MOREVA about an order, a product, or a wholesale enquiry.",
  alternates: { canonical: "/pages/contact" },
};

export default function Contact() {
  const whatsappHref = `https://wa.me/${site.phone.replace(/\D/g, "")}`;
  const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    site.address
  )}`;

  return (
    <section className="wrap inner-page">
      <header className="inner-head">
        <h1>Let&rsquo;s Connect</h1>
        <p className="lead">
          For help with an order, please keep your order number ready.
        </p>
      </header>

      <div className="b2b-grid">
        <div className="contact-details">
          <div className="contact-block">
            <h2>Direct Contact</h2>
            <ul className="contact-links">
              <li>
                <a href={site.phoneHref}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92Z" />
                  </svg>
                  <span>{site.phone}</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="m3 7 9 6 9-6" />
                  </svg>
                  <span>{site.email}</span>
                </a>
              </li>
              <li>
                <a href={whatsappHref} target="_blank" rel="noreferrer">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.55L4 20l1.1-4.3A8.5 8.5 0 1 1 21 11.5Z" />
                  </svg>
                  <span>WhatsApp Support</span>
                </a>
              </li>
            </ul>
          </div>

          <div className="contact-block">
            <h2>Address</h2>
            <p>
              {site.company}
              <br />
              {site.address}
            </p>
            <a
              href={mapsHref}
              target="_blank"
              rel="noreferrer"
              className="text-link contact-map-link"
            >
              View on Google Maps →
            </a>
          </div>
        </div>

        <div className="b2b-form-wrap">
          <h2>Send an Enquiry</h2>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
