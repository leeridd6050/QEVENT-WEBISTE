import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Sparkles, MapPin, Calendar } from 'lucide-react';
import { api } from '../api/client';
import { useModal } from '../context/ModalContext';
import ScrollReveal from '../components/ScrollReveal';
import OrnamentalDivider from '../components/OrnamentalDivider';

export default function HomePage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const { openConsultation } = useModal();

  useEffect(() => {
    api
      .getOverview()
      .then((res) => setData(res))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading || !data) {
    return (
      <div className="loader-wrap" style={{ minHeight: '100vh', background: 'var(--color-plum-deep)', color: 'var(--color-cream)' }}>
        <div className="loader-ring" />
        <span className="font-display" style={{ fontSize: '1.35rem', fontStyle: 'italic' }}>
          Curating your experience…
        </span>
      </div>
    );
  }

  const { brand, services, process, featuredWork, featuredTestimonials, latestBlogs } = data;
  const activeQuote = featuredTestimonials[activeTestimonial] || featuredTestimonials[0];

  return (
    <div>
      {/* 1. CINEMATIC HERO */}
      <section className="hero">
        <img
          src={brand.heroImage}
          alt="Q Events & Weddings signature celebration photography"
          className="hero-bg"
        />
        <div className="hero-scrim" />

        <div className="container hero-content">
          <div className="hero-badge">
            <Sparkles size={13} color="#F4AB6A" />
            <span>Pune · Udaipur · Goa · Worldwide · Since 2006</span>
          </div>

          <h1 className="heading-xl heading-light">
            Every Celebration Has a Story.{' '}
            <span className="italic-apricot" style={{ display: 'block' }}>
              We Bring It to Life.
            </span>
          </h1>

          <p className="hero-subtitle">
            {brand.tagline} {brand.subTagline}
          </p>

          <div className="hero-ctas">
            <button
              type="button"
              className="btn btn-apricot"
              onClick={() => openConsultation('Destination Wedding')}
            >
              Book a Consultation
              <ArrowRight size={15} />
            </button>
            <Link to="/our-work" className="btn btn-outline-light">
              Explore Our Work
            </Link>
          </div>
        </div>

        <div className="hero-scroll-cue" aria-hidden="true">
          <span>Scroll</span>
          <span className="hero-scroll-line" />
        </div>
      </section>

      {/* 2. BRAND MANIFESTO & PHILOSOPHY */}
      <section className="section section-ivory">
        <div className="container" style={{ maxWidth: 880, textAlign: 'center' }}>
          <ScrollReveal>
            <span className="eyebrow eyebrow-center">The Q Events Philosophy</span>
            <h2 className="heading-lg" style={{ marginBottom: '1.5rem' }}>
              For us, luxury lies not only in how a celebration{' '}
              <span className="italic-accent">looks</span>, but in how it{' '}
              <span className="italic-accent">feels</span>.
            </h2>
            <OrnamentalDivider />
            <p className="lead-text" style={{ marginTop: '1.5rem' }}>
              {brand.manifesto}
            </p>
            <div style={{ marginTop: '2.25rem', display: 'flex', justifyContent: 'center', gap: '0.6rem', alignItems: 'center' }}>
              <span style={{ fontSize: '0.72rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
                Signature Palette
              </span>
              {['#AD9AE0', '#512C5F', '#9A4969', '#EC9B9F', '#F4AB6A', '#F7DDB0'].map((hex) => (
                <span
                  key={hex}
                  title={hex}
                  style={{
                    width: 18,
                    height: 18,
                    borderRadius: '50%',
                    background: hex,
                    border: '2px solid #fff',
                    boxShadow: '0 2px 8px rgba(81,44,95,0.2)',
                  }}
                />
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 3. STATS STRIP */}
      <section className="section-compact section-ivory" style={{ paddingTop: 0 }}>
        <div className="container">
          <ScrollReveal>
            <div className="stats-strip">
              {brand.stats.map((st) => (
                <div key={st.label} className="stat-item">
                  <div className="stat-value">{st.value}</div>
                  <div className="stat-label">{st.label}</div>
                  <div className="stat-note">{st.note}</div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 4. FOUNDER SPLIT — DAMINI OBEROI */}
      <section className="section section-lilac">
        <div className="container">
          <div className="grid-2">
            <ScrollReveal className="image-accent-wrap">
              <div className="arch-frame" style={{ aspectRatio: '3 / 4', maxWidth: 460, margin: '0 auto' }}>
                <img
                  src={brand.founderImage}
                  alt="Damini Oberoi & Q Events & Weddings team"
                />
              </div>
            </ScrollReveal>

            <ScrollReveal delay={120}>
              <span className="eyebrow">Meet The Founder</span>
              <h2 className="heading-lg" style={{ marginBottom: '1.25rem' }}>
                Rooted in Hospitality.{' '}
                <span className="italic-accent">Guided by Story.</span>
              </h2>
              <p className="lead-text" style={{ marginBottom: '1.15rem' }}>
                Growing up in a hotelier family, <strong>Damini Oberoi</strong> watched her mother
                effortlessly transform both grand hotels and their family home with warmth and
                artistry. After earning her degree in Hospitality and launching her own culinary
                venture, planning her brother’s wedding revealed her true calling.
              </p>
              <p className="lead-text" style={{ marginBottom: '2rem' }}>
                Today, Q Events &amp; Weddings operates less like a traditional vendor and more like
                your extended family—orchestrating intimate gatherings, multi-day destination
                weddings, and sustainable celebrations with calm poise and soulful detail.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.25rem', alignItems: 'center' }}>
                <Link to="/about" className="btn btn-primary">
                  Read Our Story
                  <ArrowRight size={15} />
                </Link>
                <span className="font-display" style={{ fontSize: '1.5rem', fontStyle: 'italic', color: 'var(--color-berry)' }}>
                  — Damini Oberoi
                </span>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 5. SERVICES SHOWCASE */}
      <section className="section section-ivory">
        <div className="container">
          <ScrollReveal>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '1.5rem', marginBottom: '3rem' }}>
              <div style={{ maxWidth: 620 }}>
                <span className="eyebrow">What We Curate</span>
                <h2 className="heading-lg">
                  Weddings, Private Celebrations &amp;{' '}
                  <span className="italic-accent">Curated Experiences</span>
                </h2>
              </div>
              <Link to="/services" className="editorial-link">
                View All Services <ArrowRight size={15} />
              </Link>
            </div>
          </ScrollReveal>

          <div className="grid-3">
            {services.slice(0, 6).map((srv, idx) => (
              <ScrollReveal key={srv.id} delay={idx * 70}>
                <article className="luxury-card" style={{ height: '100%' }}>
                  <div className="card-media">
                    <img src={srv.image} alt={srv.title} />
                    <span className="card-pill">{srv.category}</span>
                  </div>
                  <div className="card-body">
                    <span className="card-meta">{srv.duration}</span>
                    <h3 className="card-title">{srv.title}</h3>
                    <p className="card-text">{srv.subtitle}</p>
                    <Link
                      to="/services"
                      className="editorial-link"
                      style={{ alignSelf: 'flex-start' }}
                    >
                      Explore Scope <ArrowRight size={14} />
                    </Link>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. OUR WORK / FEATURED REAL WEDDINGS */}
      <section className="section section-champagne">
        <div className="container">
          <ScrollReveal>
            <div style={{ textAlign: 'center', maxWidth: 680, margin: '0 auto 3.25rem' }}>
              <span className="eyebrow eyebrow-center">Selected Portfolio</span>
              <h2 className="heading-lg">
                Real Weddings &amp; <span className="italic-accent">Celebration Stories</span>
              </h2>
              <p className="lead-text" style={{ marginTop: '0.85rem' }}>
                From royal Udaipur palaces and misty Mahabaleshwar forests to rapid 20-day
                sustainable celebrations.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid-2" style={{ gap: '2rem', alignItems: 'stretch' }}>
            {featuredWork.map((item, idx) => (
              <ScrollReveal key={item.id} delay={idx * 80}>
                <Link to={`/our-work/${item.slug}`} style={{ display: 'block', height: '100%' }}>
                  <article className="luxury-card" style={{ height: '100%' }}>
                    <div className="card-media" style={{ aspectRatio: '16 / 10' }}>
                      <img src={item.heroImage} alt={`${item.couple} — ${item.title}`} />
                      <span className="card-pill">{item.category}</span>
                    </div>
                    <div className="card-body">
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', marginBottom: '0.55rem' }}>
                        <span className="card-meta" style={{ marginBottom: 0, display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                          <MapPin size={13} /> {item.location}
                        </span>
                        <div className="swatch-row" title="Celebration Color Story">
                          {item.palette.map((c) => (
                            <span key={c} className="swatch-dot" style={{ background: c }} />
                          ))}
                        </div>
                      </div>
                      <h3 className="card-title">{item.couple}: {item.title}</h3>
                      <p className="card-text">{item.excerpt}</p>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                          {item.venue} · {item.guests}
                        </span>
                        <span className="editorial-link">Read Story <ArrowRight size={14} /></span>
                      </div>
                    </div>
                  </article>
                </Link>
              </ScrollReveal>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <Link to="/our-work" className="btn btn-outline">
              View Complete Portfolio
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. PLANNING PROCESS */}
      <section className="section section-blush">
        <div className="container">
          <ScrollReveal>
            <div style={{ textAlign: 'center', maxWidth: 640, margin: '0 auto 3.25rem' }}>
              <span className="eyebrow eyebrow-center">How We Work</span>
              <h2 className="heading-lg">
                Effortless From First Call to{' '}
                <span className="italic-accent">Last Dance</span>
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid-4">
            {process.map((step, idx) => (
              <ScrollReveal key={step.step} delay={idx * 80}>
                <div className="process-card" style={{ height: '100%' }}>
                  <div className="process-number">{step.step}</div>
                  <h3 className="font-display" style={{ fontSize: '1.5rem', color: 'var(--color-plum)', marginBottom: '0.65rem' }}>
                    {step.title}
                  </h3>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.72 }}>
                    {step.summary}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. TESTIMONIAL SPOTLIGHT */}
      <section className="section section-ivory">
        <div className="container" style={{ maxWidth: 920 }}>
          <ScrollReveal>
            <div style={{ textAlign: 'center', marginBottom: '2.25rem' }}>
              <span className="eyebrow eyebrow-center">Kind Words</span>
              <h2 className="heading-lg">
                Loved Like <span className="italic-accent">Extended Family</span>
              </h2>
            </div>

            {activeQuote && (
              <div className="testimonial-spotlight">
                <div className="stars">
                  {Array.from({ length: activeQuote.rating }).map((_, i) => (
                    <Star key={i} size={18} fill="#F4AB6A" color="#F4AB6A" />
                  ))}
                </div>
                <blockquote
                  className="font-display"
                  style={{
                    fontSize: 'clamp(1.3rem, 2.2vw, 1.75rem)',
                    fontStyle: 'italic',
                    lineHeight: 1.55,
                    color: 'var(--color-plum)',
                    marginBottom: '1.75rem',
                  }}
                >
                  “{activeQuote.quote}”
                </blockquote>
                <div style={{ fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', fontSize: '0.78rem', color: 'var(--color-berry)' }}>
                  {activeQuote.couple}
                </div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                  {activeQuote.event} · {activeQuote.location}
                </div>

                <div style={{ display: 'flex', justifyContent: 'center', gap: '0.6rem', marginTop: '2rem' }}>
                  {featuredTestimonials.map((t, i) => (
                    <button
                      key={t.id}
                      type="button"
                      aria-label={`View testimonial from ${t.couple}`}
                      onClick={() => setActiveTestimonial(i)}
                      style={{
                        width: i === activeTestimonial ? 28 : 10,
                        height: 10,
                        borderRadius: '999px',
                        background: i === activeTestimonial ? 'var(--color-plum)' : 'var(--color-lavender)',
                        transition: 'all 0.3s ease',
                      }}
                    />
                  ))}
                </div>
              </div>
            )}

            <div style={{ textAlign: 'center', marginTop: '2.25rem' }}>
              <Link to="/testimonials" className="editorial-link">
                Read All Love Notes <ArrowRight size={14} />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 9. JOURNAL / BLOGS PREVIEW */}
      <section className="section section-lilac">
        <div className="container">
          <ScrollReveal>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '1.5rem', marginBottom: '2.75rem' }}>
              <div>
                <span className="eyebrow">From The Journal</span>
                <h2 className="heading-lg">
                  Notes on Design, <span className="italic-accent">Sustainability &amp; Love</span>
                </h2>
              </div>
              <Link to="/blogs" className="editorial-link">
                Explore Journal <ArrowRight size={14} />
              </Link>
            </div>
          </ScrollReveal>

          <div className="grid-3">
            {latestBlogs.map((blog, idx) => (
              <ScrollReveal key={blog.id} delay={idx * 70}>
                <Link to={`/blogs/${blog.slug}`} style={{ display: 'block', height: '100%' }}>
                  <article className="luxury-card" style={{ height: '100%' }}>
                    <div className="card-media">
                      <img src={blog.image} alt={blog.title} />
                      <span className="card-pill">{blog.category}</span>
                    </div>
                    <div className="card-body">
                      <span className="card-meta" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                        <Calendar size={12} /> {blog.date} · {blog.readTime}
                      </span>
                      <h3 className="card-title" style={{ fontSize: '1.45rem' }}>{blog.title}</h3>
                      <p className="card-text">{blog.excerpt}</p>
                      <span className="editorial-link" style={{ alignSelf: 'flex-start' }}>
                        Read Article <ArrowRight size={14} />
                      </span>
                    </div>
                  </article>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 10. FULL-WIDTH CTA BANNER */}
      <section className="section section-plum" style={{ textAlign: 'center', overflow: 'hidden' }}>
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(circle at 20% 30%, rgba(173,154,224,0.28), transparent 45%), radial-gradient(circle at 80% 70%, rgba(244,171,106,0.24), transparent 45%)',
          }}
        />
        <div className="container" style={{ position: 'relative', zIndex: 1, maxWidth: 760 }}>
          <ScrollReveal>
            <span className="eyebrow eyebrow-center eyebrow-light">Begin The Journey</span>
            <h2 className="heading-lg heading-light" style={{ marginBottom: '1.25rem' }}>
              Ready to Craft a Celebration{' '}
              <span className="italic-apricot">Uniquely Yours?</span>
            </h2>
            <p className="lead-text lead-light" style={{ marginBottom: '2.25rem' }}>
              Whether you envision a royal lakeside wedding in Udaipur, an intimate hill-station
              retreat, or a candlelit secret supper for fifty cherished guests—our Pune studio would
              love to listen.
            </p>
            <div className="hero-ctas">
              <button
                type="button"
                className="btn btn-apricot"
                onClick={() => openConsultation('Destination Wedding')}
              >
                Book a Consultation
                <ArrowRight size={15} />
              </button>
              <Link to="/connect" className="btn btn-outline-light">
                Visit Our Studio Details
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
