import React, { useEffect, useState } from 'react';
import { Star, Heart, Send } from 'lucide-react';
import { api } from '../api/client';
import { useModal } from '../context/ModalContext';
import ScrollReveal from '../components/ScrollReveal';
import FloralAccent from '../components/FloralAccent';

export default function TestimonialsPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ couple: '', event: 'Destination Wedding', location: '', rating: 5, quote: '' });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const { showToast } = useModal();

  useEffect(() => {
    api
      .getTestimonials()
      .then((res) => setItems(res.testimonials))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const res = await api.createTestimonial(form);
      setItems((prev) => [res.testimonial, ...prev]);
      setForm({ couple: '', event: 'Destination Wedding', location: '', rating: 5, quote: '' });
      showToast(res.message);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  const spotlight = items.find((t) => t.couple.includes('Khushbu')) || items[0];
  const rest = items.filter((t) => t.id !== spotlight?.id);

  return (
    <div>
      <section className="page-hero">
        <FloralAccent position="top-left" size={185} opacity={0.3} light />
        <FloralAccent position="bottom-right" size={185} opacity={0.3} light />
        <div className="container" style={{ maxWidth: 800, position: 'relative', zIndex: 1 }}>
          <span className="eyebrow eyebrow-center eyebrow-light">Testimonials</span>
          <h1 className="heading-xl heading-light">
            Love Notes From <span className="italic-apricot">Our Couples</span>
          </h1>
          <p className="hero-subtitle" style={{ marginBottom: 0 }}>
            Every word reminds us why we treat every celebration like it belongs to our own
            family.
          </p>
        </div>
      </section>

      <section className="section section-ivory">
        <div className="container">
          {loading ? (
            <div className="loader-wrap">
              <div className="loader-ring" />
            </div>
          ) : (
            <>
              {spotlight && (
                <ScrollReveal>
                  <div className="testimonial-spotlight" style={{ marginBottom: '3.5rem', maxWidth: 960, marginInline: 'auto' }}>
                    <span className="eyebrow eyebrow-center">Featured Love Note</span>
                    <div className="stars" style={{ display: 'flex', justifyContent: 'center' }}>
                      {Array.from({ length: spotlight.rating }).map((_, i) => (
                        <Star key={i} size={20} fill="#F4AB6A" color="#F4AB6A" />
                      ))}
                    </div>
                    <blockquote
                      className="font-display"
                      style={{
                        fontSize: 'clamp(1.35rem, 2.3vw, 1.85rem)',
                        fontStyle: 'italic',
                        lineHeight: 1.55,
                        color: 'var(--color-plum)',
                        marginBottom: '1.75rem',
                      }}
                    >
                      “{spotlight.quote}”
                    </blockquote>
                    <div style={{ fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', fontSize: '0.82rem', color: 'var(--color-berry)' }}>
                      {spotlight.couple}
                    </div>
                    <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                      {spotlight.event} · {spotlight.location}
                    </div>
                  </div>
                </ScrollReveal>
              )}

              <div className="grid-2" style={{ gap: '2rem', alignItems: 'stretch' }}>
                {rest.map((item, idx) => (
                  <ScrollReveal key={item.id} delay={idx * 60}>
                    <article className="testimonial-card" style={{ height: '100%' }}>
                      <div>
                        <div className="stars">
                          {Array.from({ length: item.rating }).map((_, i) => (
                            <Star key={i} size={15} fill="#F4AB6A" color="#F4AB6A" />
                          ))}
                        </div>
                        <p className="quote-text">“{item.quote}”</p>
                      </div>
                      <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                          <div style={{ fontWeight: 600, color: 'var(--color-plum)', fontSize: '0.92rem' }}>
                            {item.couple}
                          </div>
                          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                            {item.event} · {item.location}
                          </div>
                        </div>
                        <Heart size={16} color="#EC9B9F" fill="#EC9B9F" />
                      </div>
                    </article>
                  </ScrollReveal>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      {/* SHARE YOUR LOVE NOTE (Persists to Backend!) */}
      <section className="section section-lilac">
        <div className="container" style={{ maxWidth: 740 }}>
          <ScrollReveal>
            <div style={{ textAlign: 'center', marginBottom: '2.25rem' }}>
              <span className="eyebrow eyebrow-center">Share Your Experience</span>
              <h2 className="heading-lg">
                Write a <span className="italic-accent">Love Note</span>
              </h2>
              <p className="lead-text" style={{ marginTop: '0.6rem' }}>
                Celebrated with Damini and our team? Your note will be saved directly to our
                journal archive.
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              style={{
                background: 'var(--color-sky-mist)',
                padding: 'clamp(1.75rem, 4vw, 2.75rem)',
                borderRadius: '18px',
                border: 'none',
                boxShadow: 'var(--shadow-soft)',
              }}
            >
              {error && <div className="alert alert-error">{error}</div>}
              <div className="form-grid">
                <div className="form-field">
                  <label className="form-label" htmlFor="t-couple">Couple / Family Name *</label>
                  <input
                    id="t-couple"
                    className="form-input"
                    required
                    placeholder="e.g. Mira & Rohan"
                    value={form.couple}
                    onChange={(e) => setForm({ ...form, couple: e.target.value })}
                  />
                </div>
                <div className="form-field">
                  <label className="form-label" htmlFor="t-location">City / Venue</label>
                  <input
                    id="t-location"
                    className="form-input"
                    placeholder="e.g. Udaipur, Rajasthan"
                    value={form.location}
                    onChange={(e) => setForm({ ...form, location: e.target.value })}
                  />
                </div>
                <div className="form-field">
                  <label className="form-label" htmlFor="t-event">Celebration Type</label>
                  <select
                    id="t-event"
                    className="form-select"
                    value={form.event}
                    onChange={(e) => setForm({ ...form, event: e.target.value })}
                  >
                    <option>Destination Wedding</option>
                    <option>Intimate Wedding</option>
                    <option>Sustainable Wedding</option>
                    <option>Private Celebration</option>
                    <option>Curated Experience</option>
                  </select>
                </div>
                <div className="form-field">
                  <label className="form-label" htmlFor="t-rating">Rating</label>
                  <select
                    id="t-rating"
                    className="form-select"
                    value={form.rating}
                    onChange={(e) => setForm({ ...form, rating: Number(e.target.value) })}
                  >
                    <option value={5}>5 Stars — Unforgettable</option>
                    <option value={4}>4 Stars — Wonderful</option>
                    <option value={3}>3 Stars — Good</option>
                  </select>
                </div>
                <div className="form-field full">
                  <label className="form-label" htmlFor="t-quote">Your Story *</label>
                  <textarea
                    id="t-quote"
                    className="form-textarea"
                    required
                    placeholder="Tell future couples how your celebration felt..."
                    value={form.quote}
                    onChange={(e) => setForm({ ...form, quote: e.target.value })}
                  />
                </div>
              </div>
              <div style={{ marginTop: '1.5rem', textAlign: 'right' }}>
                <button type="submit" className="btn btn-primary" disabled={submitting}>
                  <Send size={15} />
                  {submitting ? 'Publishing...' : 'Publish Love Note'}
                </button>
              </div>
            </form>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
