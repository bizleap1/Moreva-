import LegalPage from "@/components/LegalPage";

export const metadata = {
  title: "Refund Policy",
  description: "Refund and return policy for MOREVA orders.",
  alternates: { canonical: "/refund-policy" },
};

export default function RefundPolicyPage() {
  return (
    <LegalPage
      title="Refund Policy"
      summary="Return and refund guidelines for MOREVA orders."
      sections={[
        {
          heading: "Policy Status",
          body: "Full return eligibility windows and refund policy text are pending final client legal approval. For help with an existing order, please contact us with your order number.",
        },
      ]}
    />
  );
}
