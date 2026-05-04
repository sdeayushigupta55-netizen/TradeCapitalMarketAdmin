import { useCallback, useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import FabChat from "../components/FabChat";

const MOBILE_MAX = 900;

export default function DashboardLayout() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const { pathname } = useLocation();

  const closeMobileNav = useCallback(() => setMobileNavOpen(false), []);
  const toggleSidebarCollapsed = useCallback(() => setSidebarCollapsed((c) => !c), []);

  useEffect(() => {
    setMobileNavOpen(false);
  }, [pathname]);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 900px)");
    const onChange = () => {
      if (mq.matches) setSidebarCollapsed(false);
    };
    onChange();
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia(`(min-width: ${MOBILE_MAX + 1}px)`);
    const onChange = () => {
      if (mq.matches) setMobileNavOpen(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <div className="layout-root">
      {mobileNavOpen && (
        <button
          type="button"
          className="layout-sidebar-backdrop"
          aria-label="Close menu"
          onClick={closeMobileNav}
        />
      )}
      <Sidebar
        isOpen={mobileNavOpen}
        onNavigate={closeMobileNav}
        collapsed={sidebarCollapsed}
        onToggleCollapsed={toggleSidebarCollapsed}
      />
      <div className="layout-main">
        <Header onMenuClick={() => setMobileNavOpen((o) => !o)} />
        <main className="layout-content">
          <Outlet />
        </main>
        <FabChat />
      </div>
    </div>
  );
}
