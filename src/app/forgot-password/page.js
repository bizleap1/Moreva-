import AuthForm from "@/components/AuthForm";
import AuthShell from "@/components/AuthShell";

export const metadata = {
  title: "Forgot Password",
  description: "Request a password reset link for your MOREVA account.",
  alternates: { canonical: "/forgot-password" },
};

export default function ForgotPasswordPage() {
  return (
    <AuthShell
      title="Forgot password"
      subtitle="Enter your email address and we will send reset instructions once connected."
    >
      <AuthForm mode="forgot" />
    </AuthShell>
  );
}
