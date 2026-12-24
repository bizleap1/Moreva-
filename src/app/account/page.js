import AccountPortal from "@/components/AccountPortal";

export const metadata = {
  title: "My Account",
  description: "Manage your MOREVA orders, saved addresses, and profile.",
  alternates: { canonical: "/account" },
};

export default function AccountPage() {
  return <AccountPortal />;
}
