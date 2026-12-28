import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart, Compass, Leaf, Sparkles } from 'lucide-react';
import { useModal } from '../context/ModalContext';
import { FOUNDER, TEAM_MEMBERS } from '../data/team';
import CurvedTeamCarousel from '../components/CurvedTeamCarousel';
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

export default function AboutPage() {
  const { openConsultation } = useModal();

  const allPeople = useMemo(
    () => [
      {
        id: 'damini',
        name: FOUNDER.name,
        role: 'Founder',
        image: FOUNDER.image,
        secondaryImage: FOUNDER.secondaryImage,
        objectPosition: 'center top',
        paragraphs: FOUNDER.paragraphs,
      },
      ...TEAM_MEMBERS,
    ],
    []
  );

  const [selectedId, setSelectedId] = useState('damini');
  const activePerson = allPeople.find((p) => p.id === selectedId) || allPeople[0];

  return (
    <div>
      {/* 3D CURVED GALLERY HERO (Clean Blush Band) */}
      <section
        style={{
          position: 'relative',
          paddingTop: '7.5rem',
          paddingBottom: '3.25rem',
          overflow: 'hidden',
          backgroundColor: 'var(--color-blush-mist)',
        }}
      >
        <FloralAccent position="top-left" size={185} opacity={0.34} />
        <FloralAccent position="top-right" size={185} opacity={0.34} />

        <div className="container" style={{ maxWidth: 820, textAlign: 'center', position: 'relative', zIndex: 2, marginBottom: '2rem' }}>
          <span className="eyebrow eyebrow-center">About Us</span>
          <h1
            className="heading-xl"
            style={{
              color: 'var(--color-plum)',
              fontSize: 'clamp(2.25rem, 4.4vw, 3.65rem)',
              lineHeight: 1.12,
              marginBottom: '0.85rem',
            }}
          >
            Crafting Moments That <span className="italic-accent">Linger</span>
          </h1>
          <p className="lead-text" style={{ maxWidth: 640, margin: '0 auto' }}>
            Meet the Founder and the passionate minds behind Q Events &amp; Weddings—click any
            portrait in the gallery below to read their story.
          </p>
        </div>

        {/* Full-Width 3D Concave Curved Carousel */}
        <CurvedTeamCarousel
          items={allPeople}
          selectedId={selectedId}
          onSelect={(person) => setSelectedId(person.id)}
          speed={0.22}
        />

        {/* Quick Name Selector Pills */}
        <div className="container" style={{ marginTop: '1.75rem', position: 'relative', zIndex: 2 }}>
          <div className="filter-bar" style={{ marginBottom: 0 }}>
            {allPeople.map((person) => (
              <button
                key={person.id}
                type="button"
                className={`filter-pill ${selectedId === person.id ? 'active' : ''}`}
                onClick={() => setSelectedId(person.id)}
              >
                {person.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ACTIVE PERSON BIO SPOTLIGHT (Clean Pearl Band) */}
      <section
        className="section-compact"
        style={{
          overflow: 'hidden',
          padding: 'clamp(3rem, 5vw, 4.5rem) 0',
          backgroundColor: 'var(--color-ivory)',
        }}
      >
        <FloralAccent position="bottom-left" size={185} opacity={0.36} />

        <div className="container" style={{ maxWidth: 1040, position: 'relative', zIndex: 1 }}>
          <div
            key={activePerson.id}
            style={{
              background: 'rgba(230, 239, 248, 0.72)',
              borderRadius: '22px',
              padding: 'clamp(1.75rem, 3.5vw, 2.85rem)',
              boxShadow: 'var(--shadow-card)',
            }}
          >
            {/* Side-by-side Square Portrait(s) */}
            <div className="founder-photos-row" style={{ marginBottom: '2rem' }}>
              <div className="team-square-frame founder-square-lg">
                <img
                  src={activePerson.image}
                  alt={activePerson.name}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: activePerson.objectPosition || 'center top',
                  }}
                />
              </div>

              {activePerson.secondaryImage && (
                <div className="team-square-frame founder-square-sm">
                  <img
                    src={activePerson.secondaryImage}
                    alt={`${activePerson.name} receiving recognition award`}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: 'center 22%',
                    }}
                  />
                </div>
              )}
            </div>

            <div style={{ textAlign: 'center', marginBottom: activePerson.paragraphs.length ? '1.5rem' : 0 }}>
              <span className="eyebrow eyebrow-center">{activePerson.role}</span>
              <h2 className="heading-lg">{activePerson.name}</h2>
              {activePerson.paragraphs.length > 0 && <OrnamentalDivider />}
            </div>

            {activePerson.paragraphs.length > 0 && (
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns:
                    activePerson.paragraphs.length > 1
                      ? 'repeat(auto-fit, minmax(300px, 1fr))'
                      : '1fr',
                  gap: '1.15rem 2.5rem',
                  maxWidth: activePerson.paragraphs.length === 1 ? 740 : undefined,
                  margin: '0 auto 1.75rem',
                }}
              >
                {activePerson.paragraphs.map((para, i) => (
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
            )}

            <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => openConsultation('Destination Wedding')}
              >
                Speak With Damini’s Studio
                <ArrowRight size={15} />
              </button>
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
