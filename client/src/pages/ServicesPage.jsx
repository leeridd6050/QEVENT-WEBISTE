import React, { useEffect, useState } from 'react';
import { Check, ArrowRight } from 'lucide-react';
import { api } from '../api/client';
import { useModal } from '../context/ModalContext';
import ScrollReveal from '../components/ScrollReveal';

const CATEGORIES = ['All', 'Weddings', 'Private Celebrations', 'Curated Experiences'];

export default function ServicesPage() {
  const [services, setServices] = useState([]);
  const [process, setProcess] = useState([]);
  const [category, setCategory] = useState('All');
  const [loading, setLoading] = useState(true);
  const { openConsultation } = useModal();

  useEffect(() => {
    setLoading(true);
    api
      .getServices(category)
      .then((res) => {
        setServices(res.services);
        setProcess(res.process);
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [category]);

  return (
    <div>
      <section className="page-hero">
        <div className="container" style={{ maxWidth: 800 }}>
          <span className="eyebrow eyebrow-center eyebrow-light">Services &amp; Craft</span>
          <h1 className="heading-xl heading-light">
            Thoughtfully <span className="italic-apricot">Curated</span> End-to-End
          </h1>
          <p className="hero-subtitle" style={{ marginBottom: 0 }}>
            From multi-day royal destination weddings to secret suppers, botanical picnics, and
            mindful eco-conscious celebrations.
          </p>
        </div>
      </section>

      <section className="section section-ivory">
        <div className="container">
          <div className="filter-bar" role="tablist" aria-label="Filter services by category">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={category === cat}
                className={`filter-pill ${category === cat ? 'active' : ''}`}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="loader-wrap">
              <div className="loader-ring" />
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '3.5rem' }}>
              {services.map((srv, idx) => (
                <ScrollReveal key={srv.id}>
                  <div
                    className="grid-2"
                    style={{
                      background: '#fff',
                      borderRadius: '20px',
                      border: '1px solid var(--border-subtle)',
                      boxShadow: 'var(--shadow-soft)',
                      overflow: 'hidden',
                      gap: 0,
                      alignItems: 'stretch',
                    }}
                  >
                    <div
                      style={{
                        order: idx % 2 === 1 ? 2 : 1,
                        minHeight: 340,
                        position: 'relative',
                        overflow: 'hidden',
                      }}
                    >
                      <img
                        src={srv.image}
                        alt={srv.title}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                      <span className="card-pill">{srv.category}</span>
                    </div>

                    <div
                      style={{
                        order: idx % 2 === 1 ? 1 : 2,
                        padding: 'clamp(2rem, 4vw, 3.25rem)',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                      }}
                    >
                      <span className="eyebrow">{srv.duration}</span>
                      <h2 className="heading-md" style={{ marginBottom: '0.85rem' }}>
                        {srv.title}
                      </h2>
                      <p className="lead-text" style={{ marginBottom: '1.5rem', fontSize: '0.98rem' }}>
                        {srv.description}
                      </p>
                      <ul
                        style={{
                          listStyle: 'none',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '0.6rem',
                          marginBottom: '2rem',
                        }}
                      >
                        {srv.highlights.map((item) => (
                          <li
                            key={item}
                            style={{
                              display: 'flex',
                              alignItems: 'flex-start',
                              gap: '0.65rem',
                              fontSize: '0.9rem',
                              color: 'var(--text-primary)',
                            }}
                          >
                            <span
                              style={{
                                width: 20,
                                height: 20,
                                borderRadius: '50%',
                                background: 'var(--color-lilac-mist)',
                                color: 'var(--color-plum)',
                                display: 'grid',
                                placeItems: 'center',
                                flexShrink: 0,
                                marginTop: 2,
                              }}
                            >
                              <Check size={12} />
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                      <div>
                        <button
                          type="button"
                          className="btn btn-primary btn-sm"
                          onClick={() => openConsultation(srv.category === 'Weddings' ? 'Destination Wedding' : srv.category)}
                        >
                          Inquire About {srv.title}
                          <ArrowRight size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="section section-blush">
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: 660, margin: '0 auto 3rem' }}>
            <span className="eyebrow eyebrow-center">The Planning Journey</span>
            <h2 className="heading-lg">
              Transparent, Collaborative &amp; <span className="italic-accent">Calm</span>
            </h2>
          </div>

          <div className="grid-4">
            {process.map((step) => (
              <div key={step.step} className="process-card">
                <div className="process-number">{step.step}</div>
                <h3 className="font-display" style={{ fontSize: '1.45rem', color: 'var(--color-plum)', marginBottom: '0.55rem' }}>
                  {step.title}
                </h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                  {step.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
