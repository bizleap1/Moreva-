import AuthForm from "@/components/AuthForm";
import AuthShell from "@/components/AuthShell";

export const metadata = {
  title: "Sign In",
  description: "Sign in to your MOREVA customer account.",
  alternates: { canonical: "/login" },
};

export default function LoginPage() {
  return (
    <AuthShell title="Sign in" subtitle="Access your MOREVA orders and saved addresses.">
      <AuthForm mode="login" />
    </AuthShell>
  );
}
