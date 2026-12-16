import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, MessageSquare, X } from 'lucide-react';
import BrandLogo from './BrandLogo';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/services', label: 'Services' },
  { to: '/careers', label: 'Careers' },
  { to: '/contact', label: 'Contact' }
];

export default function Header({ onOpenDrawer }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHomeSection, setActiveHomeSection] = useState('/');
  const { pathname } = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);

      if (pathname !== '/') return;

      const sections = Array.from(document.querySelectorAll('[data-nav-section]'));
      if (sections.length === 0) return;

      const triggerOffset = window.scrollY + 140;
      let current = '/';

      for (const section of sections) {
        if (section.offsetTop <= triggerOffset) {
          current = section.getAttribute('data-nav-section') || '/';
        }
      }

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        current = '/contact';
      }

      setActiveHomeSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [pathname]);

  useEffect(() => {
    setMobileOpen(false);
    if (pathname === '/') {
      setActiveHomeSection('/');
    }
  }, [pathname]);

  const currentActivePath = pathname === '/' ? activeHomeSection : pathname;

  return (
    <header className={`site-header ${scrolled ? 'site-header--scrolled' : ''}`}>
      <div className="container site-header__inner">
        <Link to="/" aria-label="Meta Caps IT Solutions Home">
          <BrandLogo variant="light" />
        </Link>

        <nav className="nav-links" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = currentActivePath === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`nav-link ${isActive ? 'nav-link--active' : ''}`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    className="nav-link__underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="btn btn--outline-dark btn--sm"
            onClick={() => onOpenDrawer('whatsapp')}
          >
            <MessageSquare size={15} aria-hidden="true" />
            <span>Quick Enquiry</span>
          </button>
          <Link to="/contact" className="btn btn--primary btn--sm">
            <span>Start Project</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <button
          type="button"
          className="mobile-menu-toggle"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            className="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav className="mobile-menu__links" aria-label="Mobile Navigation">
              {NAV_ITEMS.map((item) => {
                const isActive = currentActivePath === item.to;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`mobile-menu__link ${
                      isActive ? 'mobile-menu__link--active' : ''
                    }`}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </Link>
                );
              })}
            </nav>

            <div className="mobile-menu__actions">
              <button
                type="button"
                className="btn btn--outline-dark"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenDrawer('whatsapp');
                }}
              >
                <MessageSquare size={16} aria-hidden="true" />
                <span>Quick Enquiry &amp; WhatsApp</span>
              </button>
              <Link to="/contact" className="btn btn--primary">
                <span>Start Your Project</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
