import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Youtube, Mail, Phone, MapPin, ArrowRight } from 'lucide-react';
import { api } from '../api/client';
import { useModal } from '../context/ModalContext';
import FloralAccent from './FloralAccent';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { showToast } = useModal();

  async function handleSubscribe(e) {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitting(true);
    try {
      const res = await api.subscribeNewsletter(email.trim());
      showToast(res.message);
      setEmail('');
    } catch (err) {
      showToast(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <footer className="footer" style={{ overflow: 'hidden' }}>
      <FloralAccent position="top-right" size={200} opacity={0.28} light />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div className="footer-grid">
          <div>
            <Link to="/" className="brand-logo-link" style={{ marginBottom: '1.35rem', display: 'inline-block' }} aria-label="Q Events Home">
              <img src="/images/logo-light.png" alt="Q Events" className="brand-logo-img" style={{ height: 40 }} />
            </Link>
            <p
              style={{
                fontSize: '0.92rem',
                color: 'var(--text-inverse-soft)',
                lineHeight: 1.75,
                maxWidth: '300px',
              }}
            >
              Designing immersive weddings, curated events, and milestone birthdays across India
              and around the world—with artistry, emotion, and exceptional hospitality.
            </p>
            <div className="social-row">
              <a
                href="https://www.instagram.com/qeventsandweddings/"
                target="_blank"
                rel="noreferrer"
                className="social-btn"
                aria-label="Instagram"
              >
                <Instagram size={16} />
              </a>
              <a
                href="https://www.facebook.com/qeventsandweddings/"
                target="_blank"
                rel="noreferrer"
                className="social-btn"
                aria-label="Facebook"
              >
                <Facebook size={16} />
              </a>
              <a
                href="https://www.youtube.com/"
                target="_blank"
                rel="noreferrer"
                className="social-btn"
                aria-label="YouTube"
              >
                <Youtube size={16} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="footer-heading">Explore</h4>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Our Story</Link></li>
              <li><Link to="/services">Services &amp; Process</Link></li>
              <li><Link to="/our-work">Our Work</Link></li>
              <li><Link to="/testimonials">Testimonials</Link></li>
              <li><Link to="/connect">Connect</Link></li>
              <li><Link to="/studio" style={{ color: 'var(--color-sky)' }}>Studio Portal</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">Pune Atelier</h4>
            <ul className="footer-links">
              <li style={{ display: 'flex', gap: '0.6rem', alignItems: 'flex-start' }}>
                <MapPin size={15} style={{ color: 'var(--color-apricot)', marginTop: 4, flexShrink: 0 }} />
                <span>
                  79/80-1, Sahani Sujan Park, Opposite Solitaire Apartments, Lullanagar, Pune,
                  Maharashtra 411040, INDIA
                </span>
              </li>
              <li style={{ display: 'flex', gap: '0.6rem', alignItems: 'center' }}>
                <Mail size={15} style={{ color: 'var(--color-apricot)', flexShrink: 0 }} />
                <a href="mailto:info@qevents.in">info@qevents.in</a>
              </li>
              <li style={{ display: 'flex', gap: '0.6rem', alignItems: 'center' }}>
                <Phone size={15} style={{ color: 'var(--color-apricot)', flexShrink: 0 }} />
                <a href="tel:+919822039090">+91 98220 39090</a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">Stay Connected</h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-inverse-soft)', lineHeight: 1.7 }}>
              Receive seasonal notes on destination celebrations, bespoke styling, and upcoming
              experiences.
            </p>
            <form className="newsletter-form" onSubmit={handleSubscribe}>
              <input
                type="email"
                required
                className="newsletter-input"
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-label="Email address for newsletter"
              />
              <button type="submit" className="btn btn-apricot btn-sm" disabled={submitting}>
                {submitting ? '...' : <ArrowRight size={16} />}
              </button>
            </form>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Q Events &amp; Weddings · Founded by Damini Oberoi. All rights reserved.</span>
          <span>Every celebration has a story. We bring it to life.</span>
        </div>
      </div>
    </footer>
  );
}
