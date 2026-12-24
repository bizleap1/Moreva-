import LegalPage from "@/components/LegalPage";
import { site } from "@/data/site";

export const metadata = {
  title: "Shipping Policy",
  description: "Shipping information for MOREVA orders across India.",
  alternates: { canonical: "/shipping-policy" },
};

export default function ShippingPolicyPage() {
  return (
    <LegalPage
      title="Shipping Policy"
      summary="Verified shipping details for MOREVA orders."
      sections={[
        {
          heading: "Verified Shipping Details",
          body: `Orders of ₹${site.freeShippingFrom} or more qualify for free shipping across India. Shipping is currently available within India only, pending international shipping approval.`,
        },
        {
          heading: "Additional Policy Details",
          body: "Detailed dispatch timelines and carrier terms are pending final client approval.",
        },
      ]}
    />
  );
}
