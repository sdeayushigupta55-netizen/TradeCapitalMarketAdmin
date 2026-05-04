import { useState } from "react";
import { Link } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import logo from "../assets/logo.png";

export default function SignIn() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="auth-shell">
      <div className="auth-card">
        <div className="auth-logo-wrap">
          <img src={logo} alt="" className="auth-logo" />
        </div>
        <h1 className="auth-title">Sign In</h1>
        <p className="auth-subtitle">Get unlimited access and earn money.</p>

        <form
          onSubmit={(e) => {
            e.preventDefault();
          }}
        >
          <label className="auth-label" htmlFor="signin-email">
            Email
          </label>
          <div className="auth-input-wrap">
            <input id="signin-email" name="email" type="email" className="auth-input" placeholder="Email" autoComplete="email" />
          </div>

          <label className="auth-label" htmlFor="signin-password">
            Password
          </label>
          <div className="auth-input-wrap">
            <input
              id="signin-password"
              name="password"
              type={showPassword ? "text" : "password"}
              className="auth-input auth-input--has-toggle"
              placeholder="Password"
              autoComplete="current-password"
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

          <div className="auth-row-between">
            <label className="auth-checkbox-label">
              <input type="checkbox" name="remember" defaultChecked />
              Remember Me
            </label>
            <a href="#forgot" className="auth-link" onClick={(e) => e.preventDefault()}>
              Forgot Password ?
            </a>
          </div>

          <button type="submit" className="auth-submit">
            Sign In
          </button>
        </form>

        <p className="auth-footer-text">
          Not registered yet?{" "}
          <Link to="/create-account" className="auth-link">
            Create your account
          </Link>
        </p>
      </div>
    </div>
  );
}
