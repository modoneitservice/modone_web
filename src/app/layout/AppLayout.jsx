import { Suspense, useState } from "react";
import { Outlet } from "react-router-dom";
import PageLoader from "@/shared/components/PageLoader";
import Footer from "./Footer";
import Header from "./Header";
import Sidebar from "./Sidebar";
import "./layout.css";

/**
 * The dashboard shell: header + left navigation + body + footer.
 * Every protected page renders inside <Outlet />, so a new page never repeats this chrome.
 * The Suspense here keeps header/sidebar on screen while a lazy page chunk loads.
 */
export default function AppLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="app-shell">
      <Header onMenuClick={() => setMenuOpen((open) => !open)} />

      <div className="app-shell__body">
        <Sidebar open={menuOpen} onNavigate={closeMenu} />
        {menuOpen && <div className="app-shell__backdrop" onClick={closeMenu} aria-hidden="true" />}

        <div className="app-shell__main">
          <main className="app-shell__content">
            <Suspense fallback={<PageLoader inline />}>
              <Outlet />
            </Suspense>
          </main>
          <Footer />
        </div>
      </div>
    </div>
  );
}
