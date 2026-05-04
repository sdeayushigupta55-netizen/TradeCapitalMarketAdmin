import { NavLink } from "react-router-dom";
import {
  ArrowLeftRight,
  ChevronLeft,
  ChevronRight,
  Compass,
  Download,
  Handshake,
  HelpCircle,
  LayoutDashboard,
  User,
  Users,
  Wallet,
} from "lucide-react";
import logo from "../assets/logo.png";

const iconProps = { size: 20, strokeWidth: 1.75 };

const MAIN_NAV = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/discover", label: "Discover", icon: Compass },
  { to: "/funds", label: "Funds", icon: Wallet },
  { to: "/transactions", label: "Transactions", icon: ArrowLeftRight },
  { to: "/partnership", label: "Partnership", icon: Handshake },
  { to: "/social", label: "Social", icon: Users },
  { to: "/profile", label: "Profile", icon: User },
];

const SECONDARY_NAV = [
  { to: "/downloads", label: "Downloads", icon: Download },
  { to: "/help", label: "Help Center", icon: HelpCircle },
];

export default function Sidebar({ isOpen, onNavigate, collapsed, onToggleCollapsed }) {
  return (
    <aside
      className={`layout-sidebar${isOpen ? " is-open" : ""}${collapsed ? " layout-sidebar--collapsed" : ""}`}
      aria-label="Main navigation"
    >
      <div className="sidebar-brand-row">
        <img className="sidebar-logo" src={logo} alt="Trade Capital" />
        <button
          type="button"
          className="sidebar-collapse-btn"
          onClick={onToggleCollapsed}
          aria-expanded={!collapsed}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar to icons"}
        >
          {collapsed ? <ChevronRight size={20} strokeWidth={2} /> : <ChevronLeft size={20} strokeWidth={2} />}
        </button>
      </div>

      <nav className="sidebar-nav">
        {MAIN_NAV.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            title={item.label}
            className={({ isActive }) => `sidebar-nav-item${isActive ? " is-active" : ""}`}
            onClick={onNavigate}
          >
            <span className="sidebar-nav-icon">
              <item.icon {...iconProps} />
            </span>
            <span className="sidebar-label">{item.label}</span>
          </NavLink>
        ))}

        <div className="sidebar-section-title">Integration &amp; Help</div>
        {SECONDARY_NAV.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            title={item.label}
            className={({ isActive }) => `sidebar-nav-item${isActive ? " is-active" : ""}`}
            onClick={onNavigate}
          >
            <span className="sidebar-nav-icon">
              <item.icon {...iconProps} />
            </span>
            <span className="sidebar-label">{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
