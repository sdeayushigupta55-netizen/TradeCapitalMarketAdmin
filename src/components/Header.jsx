import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Bell, ChevronDown, Globe, LogOut, Menu, Moon, Sun, User } from "lucide-react";
import { useTheme } from "../theme/ThemeContext";

export default function Header({ onMenuClick }) {
  const { mode, toggle } = useTheme();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, [open]);

  return (
    <header className="layout-header">
      <button
        type="button"
        className="layout-header-menu-btn"
        aria-label="Open menu"
        onClick={onMenuClick}
      >
        <Menu size={22} strokeWidth={2} className="layout-header-icon-fg" />
      </button>

      <div className="layout-header-spacer" />

      <div className="layout-header-actions" ref={wrapRef}>
        <button type="button" className="layout-header-icon-btn" aria-label="Notifications">
          <Bell size={22} strokeWidth={2} className="layout-header-icon-fg" />
        </button>
        <button
          type="button"
          className="layout-header-avatar"
          aria-expanded={open}
          aria-haspopup="menu"
          aria-label="Account menu"
          onClick={() => setOpen((v) => !v)}
        >
          <User size={18} strokeWidth={2} />
          <ChevronDown size={14} strokeWidth={2} className="layout-header-avatar-caret" />
        </button>

        {open && (
          <div className="user-menu-dropdown" role="menu">
            <div className="user-menu-head">
              <div className="user-menu-name">Ranjan Verma</div>
              <div className="user-menu-email">ranjan.verma@example.com</div>
            </div>
            <div className="user-menu-row" role="menuitem">
              <span className="user-menu-row-label">
                {mode === "light" ? <Sun size={18} strokeWidth={2} /> : <Moon size={18} strokeWidth={2} />}
                Theme
              </span>
              <button
                type="button"
                className={`theme-switch${mode === "dark" ? " is-on" : ""}`}
                aria-label={mode === "light" ? "Switch to dark theme" : "Switch to light theme"}
                onClick={() => toggle()}
              >
                <span className="theme-switch-knob" />
              </button>
            </div>
            <div className="user-menu-row user-menu-row-static" role="menuitem">
              <span className="user-menu-row-label">
                <Globe size={18} strokeWidth={2} />
                Language
              </span>
              <span className="user-menu-value">English</span>
            </div>
            <Link to="/profile" className="user-menu-link" role="menuitem" onClick={() => setOpen(false)}>
              My Profile
            </Link>
            <Link to="/dashboard" className="user-menu-link" role="menuitem" onClick={() => setOpen(false)}>
              My Accounts
            </Link>
            <Link to="/sign-in" className="user-menu-signout" role="menuitem" onClick={() => setOpen(false)}>
              <LogOut size={16} strokeWidth={2} />
              Sign Out
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
