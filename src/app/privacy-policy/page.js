import LegalPage from "@/components/LegalPage";

export const metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for MOREVA by Sukrut Organic Agriculture Private Limited.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      summary="How MOREVA handles customer contact and order information."
      sections={[
        {
          heading: "Policy Status",
          body: "Full privacy policy text is pending final client legal approval. No sensitive customer data or passwords are stored in browser localStorage.",
        },
      ]}
    />
  );
}
