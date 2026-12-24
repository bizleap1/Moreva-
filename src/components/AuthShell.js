import Link from "next/link";

export default function AuthShell({ title, subtitle, children }) {
  return (
    <section className="wrap auth-page">
      <div className="auth-card">
        <div className="auth-head">
          <img
            className="auth-sprig"
            src="/images/sprig.webp"
            alt=""
            width="64"
            height="95"
            aria-hidden="true"
          />
          <h1>{title}</h1>
          {subtitle && <p className="auth-subtitle">{subtitle}</p>}
        </div>
        {children}
        <p className="auth-back">
          <Link href="/" className="text-link">
            Return to MOREVA
          </Link>
        </p>
      </div>
    </section>
  );
}
