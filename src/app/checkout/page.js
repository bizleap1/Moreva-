import CheckoutClient from "@/components/CheckoutClient";

export const metadata = {
  title: "Checkout",
  description: "Complete your MOREVA delivery details.",
  alternates: { canonical: "/checkout" },
};

export default function CheckoutPage() {
  return <CheckoutClient />;
}
