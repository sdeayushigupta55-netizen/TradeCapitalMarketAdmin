import { useState } from "react";
import { Link } from "react-router-dom";
import { Check, ChevronDown, Eye, EyeOff } from "lucide-react";
import logo from "../assets/logo.png";

const BENEFITS = [
  {
    title: "Spreads From 0.0 Pips and Transparent Execution",
    text: "Trade with competitive pricing and clear execution you can rely on during volatile sessions.",
  },
  {
    title: "Fund Security",
    text: "Client funds are held in segregated accounts with trusted banking partners.",
  },
  {
    title: "High Quality Customer Support",
    text: "Our trained team is here to help with onboarding, funding, and platform questions.",
  },
];

export default function CreateAccount() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="auth-split-page">
      <aside className="auth-split-aside" aria-label="Why trade with us">
        <h2 className="auth-split-heading">Forex. Oil. Gold. Stocks.</h2>
        {BENEFITS.map((b) => (
          <div key={b.title} className="auth-benefit">
            <div className="auth-benefit-icon">
              <Check size={16} strokeWidth={3} />
            </div>
            <div>
              <h3 className="auth-benefit-title">{b.title}</h3>
              <p className="auth-benefit-text">{b.text}</p>
            </div>
          </div>
        ))}
      </aside>

      <main className="auth-split-main">
        <div className="auth-form-wide">
          <div className="auth-logo-wrap">
            <img src={logo} alt="" className="auth-logo" />
          </div>
          <h1 className="auth-title auth-title--left" style={{ marginBottom: 6 }}>
            Create your account
          </h1>
          <p className="auth-subtitle auth-subtitle--left" style={{ marginBottom: 24 }}>
            Already have an account?{" "}
            <Link to="/sign-in" className="auth-link">
              Sign In
            </Link>
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
            }}
          >
            <div className="auth-inline-fields" style={{ marginBottom: 18 }}>
              <div>
                <label className="auth-label" htmlFor="first-name">
                  First Name
                </label>
                <input id="first-name" name="firstName" type="text" className="auth-input" placeholder="First Name" autoComplete="given-name" />
              </div>
              <div>
                <label className="auth-label" htmlFor="last-name">
                  Last Name
                </label>
                <input id="last-name" name="lastName" type="text" className="auth-input" placeholder="Last Name" autoComplete="family-name" />
              </div>
            </div>

            <label className="auth-label" htmlFor="reg-email">
              Email
            </label>
            <div className="auth-input-wrap">
              <input id="reg-email" name="email" type="email" className="auth-input" placeholder="Email" autoComplete="email" />
            </div>

            <label className="auth-label" htmlFor="reg-password">
              Password
            </label>
            <div className="auth-input-wrap">
              <input
                id="reg-password"
                name="password"
                type={showPassword ? "text" : "password"}
                className="auth-input auth-input--has-toggle"
                placeholder="Password"
                autoComplete="new-password"
              />
              <button
                type="button"
                className="auth-toggle-visibility"
                aria-label={showPassword ? "Hide password" : "Show password"}
                onClick={() => setShowPassword((v) => !v)}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
            <p className="auth-hint">Use 8 or more characters with a mix of letters, numbers &amp; symbols.</p>

            <label className="auth-label" htmlFor="country" style={{ marginTop: 18 }}>
              Country
            </label>
            <div className="auth-input-wrap" style={{ position: "relative" }}>
              <select id="country" name="country" className="auth-input" defaultValue="IN" style={{ appearance: "none", paddingRight: 40, cursor: "pointer" }}>
                <option value="IN">India</option>
                <option value="US">United States</option>
                <option value="GB">United Kingdom</option>
                <option value="AE">United Arab Emirates</option>
              </select>
              <span
                style={{
                  position: "absolute",
                  right: 12,
                  top: "50%",
                  transform: "translateY(-50%)",
                  pointerEvents: "none",
                  color: "var(--color-text-muted)",
                }}
              >
                <ChevronDown size={18} />
              </span>
            </div>

            <label className="auth-label" htmlFor="phone" style={{ marginTop: 18 }}>
              Phone Number
            </label>
            <div className="auth-phone-row">
              <div className="auth-phone-prefix">
                <select className="auth-input" defaultValue="+91" aria-label="Country code" style={{ cursor: "pointer" }}>
                  <option value="+91">+91</option>
                  <option value="+1">+1</option>
                  <option value="+44">+44</option>
                </select>
              </div>
              <div className="auth-input-wrap" style={{ flex: 1, marginBottom: 0 }}>
                <input id="phone" name="phone" type="tel" className="auth-input" placeholder="Phone Number" autoComplete="tel" />
              </div>
            </div>

            <label className="auth-checkbox-label" style={{ marginTop: 22, marginBottom: 22, alignItems: "flex-start" }}>
              <input type="checkbox" name="terms" required style={{ marginTop: 3 }} />
              <span>
                I agree to the{" "}
                <a href="#terms" className="auth-link" onClick={(e) => e.preventDefault()}>
                  Terms of Service
                </a>{" "}
                and{" "}
                <a href="#privacy" className="auth-link" onClick={(e) => e.preventDefault()}>
                  Privacy Policy
                </a>
                .
              </span>
            </label>

            <button type="submit" className="auth-submit">
              Submit
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}
