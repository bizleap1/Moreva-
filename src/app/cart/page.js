import CartPageClient from "@/components/CartPageClient";

export const metadata = {
  title: "Your Cart",
  description: "Review your MOREVA cart items, update quantities, and proceed to checkout.",
  alternates: { canonical: "/cart" },
};

export default function CartPage() {
  return <CartPageClient />;
}
