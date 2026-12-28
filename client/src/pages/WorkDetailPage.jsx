import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, MapPin, Users, Calendar, Sparkles } from 'lucide-react';
import { api } from '../api/client';
import { useModal } from '../context/ModalContext';

export default function WorkDetailPage() {
  const { slug } = useParams();
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const { openConsultation } = useModal();

  useEffect(() => {
    setData(null);
    setError('');
    api
      .getWorkBySlug(slug)
      .then((res) => setData(res))
      .catch((err) => setError(err.message));
  }, [slug]);

  if (error) {
    return (
      <section className="section section-ivory" style={{ paddingTop: '10rem', textAlign: 'center' }}>
        <div className="container">
          <h1 className="heading-lg">{error}</h1>
          <Link to="/our-work" className="btn btn-primary" style={{ marginTop: '1.5rem' }}>
            Back to Portfolio
          </Link>
        </div>
      </section>
    );
  }

  if (!data) {
    return (
      <div className="loader-wrap" style={{ paddingTop: '8rem' }}>
        <div className="loader-ring" />
      </div>
    );
  }

  const { item, related } = data;

  return (
    <div>
      <section className="hero" style={{ minHeight: '72vh' }}>
        <img src={item.heroImage} alt={item.title} className="hero-bg" />
        <div className="hero-scrim" />
        <div className="container hero-content">
          <span className="hero-badge">{item.category} · {item.year}</span>
          <h1 className="heading-xl heading-light">{item.couple}</h1>
          <p className="font-display" style={{ fontSize: '1.65rem', fontStyle: 'italic', color: 'var(--color-apricot)', marginTop: '0.6rem' }}>
            {item.title}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1.5rem', marginTop: '1.75rem', fontSize: '0.86rem', color: 'var(--color-cream)' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}><MapPin size={15} color="#F4AB6A" /> {item.venue}</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}><Users size={15} color="#F4AB6A" /> {item.guests}</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}><Calendar size={15} color="#F4AB6A" /> {item.duration}</span>
          </div>
        </div>
      </section>

      <section className="section section-ivory">
        <div className="container" style={{ maxWidth: 960 }}>
          <Link to="/our-work" className="editorial-link" style={{ marginBottom: '2.5rem' }}>
            <ArrowLeft size={14} /> Back to All Celebrations
          </Link>

          <div className="grid-2" style={{ alignItems: 'start', gap: '3rem' }}>
            <div>
              <span className="eyebrow">The Celebration Story</span>
              <p className="lead-text" style={{ marginBottom: '2rem' }}>{item.story}</p>

              <blockquote
                className="font-display"
                style={{
                  fontSize: '1.65rem',
                  fontStyle: 'italic',
                  color: 'var(--color-plum)',
                  borderLeft: '3px solid var(--color-apricot)',
                  paddingLeft: '1.25rem',
                  marginBottom: '2rem',
                }}
              >
                “{item.quote}”
              </blockquote>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <span style={{ fontSize: '0.74rem', letterSpacing: '0.16em', textTransform: 'uppercase', fontWeight: 600, color: 'var(--text-muted)' }}>
                  Event Palette
                </span>
                {item.palette.map((c) => (
                  <span
                    key={c}
                    title={c}
                    style={{
                      width: 24,
                      height: 24,
                      borderRadius: '50%',
                      background: c,
                      border: '2px solid #fff',
                      boxShadow: '0 2px 8px rgba(81,44,95,0.22)',
                    }}
                  />
                ))}
              </div>
            </div>

            <div
              style={{
                background: 'var(--color-lilac-mist)',
                border: '1px solid var(--border-lavender)',
                borderRadius: '18px',
                padding: '2rem',
              }}
            >
              <h3 className="font-display" style={{ fontSize: '1.6rem', color: 'var(--color-plum)', marginBottom: '1.15rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Sparkles size={18} color="#9A4969" /> Curated Highlights
              </h3>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
                {item.highlights.map((h) => (
                  <li key={h} style={{ fontSize: '0.92rem', color: 'var(--text-primary)', lineHeight: 1.65, paddingLeft: '1rem', borderLeft: '2px solid var(--color-berry)' }}>
                    {h}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                className="btn btn-primary"
                style={{ width: '100%', marginTop: '2rem' }}
                onClick={() => openConsultation(item.category)}
              >
                Plan a Similar Celebration <ArrowRight size={14} />
              </button>
            </div>
          </div>

          <div className="grid-3" style={{ marginTop: '4rem' }}>
            {item.gallery.map((img, i) => (
              <div
                key={img + i}
                style={{
                  borderRadius: '14px',
                  overflow: 'hidden',
                  aspectRatio: '4 / 3',
                  boxShadow: 'var(--shadow-soft)',
                }}
              >
                <img src={img} alt={`${item.couple} gallery ${i + 1}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-champagne">
        <div className="container">
          <h2 className="heading-lg" style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            More Stories to <span className="italic-accent">Explore</span>
          </h2>
          <div className="grid-3">
            {related.map((r) => (
              <Link key={r.id} to={`/our-work/${r.slug}`}>
                <article className="luxury-card" style={{ height: '100%' }}>
                  <div className="card-media">
                    <img src={r.heroImage} alt={r.title} />
                    <span className="card-pill">{r.category}</span>
                  </div>
                  <div className="card-body">
                    <span className="card-meta">{r.location}</span>
                    <h3 className="card-title">{r.couple}</h3>
                    <span className="editorial-link">View Story <ArrowRight size={14} /></span>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
