import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Calendar } from 'lucide-react';
import { api } from '../api/client';

export default function BlogDetailPage() {
  const { slug } = useParams();
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    setData(null);
    setError('');
    api
      .getBlogBySlug(slug)
      .then((res) => setData(res))
      .catch((err) => setError(err.message));
  }, [slug]);

  if (error) {
    return (
      <section className="section section-ivory" style={{ paddingTop: '10rem', textAlign: 'center' }}>
        <div className="container">
          <h1 className="heading-lg">{error}</h1>
          <Link to="/blogs" className="btn btn-primary" style={{ marginTop: '1.5rem' }}>
            Back to Journal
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

  const { article, related } = data;

  return (
    <div>
      <section className="page-hero" style={{ paddingBottom: '3.5rem' }}>
        <div className="container" style={{ maxWidth: 840 }}>
          <span className="eyebrow eyebrow-center eyebrow-light">{article.category}</span>
          <h1 className="heading-lg heading-light" style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.6rem)' }}>
            {article.title}
          </h1>
          <p style={{ marginTop: '1.1rem', color: 'var(--text-inverse-soft)', fontSize: '0.88rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
            <Calendar size={14} color="#F4AB6A" /> {article.date} · By {article.author} · {article.readTime}
          </p>
        </div>
      </section>

      <section className="section section-ivory">
        <div className="container" style={{ maxWidth: 780 }}>
          <Link to="/blogs" className="editorial-link" style={{ marginBottom: '2rem' }}>
            <ArrowLeft size={14} /> Back to Journal
          </Link>

          <div style={{ borderRadius: '18px', overflow: 'hidden', marginBottom: '2.5rem', boxShadow: 'var(--shadow-card)', aspectRatio: '16 / 10' }}>
            <img src={article.image} alt={article.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {article.content.map((para, i) => (
              <p
                key={i}
                style={{
                  fontSize: i === 0 ? '1.16rem' : '1.03rem',
                  lineHeight: 1.9,
                  color: i === 0 ? 'var(--color-plum)' : 'var(--text-secondary)',
                  fontFamily: i === 0 ? 'var(--font-display)' : 'var(--font-sans)',
                  fontWeight: i === 0 ? 500 : 300,
                }}
              >
                {para}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-champagne">
        <div className="container" style={{ maxWidth: 960 }}>
          <h2 className="heading-lg" style={{ textAlign: 'center', marginBottom: '2.25rem' }}>
            Continue <span className="italic-accent">Reading</span>
          </h2>
          <div className="grid-2" style={{ gap: '2rem', alignItems: 'stretch' }}>
            {related.map((r) => (
              <Link key={r.id} to={`/blogs/${r.slug}`}>
                <article className="luxury-card" style={{ height: '100%' }}>
                  <div className="card-media">
                    <img src={r.image} alt={r.title} />
                    <span className="card-pill">{r.category}</span>
                  </div>
                  <div className="card-body">
                    <span className="card-meta">{r.date}</span>
                    <h3 className="card-title" style={{ fontSize: '1.4rem' }}>{r.title}</h3>
                    <span className="editorial-link">Read Article <ArrowRight size={14} /></span>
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
