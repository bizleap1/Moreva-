"use client";

import { useState } from "react";
import Link from "next/link";

function EyeIcon({ open }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {open ? (
        <>
          <path d="M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.5 6.5-10 6.5S2 12 2 12Z" />
          <circle cx="12" cy="12" r="3" />
        </>
      ) : (
        <>
          <path d="M3 3l18 18" />
          <path d="M10.6 10.6a3 3 0 0 0 4.2 4.2" />
          <path d="M9.9 5.2A10.4 10.4 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.3 4.3" />
          <path d="M6.6 6.6A17 17 0 0 0 2 12s3.5 7 10 7a10.4 10.4 0 0 0 4-.8" />
        </>
      )}
    </svg>
  );
}

export default function AuthForm({ mode }) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [consent, setConsent] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors] = useState({});
  const [statusNote, setStatusNote] = useState("");

  function clearError(key) {
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
    if (statusNote) setStatusNote("");
  }

  function handleSubmit(e) {
    e.preventDefault();
    const nextErrors = {};

    if (mode === "register" && !fullName.trim()) {
      nextErrors.fullName = "Enter your full name.";
    }
    if (mode !== "reset" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Enter a valid email address.";
    }
    if (mode === "register") {
      const digits = phone.replace(/\D/g, "").replace(/^91(?=\d{10}$)/, "");
      if (!/^[6-9]\d{9}$/.test(digits)) {
        nextErrors.phone = "Enter a valid 10-digit Indian mobile number.";
      }
    }
    if (mode === "login" && !password) {
      nextErrors.password = "Enter your password.";
    }
    if ((mode === "register" || mode === "reset") && password.length < 8) {
      nextErrors.password = "Password must be at least 8 characters.";
    }
    if ((mode === "register" || mode === "reset") && confirmPassword !== password) {
      nextErrors.confirmPassword = "Passwords do not match.";
    }
    if (mode === "register" && !consent) {
      nextErrors.consent = "Please accept the Terms and Privacy Policy.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const messages = {
      login: "Authentication API (/api/auth/login) is being connected. Sign-in is not active yet.",
      register: "Registration API (/api/auth/register) is being connected. Account creation is not active yet.",
      forgot: "Password reset API (/api/auth/forgot-password) is being connected.",
      reset: "Password update API (/api/auth/reset-password) is being connected.",
    };
    setStatusNote(messages[mode]);
  }

  return (
    <form className="auth-form" onSubmit={handleSubmit} noValidate>
      {mode === "register" && (
        <div className="checkout-field">
          <label htmlFor="auth-name">Full name</label>
          <input
            id="auth-name"
            type="text"
            autoComplete="name"
            value={fullName}
            onChange={(e) => {
              setFullName(e.target.value);
              clearError("fullName");
            }}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "auth-err-name" : undefined}
            required
          />
          {errors.fullName && (
            <p id="auth-err-name" className="checkout-error">
              {errors.fullName}
            </p>
          )}
        </div>
      )}

      {mode !== "reset" && (
        <div className="checkout-field">
          <label htmlFor="auth-email">Email address</label>
          <input
            id="auth-email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              clearError("email");
            }}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "auth-err-email" : undefined}
            required
          />
          {errors.email && (
            <p id="auth-err-email" className="checkout-error">
              {errors.email}
            </p>
          )}
        </div>
      )}

      {mode === "register" && (
        <div className="checkout-field">
          <label htmlFor="auth-phone">Mobile number</label>
          <input
            id="auth-phone"
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
            placeholder="10-digit mobile"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              clearError("phone");
            }}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "auth-err-phone" : undefined}
            required
          />
          {errors.phone && (
            <p id="auth-err-phone" className="checkout-error">
              {errors.phone}
            </p>
          )}
        </div>
      )}

      {(mode === "login" || mode === "register" || mode === "reset") && (
        <div className="checkout-field">
          <div className="auth-label-row">
            <label htmlFor="auth-password">
              {mode === "reset" ? "New password" : "Password"}
            </label>
            {mode === "login" && (
              <Link href="/forgot-password" className="auth-inline-link">
                Forgot password?
              </Link>
            )}
          </div>
          <div className="auth-password-wrap">
            <input
              id="auth-password"
              type={showPass ? "text" : "password"}
              autoComplete={mode === "login" ? "current-password" : "new-password"}
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                clearError("password");
              }}
              aria-invalid={Boolean(errors.password)}
              aria-describedby={errors.password ? "auth-err-pass" : undefined}
              required
            />
            <button
              type="button"
              className="auth-eye-btn"
              aria-label={showPass ? "Hide password" : "Show password"}
              aria-pressed={showPass}
              onClick={() => setShowPass((v) => !v)}
            >
              <EyeIcon open={showPass} />
            </button>
          </div>
          {errors.password && (
            <p id="auth-err-pass" className="checkout-error">
              {errors.password}
            </p>
          )}
        </div>
      )}

      {(mode === "register" || mode === "reset") && (
        <div className="checkout-field">
          <label htmlFor="auth-confirm">Confirm password</label>
          <div className="auth-password-wrap">
            <input
              id="auth-confirm"
              type={showConfirm ? "text" : "password"}
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(e) => {
                setConfirmPassword(e.target.value);
                clearError("confirmPassword");
              }}
              aria-invalid={Boolean(errors.confirmPassword)}
              aria-describedby={errors.confirmPassword ? "auth-err-confirm" : undefined}
              required
            />
            <button
              type="button"
              className="auth-eye-btn"
              aria-label={showConfirm ? "Hide password" : "Show password"}
              aria-pressed={showConfirm}
              onClick={() => setShowConfirm((v) => !v)}
            >
              <EyeIcon open={showConfirm} />
            </button>
          </div>
          {errors.confirmPassword && (
            <p id="auth-err-confirm" className="checkout-error">
              {errors.confirmPassword}
            </p>
          )}
        </div>
      )}

      {mode === "register" && (
        <div className="checkout-field">
          <label className="checkout-checkbox">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => {
                setConsent(e.target.checked);
                clearError("consent");
              }}
            />
            <span>
              I agree to the{" "}
              <Link href="/terms-and-conditions">
                Terms &amp; Conditions
              </Link>{" "}
              and{" "}
              <Link href="/privacy-policy">
                Privacy Policy
              </Link>
              .
            </span>
          </label>
          {errors.consent && <p className="checkout-error">{errors.consent}</p>}
        </div>
      )}

      <button type="submit" className="button auth-submit-btn">
        {mode === "login" && "Sign In"}
        {mode === "register" && "Create Account"}
        {mode === "forgot" && "Send Reset Link"}
        {mode === "reset" && "Update Password"}
      </button>

      {statusNote && (
        <p className="auth-status-note" role="status">
          {statusNote}
        </p>
      )}

      <div className="auth-switch">
        {mode === "login" && (
          <p>
            New to MOREVA? <Link href="/register">Create account</Link>
          </p>
        )}
        {mode === "register" && (
          <p>
            Already have an account? <Link href="/login">Sign in</Link>
          </p>
        )}
        {(mode === "forgot" || mode === "reset") && (
          <p>
            Remembered your password? <Link href="/login">Back to sign in</Link>
          </p>
        )}
      </div>
    </form>
  );
}
