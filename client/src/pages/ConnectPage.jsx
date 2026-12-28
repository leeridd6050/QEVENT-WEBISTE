import React, { useEffect, useState } from 'react';
import { MapPin, Mail, Phone, Clock, ChevronDown, Send } from 'lucide-react';
import { api } from '../api/client';
import { useModal } from '../context/ModalContext';
import ScrollReveal from '../components/ScrollReveal';
import FloralAccent from '../components/FloralAccent';

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  eventType: 'Destination Wedding',
  destination: '',
  eventDate: '',
  guestCount: '',
  budgetRange: '',
  message: '',
};

export default function ConnectPage() {
  const [faqs, setFaqs] = useState([]);
  const [openFaq, setOpenFaq] = useState(0);
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const { showToast } = useModal();

  useEffect(() => {
    api
      .getFaqs()
      .then((res) => setFaqs(res.faqs))
      .catch((err) => console.error(err));
  }, []);

  const update = (field) => (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }));

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSuccess('');
    setSubmitting(true);
    try {
      const res = await api.submitInquiry(form);
      setSuccess(res.message);
      setForm(INITIAL_FORM);
      showToast('Inquiry received! We look forward to speaking with you.');
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div>
      <section className="page-hero">
        <FloralAccent position="top-left" size={185} opacity={0.3} light />
        <FloralAccent position="bottom-right" size={185} opacity={0.3} light />
        <div className="container" style={{ maxWidth: 800, position: 'relative', zIndex: 1 }}>
          <span className="eyebrow eyebrow-center eyebrow-light">Connect</span>
          <h1 className="heading-xl heading-light">
            Let’s Begin <span className="italic-apricot">Your Story</span>
          </h1>
          <p className="hero-subtitle" style={{ marginBottom: 0 }}>
            Visit our Lullanagar studio in Pune or share a few notes below—we respond to every
            celebration inquiry personally within 24 hours.
          </p>
        </div>
      </section>

      <section className="section section-ivory">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'start', gap: '3.5rem' }}>
            <ScrollReveal>
              <span className="eyebrow">Pune Atelier</span>
              <h2 className="heading-lg" style={{ marginBottom: '1.25rem' }}>
                Direct <span className="italic-accent">Details</span>
              </h2>
              <p className="lead-text" style={{ marginBottom: '2rem' }}>
                Whether you are planning from Pune, Mumbai, London, or San Francisco, our team loves
                unhurried conversations over tea or video call.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.35rem' }}>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <span style={{ width: 44, height: 44, borderRadius: '50%', background: 'var(--color-lilac-mist)', color: 'var(--color-plum)', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
                    <MapPin size={18} />
                  </span>
                  <div>
                    <strong style={{ display: 'block', color: 'var(--color-plum)', fontSize: '0.9rem', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Studio Address</strong>
                    <span style={{ fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
                      79/80-1, Sahani Sujan Park, Opposite Solitaire Apartments, Lullanagar, Pune, Maharashtra 411040, INDIA
                    </span>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <span style={{ width: 44, height: 44, borderRadius: '50%', background: 'var(--color-blush-mist)', color: 'var(--color-berry)', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
                    <Mail size={18} />
                  </span>
                  <div>
                    <strong style={{ display: 'block', color: 'var(--color-plum)', fontSize: '0.9rem', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Email</strong>
                    <a href="mailto:info@qevents.in" style={{ fontSize: '0.96rem', color: 'var(--color-berry)' }}>info@qevents.in</a>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <span style={{ width: 44, height: 44, borderRadius: '50%', background: 'var(--color-peach-mist)', color: '#9e5316', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
                    <Phone size={18} />
                  </span>
                  <div>
                    <strong style={{ display: 'block', color: 'var(--color-plum)', fontSize: '0.9rem', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Phone / WhatsApp</strong>
                    <a href="tel:+919822039090" style={{ fontSize: '0.96rem', color: 'var(--text-primary)' }}>+91 98220 39090</a>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <span style={{ width: 44, height: 44, borderRadius: '50%', background: 'var(--color-champagne)', color: 'var(--color-plum)', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
                    <Clock size={18} />
                  </span>
                  <div>
                    <strong style={{ display: 'block', color: 'var(--color-plum)', fontSize: '0.9rem', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Consultation Hours</strong>
                    <span style={{ fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
                      Mon – Sat · 10:00 AM – 7:00 PM IST (By Appointment)
                    </span>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={120}>
              <form
                onSubmit={handleSubmit}
                style={{
                  background: 'var(--color-lilac-mist)',
                  borderRadius: '20px',
                  padding: 'clamp(1.75rem, 4vw, 2.75rem)',
                  border: 'none',
                  boxShadow: 'var(--shadow-card)',
                }}
              >
                <h3 className="font-display" style={{ fontSize: '2rem', color: 'var(--color-plum)', marginBottom: '0.4rem' }}>
                  Send an Inquiry
                </h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                  Your message is stored securely on our studio server for Damini’s team.
                </p>

                {error && <div className="alert alert-error">{error}</div>}
                {success && <div className="alert alert-success">{success}</div>}

                <div className="form-grid">
                  <div className="form-field">
                    <label className="form-label" htmlFor="c-name">Full Name(s) *</label>
                    <input id="c-name" className="form-input" required value={form.name} onChange={update('name')} placeholder="Aanya & Kabir" />
                  </div>
                  <div className="form-field">
                    <label className="form-label" htmlFor="c-email">Email *</label>
                    <input id="c-email" type="email" className="form-input" required value={form.email} onChange={update('email')} placeholder="you@example.com" />
                  </div>
                  <div className="form-field">
                    <label className="form-label" htmlFor="c-phone">Phone / WhatsApp</label>
                    <input id="c-phone" className="form-input" value={form.phone} onChange={update('phone')} placeholder="+91 98220 00000" />
                  </div>
                  <div className="form-field">
                    <label className="form-label" htmlFor="c-type">Celebration Type</label>
                    <select id="c-type" className="form-select" value={form.eventType} onChange={update('eventType')}>
                      <option>Destination Wedding</option>
                      <option>Intimate Wedding</option>
                      <option>Sustainable Wedding</option>
                      <option>Private Celebration</option>
                      <option>Curated Experience</option>
                    </select>
                  </div>
                  <div className="form-field">
                    <label className="form-label" htmlFor="c-dest">Destination</label>
                    <input id="c-dest" className="form-input" value={form.destination} onChange={update('destination')} placeholder="Udaipur, Goa, Pune..." />
                  </div>
                  <div className="form-field">
                    <label className="form-label" htmlFor="c-date">Event Date</label>
                    <input id="c-date" type="date" className="form-input" value={form.eventDate} onChange={update('eventDate')} />
                  </div>
                  <div className="form-field">
                    <label className="form-label" htmlFor="c-guests">Estimated Guests</label>
                    <input id="c-guests" className="form-input" value={form.guestCount} onChange={update('guestCount')} placeholder="e.g. 180" />
                  </div>
                  <div className="form-field">
                    <label className="form-label" htmlFor="c-budget">Budget Range</label>
                    <select id="c-budget" className="form-select" value={form.budgetRange} onChange={update('budgetRange')}>
                      <option value="">Prefer to discuss</option>
                      <option>₹15L – ₹30L</option>
                      <option>₹30L – ₹60L</option>
                      <option>₹60L – ₹1.2Cr</option>
                      <option>₹1.2Cr+</option>
                    </select>
                  </div>
                  <div className="form-field full">
                    <label className="form-label" htmlFor="c-msg">Your Story &amp; Vision *</label>
                    <textarea id="c-msg" className="form-textarea" required value={form.message} onChange={update('message')} placeholder="Tell us about your celebration dreams..." />
                  </div>
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1.5rem' }} disabled={submitting}>
                  <Send size={15} />
                  {submitting ? 'Sending Inquiry...' : 'Book a Consultation'}
                </button>
              </form>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="section section-lilac">
        <div className="container" style={{ maxWidth: 820 }}>
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <span className="eyebrow eyebrow-center">Frequently Asked</span>
            <h2 className="heading-lg">
              Good Things to <span className="italic-accent">Know</span>
            </h2>
          </div>

          <div style={{ background: 'var(--color-sky-mist)', borderRadius: '18px', padding: '0.5rem 2rem', border: 'none', boxShadow: 'var(--shadow-soft)' }}>
            {faqs.map((faq, i) => {
              const isOpen = openFaq === i;
              return (
                <div key={faq.question} className="faq-item" style={{ borderBottom: i === faqs.length - 1 ? 'none' : undefined }}>
                  <button
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : i)}
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      size={20}
                      style={{
                        flexShrink: 0,
                        color: 'var(--color-berry)',
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.3s ease',
                      }}
                    />
                  </button>
                  {isOpen && <p className="faq-answer">{faq.answer}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
