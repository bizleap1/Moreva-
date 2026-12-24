import AuthForm from "@/components/AuthForm";
import AuthShell from "@/components/AuthShell";

export const metadata = {
  title: "Create Account",
  description: "Create a MOREVA customer account.",
  alternates: { canonical: "/register" },
};

export default function RegisterPage() {
  return (
    <AuthShell title="Create account" subtitle="Save your delivery details for faster checkout.">
      <AuthForm mode="register" />
    </AuthShell>
  );
}
