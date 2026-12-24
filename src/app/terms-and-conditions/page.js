import LegalPage from "@/components/LegalPage";

export const metadata = {
  title: "Terms & Conditions",
  description: "Terms and Conditions for MOREVA by Sukrut Organic Agriculture Private Limited.",
  alternates: { canonical: "/terms-and-conditions" },
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      summary="Terms governing purchases and use of the MOREVA website."
      sections={[
        {
          heading: "Policy Status",
          body: "Full terms and conditions text is pending final client legal approval.",
        },
      ]}
    />
  );
}
