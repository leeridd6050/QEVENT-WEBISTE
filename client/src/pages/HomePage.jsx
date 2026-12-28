import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star } from 'lucide-react';
import { api } from '../api/client';
import { useModal } from '../context/ModalContext';
import ParticleRays from '../components/ParticleRays';
import PetalShower from '../components/PetalShower';
import TextPressure from '../components/TextPressure';
import { HeroScrollRibbon, CardFanSection } from '../components/ScrollShowcase';
import ScrollReveal from '../components/ScrollReveal';
import OrnamentalDivider from '../components/OrnamentalDivider';
import FloralAccent from '../components/FloralAccent';

export default function HomePage() {
  const [data, setData] = useState(null);
  const [media, setMedia] = useState({ weddings: [], envents: [], birthday: [] });
  const [loading, setLoading] = useState(true);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [heroScroll, setHeroScroll] = useState(0);
  const { openConsultation } = useModal();

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const vh = window.innerHeight || 800;
        setHeroScroll(Math.min(1, Math.max(0, window.scrollY / (vh * 0.72))));
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const showcaseItems = useMemo(() => {
    const pick = (arr, label, to) =>
      (arr || []).slice(0, 4).map((p, i) => ({
        id: p.fileId || `${label}-${i}`,
        src: p.url,
        label,
        to,
      }));
    const combined = [
      ...pick(media.weddings, 'Weddings', '/our-work?section=weddings'),
      ...pick(media.envents, 'Events', '/our-work?section=envents'),
      ...pick(media.birthday, 'Birthdays', '/our-work?section=birthday'),
    ];
    if (combined.length > 0) return combined;
    return [
      {
        id: 'fb-1',
        src: 'https://ik.imagekit.io/r005dd/q%20envents/weddings/Screenshot%202026-12-01%20190052.png?updatedAt=1798441857329',
        label: 'Weddings',
        to: '/our-work?section=weddings',
      },
      {
        id: 'fb-2',
        src: 'https://ik.imagekit.io/r005dd/q%20envents/envents/Screenshot%202026-12-01%20190252.png?updatedAt=1798441776254',
        label: 'Events',
        to: '/our-work?section=envents',
      },
      {
        id: 'fb-3',
        src: 'https://ik.imagekit.io/r005dd/q%20envents/birthday/Screenshot%202026-12-01%20192852.png?updatedAt=1798441820115',
        label: 'Birthdays',
        to: '/our-work?section=birthday',
      },
    ];
  }, [media]);

  useEffect(() => {
    Promise.all([
      api.getOverview(),
      api.getMediaAll().catch(() => ({ groups: { weddings: [], envents: [], birthday: [] } })),
    ])
      .then(([overview, mediaRes]) => {
        setData(overview);
        if (mediaRes?.groups) setMedia(mediaRes.groups);
      })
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

  const { brand, process, featuredTestimonials } = data;
  const activeQuote = featuredTestimonials[activeTestimonial] || featuredTestimonials[0];

  const signatureCollections = [
    {
      id: 'weddings',
      title: 'Weddings',
      eyebrow: 'Destination & Intimate',
      subtitle: 'Royal palaces, misty hillside vows, and multi-day celebrations orchestrated with warmth and artistry.',
      image:
        media.weddings?.[1]?.url ||
        'https://ik.imagekit.io/r005dd/q%20envents/weddings/Screenshot%202026-12-01%20190052.png?updatedAt=1798441857329',
      to: '/our-work?section=weddings',
      count: media.weddings?.length || 18,
    },
    {
      id: 'envents',
      title: 'Events',
      eyebrow: 'Curated Experiences',
      subtitle: 'Elevated soirées, cocktail evenings, welcome teas, and bespoke gatherings styled down to every detail.',
      image:
        media.envents?.[0]?.url ||
        'https://ik.imagekit.io/r005dd/q%20envents/envents/Screenshot%202026-12-01%20190252.png?updatedAt=1798441776254',
      to: '/our-work?section=envents',
      count: media.envents?.length || 11,
    },
    {
      id: 'birthday',
      title: 'Birthdays',
      eyebrow: 'Private Celebrations',
      subtitle: 'Milestone birthdays, joyful children’s wonderlands, and intimate family celebrations made unforgettable.',
      image:
        media.birthday?.[6]?.url ||
        'https://ik.imagekit.io/r005dd/q%20envents/birthday/Screenshot%202026-12-01%20192852.png?updatedAt=1798441820115',
      to: '/our-work?section=birthday',
      count: media.birthday?.length || 12,
    },
  ];

  return (
    <div>
      {/* 1. AIRY SKY BLUE, PEARL & OLIVE BOTANICAL HERO: RAYS -> PETALS -> UNIFORM TEXT */}
      <section className="hero hero-light">
        {/* Stage 1: ParticleRays in Sky Blue & Buttercup over Clean Pearl/Sky Canvas */}
        <div className="hero-rays-layer" style={{ opacity: 0.72 }} aria-hidden="true">
          <ParticleRays
            color="#B8D4F0"
            particleColor="#F7E08F"
            intensity={0.78}
            spread={1.25}
            length={1.08}
            rayCount={14}
            particleCount={11000}
            particleSize={1}
            speed={0.85}
            sparkle={1.15}
            rippleStrength={1}
            intro={true}
            introDuration={1.6}
            lightMode={true}
          />
        </div>

        {/* Stage 2: Drifting & Rotating Petals */}
        <PetalShower count={62} delayMs={600} sizeMultiplier={1.2} />

        {/* Stage 3: Single-Color Uniform Typography Entrance */}
        <div
          className="container hero-content"
          style={{
            maxWidth: 1120,
            zIndex: 5,
            paddingBottom: '5.5rem',
            transform: `translateY(${-heroScroll * 36}px) scale(${1 - heroScroll * 0.06})`,
            opacity: Math.max(0.15, 1 - heroScroll * 1.1),
            filter: heroScroll > 0.1 ? `blur(${(heroScroll * 4).toFixed(1)}px)` : 'none',
          }}
        >
          <h1 className="hero-seq-title" style={{ margin: 0 }}>
            <TextPressure
              text="Marriages are made in heaven."
              fontFamily="var(--font-display)"
              textColor="#8B2849"
              pressureColor=""
              flex={false}
              width={false}
              weight={true}
              italic={false}
              alpha={false}
              stroke={false}
              radius={0.42}
              smoothing={0.78}
              idle="pulse"
              idleSpeed={0.55}
              clickRipple={true}
              minFontSize={24}
              maxFontSize={56}
            />
            <div style={{ marginTop: '0.55rem' }}>
              <TextPressure
                text="But weddings? They happen right here on Earth"
                fontFamily="var(--font-display)"
                textColor="#4B552B"
                pressureColor=""
                flex={false}
                width={false}
                weight={true}
                italic={false}
                alpha={false}
                stroke={false}
                radius={0.42}
                smoothing={0.78}
                idle="pulse"
                idleSpeed={0.55}
                clickRipple={true}
                minFontSize={19}
                maxFontSize={40}
              />
            </div>
          </h1>

          <p
            className="hero-subtitle hero-seq-sub"
            style={{
              maxWidth: 660,
              fontFamily: 'var(--font-sans)',
              fontSize: 'clamp(1.06rem, 1.5vw, 1.22rem)',
              color: 'var(--text-secondary)',
              lineHeight: 1.75,
              margin: '1.4rem auto 2.4rem',
              fontWeight: 400,
            }}
          >
            with a little magic, a lot of detail, and a team that makes it unforgettable.
          </p>

          <div className="hero-ctas hero-seq-ctas">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => openConsultation('Destination Wedding')}
            >
              Book a Consultation
              <ArrowRight size={15} />
            </button>
            <Link to="/our-work" className="btn btn-outline">
              Explore Our Work
            </Link>
          </div>
        </div>

        {/* Curved Sweeping Photo Arc beneath Hero Text (glides & zooms smoothly on scroll) */}
        <HeroScrollRibbon photos={showcaseItems} scrollProgress={heroScroll} />
      </section>

      {/* 2. 3D PERSPECTIVE CARD FAN SECTION (matches video scroll pull-out reference) */}
      <CardFanSection items={showcaseItems} />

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

      {/* 4. COLLECTIONS IN PROPER ORDER: WEDDINGS, EVENTS, BIRTHDAYS */}
      <section className="section section-sky" style={{ overflow: 'hidden' }}>
        <FloralAccent position="bottom-left" size={185} opacity={0.4} />

        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <ScrollReveal>
            <div style={{ textAlign: 'center', maxWidth: 680, margin: '0 auto 3.25rem' }}>
              <span className="eyebrow eyebrow-center">Our Work</span>
              <h2 className="heading-lg">
                Weddings, Events &amp; <span className="italic-accent">Birthdays</span>
              </h2>
              <OrnamentalDivider />
              <p className="lead-text" style={{ marginTop: '0.85rem' }}>
                Thoughtfully organized into distinct collections—explore every moment crafted by
                our studio.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid-3">
            {signatureCollections.map((col, idx) => (
              <ScrollReveal key={col.id} delay={idx * 90}>
                <Link to={col.to} style={{ display: 'block', height: '100%' }}>
                  <article className="luxury-card" style={{ height: '100%' }}>
                    <div className="card-media" style={{ aspectRatio: '4 / 5' }}>
                      <img src={col.image} alt={col.title} />
                      <span className="card-pill">{col.eyebrow}</span>
                    </div>
                    <div className="card-body">
                      <span className="card-meta">{col.count} Moments</span>
                      <h3 className="card-title" style={{ fontSize: '1.95rem' }}>{col.title}</h3>
                      <p className="card-text">{col.subtitle}</p>
                      <span className="editorial-link" style={{ alignSelf: 'flex-start' }}>
                        Explore {col.title} <ArrowRight size={14} />
                      </span>
                    </div>
                  </article>
                </Link>
              </ScrollReveal>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <Link to="/our-work" className="btn btn-outline">
              View All Celebrations
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. PLANNING PROCESS */}
      <section className="section section-blush" style={{ overflow: 'hidden' }}>
        <FloralAccent position="top-left" size={175} opacity={0.42} />

        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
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
                  <h3 className="font-display" style={{ fontSize: '1.45rem', color: 'var(--color-plum)', marginBottom: '0.65rem' }}>
                    {step.title}
                  </h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.72 }}>
                    {step.summary}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. TESTIMONIAL SPOTLIGHT */}
      <section className="section section-lilac" style={{ overflow: 'hidden' }}>
        <FloralAccent position="bottom-right" size={190} opacity={0.45} />

        <div className="container" style={{ maxWidth: 920, position: 'relative', zIndex: 1 }}>
          <ScrollReveal>
            <div style={{ textAlign: 'center', marginBottom: '2.25rem' }}>
              <span className="eyebrow eyebrow-center">Kind Words</span>
              <h2 className="heading-lg">
                Loved Like <span className="italic-accent">Extended Family</span>
              </h2>
            </div>

            {activeQuote && (
              <div className="testimonial-spotlight" style={{ overflow: 'hidden' }}>
                <FloralAccent position="top-left" size={135} opacity={0.38} />
                <div style={{ position: 'relative', zIndex: 1 }}>
                  <div className="stars">
                    {Array.from({ length: activeQuote.rating }).map((_, i) => (
                      <Star key={i} size={18} fill="#F4AB6A" color="#F4AB6A" />
                    ))}
                  </div>
                  <blockquote
                    className="font-display"
                    style={{
                      fontSize: 'clamp(1.25rem, 2.1vw, 1.65rem)',
                      fontStyle: 'italic',
                      lineHeight: 1.6,
                      color: 'var(--color-plum)',
                      marginBottom: '1.75rem',
                    }}
                  >
                    “{activeQuote.quote}”
                  </blockquote>
                  <div style={{ fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', fontSize: '0.78rem', color: 'var(--color-berry)' }}>
                    {activeQuote.couple}
                  </div>
                  <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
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
                          background: i === activeTestimonial ? 'var(--color-plum)' : 'var(--color-sky)',
                          transition: 'all 0.3s ease',
                        }}
                      />
                    ))}
                  </div>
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

      {/* 8. FULL-WIDTH CTA BANNER */}
      <section className="section section-plum" style={{ textAlign: 'center', overflow: 'hidden' }}>
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(circle at 18% 28%, rgba(184,212,240,0.22), transparent 44%), radial-gradient(circle at 82% 72%, rgba(244,171,106,0.22), transparent 44%)',
          }}
        />
        <FloralAccent position="top-left" size={200} opacity={0.28} light />
        <FloralAccent position="bottom-right" size={200} opacity={0.28} light />

        <div className="container" style={{ position: 'relative', zIndex: 1, maxWidth: 760 }}>
          <ScrollReveal>
            <span className="eyebrow eyebrow-center eyebrow-light">Begin The Journey</span>
            <h2 className="heading-lg heading-light" style={{ marginBottom: '1.25rem' }}>
              Ready to Craft a Celebration{' '}
              <span className="italic-apricot">Uniquely Yours?</span>
            </h2>
            <p className="lead-text lead-light" style={{ marginBottom: '2.25rem' }}>
              Whether you envision a royal destination wedding, a curated soirée, or a joyful
              milestone birthday—our Pune studio would love to bring your story to life.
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
