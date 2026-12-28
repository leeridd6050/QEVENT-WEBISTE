import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart, Compass, Leaf, Sparkles } from 'lucide-react';
import { useModal } from '../context/ModalContext';
import { FOUNDER, TEAM_MEMBERS } from '../data/team';
import ScrollReveal from '../components/ScrollReveal';
import OrnamentalDivider from '../components/OrnamentalDivider';
import FloralAccent from '../components/FloralAccent';

const PILLARS = [
  {
    icon: Heart,
    title: 'Extended-Family Warmth',
    text: 'We move through your celebration with calm care—looking out for grandparents, friends, and quiet emotional moments alike.',
  },
  {
    icon: Sparkles,
    title: 'Story-Driven Design',
    text: 'When most people see weddings as events, we see stories waiting to be told through light, scent, florals, and texture.',
  },
  {
    icon: Compass,
    title: 'Seamless Global Execution',
    text: 'From overseas couples to dual-property palace weekends, our logistics and vendor alignment run with quiet precision.',
  },
  {
    icon: Leaf,
    title: 'Mindful Sustainability',
    text: 'Beauty and responsibility coexist effortlessly—from living potted blooms and local artisans to zero-plastic hospitality.',
  },
];

function PopPhotoFirst({ children, className = '', delay = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.unobserve(el);
        }
      },
      { threshold: 0.14 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`pop-photo-reveal ${visible ? 'is-visible' : ''} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}

export default function AboutPage() {
  const { openConsultation } = useModal();
  const timelineRef = useRef(null);
  const [timelineProgress, setTimelineProgress] = useState(0);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const el = timelineRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const vh = window.innerHeight || 800;
        const total = Math.max(1, rect.height - vh * 0.35);
        const p = Math.min(1, Math.max(0, (vh * 0.55 - rect.top) / total));
        setTimelineProgress(p);
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div>
      {/* Compact Page Hero */}
      <section className="page-hero" style={{ padding: '7.75rem 0 3.25rem' }}>
        <FloralAccent position="top-left" size={175} opacity={0.32} light />
        <FloralAccent position="bottom-right" size={175} opacity={0.32} light />
        <div className="container" style={{ maxWidth: 800, position: 'relative', zIndex: 1 }}>
          <span className="eyebrow eyebrow-center eyebrow-light">About Us</span>
          <h1 className="heading-xl heading-light">
            Crafting Moments That <span className="italic-apricot">Linger</span>
          </h1>
          <p className="hero-subtitle" style={{ marginBottom: 0 }}>
            Rooted in hospitality, shaped by artistry, and driven by the belief that the most
            unforgettable celebrations feel deeply personal.
          </p>
        </div>
      </section>

      {/* UNIFIED SCROLL TIMELINE: BALANCED ACROSS ALL 6 PALETTE COLORS */}
      <section
        className="section-compact"
        style={{
          overflow: 'hidden',
          padding: 'clamp(2.75rem, 4.5vw, 4rem) 0 clamp(3.5rem, 5vw, 5rem)',
          background:
            'radial-gradient(circle at 16% 14%, rgba(184, 212, 240, 0.36), transparent 46%), radial-gradient(circle at 84% 48%, rgba(247, 224, 143, 0.3), transparent 46%), radial-gradient(circle at 20% 86%, rgba(189, 43, 111, 0.12), transparent 46%), linear-gradient(180deg, #EFEFEF 0%, #EAF2FB 50%, #F7EFF3 100%)',
        }}
      >
        <FloralAccent position="top-right" size={190} opacity={0.38} />
        <FloralAccent position="bottom-left" size={190} opacity={0.38} />

        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div ref={timelineRef} className="team-timeline">
            {/* Continuous Olive -> Buttercup -> Burgundy Scroll Spine */}
            <div className="team-timeline-track" style={{ background: 'rgba(58, 66, 35, 0.14)' }} aria-hidden="true">
              <div
                className="team-timeline-fill"
                style={{
                  height: `${(timelineProgress * 100).toFixed(2)}%`,
                  background: 'linear-gradient(180deg, #8B2849 0%, #B0B95A 50%, #BD2B6F 100%)',
                }}
              />
              <div
                className="team-timeline-dot"
                style={{
                  top: `${(timelineProgress * 100).toFixed(2)}%`,
                  background: '#8B2849',
                  boxShadow: '0 0 0 6px rgba(176, 185, 90, 0.28), 0 0 16px rgba(139, 40, 73, 0.45)',
                }}
              />
            </div>

            {/* 1. FOUNDER — DAMINI OBEROI */}
            <div style={{ position: 'relative', zIndex: 2, marginBottom: '3.25rem' }}>
              <div
                style={{
                  background: 'linear-gradient(145deg, rgba(252, 246, 222, 0.92), rgba(239, 239, 239, 0.94))',
                  borderRadius: '22px',
                  padding: 'clamp(1.75rem, 3.5vw, 2.75rem)',
                  boxShadow: '0 16px 42px rgba(139, 40, 73, 0.08)',
                  maxWidth: 1040,
                  margin: '0 auto',
                }}
              >
                {/* Pop-up Photos First */}
                <div className="founder-photos-row" style={{ marginBottom: '2rem' }}>
                  <PopPhotoFirst delay={0}>
                    <div className="team-square-frame founder-square-lg">
                      <img
                        src={FOUNDER.image}
                        alt={FOUNDER.name}
                        style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }}
                      />
                    </div>
                  </PopPhotoFirst>

                  {FOUNDER.secondaryImage && (
                    <PopPhotoFirst delay={120}>
                      <div className="team-square-frame founder-square-sm">
                        <img
                          src={FOUNDER.secondaryImage}
                          alt={`${FOUNDER.name} receiving recognition award`}
                          style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 22%' }}
                        />
                      </div>
                    </PopPhotoFirst>
                  )}
                </div>

                {/* Then Smoothly Reveal Founder Information */}
                <ScrollReveal delay={200}>
                  <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
                    <span className="eyebrow eyebrow-center">Founder</span>
                    <h2 className="heading-lg">{FOUNDER.name}</h2>
                    <OrnamentalDivider />
                  </div>

                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                      gap: '1.15rem 2.5rem',
                      marginBottom: '1.75rem',
                    }}
                  >
                    {FOUNDER.paragraphs.map((para, i) => (
                      <p
                        key={i}
                        className="lead-text"
                        style={{
                          fontSize: '0.98rem',
                          lineHeight: 1.82,
                          color: i === 0 ? 'var(--text-primary)' : 'var(--text-secondary)',
                        }}
                      >
                        {para}
                      </p>
                    ))}
                  </div>

                  <div style={{ textAlign: 'center' }}>
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => openConsultation('Destination Wedding')}
                    >
                      Speak With Damini’s Studio
                      <ArrowRight size={15} />
                    </button>
                  </div>
                </ScrollReveal>
              </div>
            </div>

            {/* 2. MEET THE TEAM HEADING */}
            <div style={{ position: 'relative', zIndex: 2, textAlign: 'center', maxWidth: 680, margin: '0 auto 2.5rem' }}>
              <ScrollReveal>
                <h2 className="heading-lg">
                  Meet The <span className="italic-accent">Team</span>
                </h2>
                <OrnamentalDivider />
              </ScrollReveal>
            </div>

            {/* 3. TEAM TIMELINE CARDS (Balanced across Sky Blue, Buttercup, Tulip Rose & Olive Sage) */}
            <div className="team-timeline-list" style={{ gap: '2.25rem' }}>
              {TEAM_MEMBERS.map((member, idx) => {
                const isRight = idx % 2 === 1;
                const cardBgs = [
                  'rgba(233, 242, 251, 0.92)', // Sky Blue
                  'rgba(252, 246, 222, 0.92)', // Buttercup
                  'rgba(247, 235, 241, 0.92)', // Tulip Rose
                  'rgba(239, 242, 228, 0.92)', // Olive Sage
                ];
                return (
                  <article
                    key={member.id}
                    className={`timeline-member-row ${isRight ? 'is-right' : 'is-left'}`}
                  >
                    <span
                      className="timeline-node"
                      style={{ background: idx % 2 === 0 ? '#8B2849' : '#B0B95A' }}
                      aria-hidden="true"
                    />
                    <div className="timeline-card">
                      <div
                        className="timeline-card-inner"
                        style={{
                          background: cardBgs[idx % cardBgs.length],
                          boxShadow: '0 14px 36px rgba(58, 66, 35, 0.08)',
                        }}
                      >
                        {/* Photo pops in first */}
                        <PopPhotoFirst delay={0}>
                          <div className="team-square-wrap">
                            <div className="team-square-frame">
                              <img
                                src={member.image}
                                alt={`${member.name} — ${member.role}`}
                                style={{
                                  width: '100%',
                                  height: '100%',
                                  objectFit: 'cover',
                                  objectPosition: member.objectPosition || 'center top',
                                }}
                              />
                            </div>
                          </div>
                        </PopPhotoFirst>

                        {/* Information glides in smoothly right after */}
                        <ScrollReveal delay={180}>
                          <div className="timeline-bio">
                            <span className="eyebrow eyebrow-center" style={{ marginBottom: '0.45rem' }}>
                              {member.role}
                            </span>
                            <h3
                              className="heading-lg"
                              style={{
                                fontSize: 'clamp(1.75rem, 2.6vw, 2.25rem)',
                                marginBottom: member.paragraphs.length ? '0.85rem' : 0,
                              }}
                            >
                              {member.name}
                            </h3>
                            {member.paragraphs.length > 0 && (
                              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.72rem' }}>
                                {member.paragraphs.map((p, pIdx) => (
                                  <p
                                    key={pIdx}
                                    style={{
                                      fontSize: '0.93rem',
                                      lineHeight: 1.75,
                                      color: 'var(--text-secondary)',
                                    }}
                                  >
                                    {p}
                                  </p>
                                ))}
                              </div>
                            )}
                          </div>
                        </ScrollReveal>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* PILLARS */}
      <section className="section-compact section-lilac" style={{ overflow: 'hidden', padding: 'clamp(3rem, 5vw, 4.5rem) 0' }}>
        <FloralAccent position="top-right" size={175} opacity={0.4} />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <ScrollReveal>
            <div style={{ textAlign: 'center', maxWidth: 660, margin: '0 auto 2.5rem' }}>
              <span className="eyebrow eyebrow-center">What Guides Us</span>
              <h2 className="heading-lg">
                Four Pillars of the <span className="italic-accent">Q Atelier</span>
              </h2>
              <OrnamentalDivider />
            </div>
          </ScrollReveal>

          <div className="grid-4">
            {PILLARS.map((p, idx) => {
              const Icon = p.icon;
              return (
                <ScrollReveal key={p.title} delay={idx * 70}>
                  <div className="process-card" style={{ height: '100%' }}>
                    <div
                      style={{
                        width: 46,
                        height: 46,
                        borderRadius: '50%',
                        background: 'var(--color-plum)',
                        color: 'var(--color-apricot)',
                        display: 'grid',
                        placeItems: 'center',
                        marginBottom: '1.25rem',
                      }}
                    >
                      <Icon size={20} />
                    </div>
                    <h3 className="font-display" style={{ fontSize: '1.45rem', color: 'var(--color-plum)', marginBottom: '0.6rem' }}>
                      {p.title}
                    </h3>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.72 }}>
                      {p.text}
                    </p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>

          <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
            <Link to="/our-work" className="btn btn-outline">
              Explore Our Work <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
