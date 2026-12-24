import WholesaleForm from "@/components/WholesaleForm";
import { site } from "@/data/site";

export const metadata = {
  title: "Grow with Moreva — Wholesale",
  description:
    "B2B wholesale and bulk botanical enquiries for Jivanti (Leptadenia reticulata) and Moringa from Sukrut Organic Agriculture.",
  alternates: { canonical: "/pages/jivanti" },
};

export default function Jivanti() {
  return (
    <section className="wrap inner-page">
      <header className="inner-head">
        <h1>Grow with Moreva</h1>
        <p className="lead">
          Bulk botanical supply and B2B partnerships by {site.company}.
        </p>
      </header>

      <div className="b2b-grid">
        <div className="b2b-info">
          <div className="b2b-block">
            <h2>Bulk Botanicals &amp; Supply</h2>
            <p>
              We supply <i>Jivanti (Leptadenia reticulata)</i> and farm-grown{" "}
              <i>Moringa oleifera</i> to businesses for further processing, formulation,
              or retail.
            </p>
          </div>

          <div className="b2b-block">
            <h2>How Enquiries Work</h2>
            <p>
              Share your required products, form, estimated quantity, and delivery
              location. Our team will respond with current availability and a tailored
              quote.
            </p>
          </div>

          <div className="b2b-direct">
            <p>Direct B2B desk</p>
            <a href={`mailto:${site.email}?subject=Wholesale%20Enquiry`}>{site.email}</a>
            <a href={site.phoneHref}>{site.phone}</a>
            <p className="b2b-fssai">FSSAI Lic. No. {site.fssai}</p>
          </div>
        </div>

        <div className="b2b-form-wrap">
          <h2>Wholesale Enquiry</h2>
          <WholesaleForm />
        </div>
      </div>
    </section>
  );
}
