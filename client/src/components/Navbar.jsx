import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useModal } from '../context/ModalContext';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/testimonials', label: 'Testimonials' },
  { to: '/our-work', label: 'Our Work' },
  { to: '/blogs', label: 'Blogs' },
  { to: '/connect', label: 'Connect' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const { openConsultation } = useModal();

  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <>
      <header className={`navbar ${scrolled ? 'scrolled' : ''} ${!isHome ? 'solid' : ''}`}>
        <div className="container navbar-inner">
          <Link to="/" className="brand-mark" aria-label="Q Events & Weddings Home">
            <span className="brand-monogram">Q</span>
            <span className="brand-text">
              <span className="brand-title">Q Events</span>
              <span className="brand-sub">&amp; Weddings · Est. 2006</span>
            </span>
          </Link>

          <nav aria-label="Primary navigation">
            <ul className="nav-links">
              {NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className={`btn btn-sm ${scrolled || !isHome ? 'btn-primary' : 'btn-apricot'}`}
              onClick={() => openConsultation('Destination Wedding')}
            >
              Book a Consultation
            </button>
            <button
              type="button"
              className="mobile-toggle"
              aria-label="Open menu"
              onClick={() => setMobileOpen(true)}
            >
              <Menu size={26} />
            </button>
          </div>
        </div>
      </header>

      <div className={`mobile-drawer ${mobileOpen ? 'open' : ''}`} aria-hidden={!mobileOpen}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Link to="/" className="brand-mark" style={{ color: 'var(--color-cream)' }}>
            <span className="brand-monogram">Q</span>
            <span className="brand-text">
              <span className="brand-title">Q Events</span>
              <span className="brand-sub">&amp; Weddings</span>
            </span>
          </Link>
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setMobileOpen(false)}
            style={{ color: 'var(--color-cream)', padding: 6 }}
          >
            <X size={28} />
          </button>
        </div>

        <ul className="mobile-nav-list">
          {NAV_ITEMS.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <button
            type="button"
            className="btn btn-apricot"
            onClick={() => {
              setMobileOpen(false);
              openConsultation('Destination Wedding');
            }}
          >
            Book a Consultation
          </button>
          <p style={{ fontSize: '0.78rem', opacity: 0.78, textAlign: 'center' }}>
            info@qevents.in · +91 98220 39090 · Pune, India
          </p>
        </div>
      </div>
    </>
  );
}
