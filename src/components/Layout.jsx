import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { THEORY_ROUTES, LAB_ROUTES } from '../data/routes';

const PRIMARY_NAV = [
  { label: 'About Me', to: '/about-me', aliases: ['/', '/about', '/about-me'] },
  { label: 'Overview', to: '/overview', aliases: ['/overview', '/subject-overview'] },
  { label: 'Theory', to: '/theory', prefix: '/theory' },
  { label: 'Lab', to: '/lab', prefix: '/lab' },
];

export default function Layout({ children }) {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    const handleResize = () => {
      if (window.innerWidth > 520) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [menuOpen]);

  const isNavItemActive = (item, routerIsActive) => {
    if (item.aliases) {
      return item.aliases.includes(location.pathname);
    }
    if (item.prefix) {
      return location.pathname === item.prefix || location.pathname.startsWith(`${item.prefix}/`);
    }
    return routerIsActive;
  };

  return (
    <div className="app-shell">
      <header className="top-navbar">
        <div className="navbar-main">
          <Link to="/about-me" className="navbar-brand">
            <span className="brand-mark" aria-hidden="true" />
            <span className="brand-text">
              <span className="brand-name">J Anupama</span>
              <span className="brand-divider" aria-hidden="true">·</span>
              <span className="brand-subtitle">DAA Portfolio</span>
            </span>
          </Link>

          <nav className="navbar-primary-links" aria-label="Main navigation">
            {PRIMARY_NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `nav-tab ${isNavItemActive(item, isActive) ? 'active' : ''}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="portfolio-mobile-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
          </button>
        </div>

        {menuOpen && (
          <nav
            id="portfolio-mobile-drawer"
            className="mobile-drawer"
            aria-label="Mobile navigation"
          >
            <div className="mobile-group">
              <div className="mobile-group-title">Pages</div>
              <div className="mobile-links-col">
                {PRIMARY_NAV.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      `mobile-link ${isNavItemActive(item, isActive) ? 'active' : ''}`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </div>
            </div>

            <div className="mobile-group">
              <div className="mobile-group-title">Theory Topics ({THEORY_ROUTES.length})</div>
              <div className="mobile-chips">
                {THEORY_ROUTES.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) => `mobile-chip ${isActive ? 'active' : ''}`}
                  >
                    {item.shortTitle}
                  </NavLink>
                ))}
              </div>
            </div>

            <div className="mobile-group">
              <div className="mobile-group-title">Lab Implementations ({LAB_ROUTES.length})</div>
              <div className="mobile-chips">
                {LAB_ROUTES.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) => `mobile-chip ${isActive ? 'active' : ''}`}
                  >
                    {item.shortTitle}
                  </NavLink>
                ))}
              </div>
            </div>
          </nav>
        )}
      </header>

      <main className="main-area">{children}</main>

      <footer className="site-footer">
        <div className="site-footer-inner">
          <p className="site-footer-text">
            <strong>J Anupama</strong> · Design and Analysis of Algorithms Portfolio · KLE
            Technological University, Hubballi
          </p>
        </div>
      </footer>
    </div>
  );
}
