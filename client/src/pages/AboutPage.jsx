import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart, Compass, Leaf, Sparkles } from 'lucide-react';
import { api } from '../api/client';
import { useModal } from '../context/ModalContext';
import ScrollReveal from '../components/ScrollReveal';
import OrnamentalDivider from '../components/OrnamentalDivider';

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

const DEFAULT_FOUNDER_IMG =
  'https://ik.imagekit.io/r005dd/q%20envents/team/WhatsApp%20Image%202026-12-28%20at%2012.13.30%20PM.jpeg?updatedAt=1798441631057';

export default function AboutPage() {
  const { openConsultation } = useModal();
  const [teamPhotos, setTeamPhotos] = useState([]);
  const [founderImg, setFounderImg] = useState(DEFAULT_FOUNDER_IMG);

  useEffect(() => {
    api
      .getOverview()
      .then((res) => {
        if (res.brand?.founderImage) setFounderImg(res.brand.founderImage);
      })
      .catch(() => {});

    api
      .getMediaAll()
      .then((res) => {
        if (res.groups?.team?.length) {
          setTeamPhotos(res.groups.team);
        }
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <div>
      <section className="page-hero">
        <div className="container" style={{ maxWidth: 800 }}>
          <span className="eyebrow eyebrow-center eyebrow-light">Our Story · Est. 2006</span>
          <h1 className="heading-xl heading-light">
            Crafting Moments That <span className="italic-apricot">Linger</span>
          </h1>
          <p className="hero-subtitle" style={{ marginBottom: 0 }}>
            Rooted in hospitality, shaped by artistry, and driven by the belief that the most
            unforgettable celebrations feel deeply personal.
          </p>
        </div>
      </section>

      <section className="section section-ivory">
        <div className="container">
          <div className="grid-2">
            <ScrollReveal className="image-accent-wrap">
              <div className="arch-frame" style={{ aspectRatio: '3 / 4', maxWidth: 460, margin: '0 auto' }}>
                <img src={founderImg} alt="Damini Oberoi & Q Events & Weddings studio" />
              </div>
            </ScrollReveal>

            <ScrollReveal delay={120}>
              <span className="eyebrow">Founder &amp; Creative Director</span>
              <h2 className="heading-lg" style={{ marginBottom: '1.25rem' }}>
                Damini Oberoi
              </h2>
              <p className="lead-text" style={{ marginBottom: '1.1rem' }}>
                Damini’s journey began in a bustling hotelier family, where hospitality was never a
                checklist—it was a way of welcoming people into warmth and wonder. Watching her
                mother effortlessly transform grand hotels and intimate rooms sparked an enduring
                love for spatial design.
              </p>
              <p className="lead-text" style={{ marginBottom: '1.1rem' }}>
                With a formal degree in Hospitality and roots in Food &amp; Beverage, she initially
                built a catering enterprise before planning her brother’s wedding—an experience that
                illuminated her natural gift for calm orchestration and storytelling.
              </p>
              <p className="lead-text" style={{ marginBottom: '1.85rem' }}>
                Since founding <strong>Q Events &amp; Weddings</strong> in Pune in 2006, Damini and
                her team have grown into a sought-after boutique luxury planning studio crafting
                bespoke weddings and celebrations across India and worldwide.
              </p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => openConsultation('Destination Wedding')}
              >
                Speak With Damini’s Studio
                <ArrowRight size={15} />
              </button>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* LIVE TEAM GALLERY FROM IMAGEKIT /q envents/team */}
      {teamPhotos.length > 0 && (
        <section className="section section-champagne">
          <div className="container">
            <ScrollReveal>
              <div style={{ textAlign: 'center', maxWidth: 680, margin: '0 auto 3rem' }}>
                <span className="eyebrow eyebrow-center">The #DreamTeam</span>
                <h2 className="heading-lg">
                  The Hearts Behind <span className="italic-accent">Every Celebration</span>
                </h2>
                <p className="lead-text" style={{ marginTop: '0.65rem' }}>
                  Loaded live from your ImageKit <code>/q envents/team</code> collection ({teamPhotos.length} photos).
                </p>
              </div>
            </ScrollReveal>

            <div className="grid-3">
              {teamPhotos.map((photo, idx) => (
                <ScrollReveal key={photo.fileId} delay={(idx % 3) * 60}>
                  <div
                    className="arch-frame"
                    style={{
                      aspectRatio: '3 / 4',
                      boxShadow: 'var(--shadow-soft)',
                      background: '#fff',
                    }}
                  >
                    <img
                      src={photo.url}
                      alt={`Q Events & Weddings team member ${idx + 1}`}
                      loading="lazy"
                      style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }}
                    />
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section section-lilac">
        <div className="container">
          <ScrollReveal>
            <div style={{ textAlign: 'center', maxWidth: 660, margin: '0 auto 3rem' }}>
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
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.72 }}>
                      {p.text}
                    </p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section-ivory">
        <div className="container" style={{ maxWidth: 960 }}>
          <ScrollReveal>
            <div className="testimonial-spotlight">
              <span className="eyebrow eyebrow-center">Our Aesthetic DNA</span>
              <h2 className="heading-lg" style={{ marginBottom: '1rem' }}>
                Inspired by Twilight, <span className="italic-accent">Lilies &amp; Candlelight</span>
              </h2>
              <p className="lead-text" style={{ maxWidth: 680, margin: '0 auto 2rem' }}>
                Every space we compose honors balance: the poise of deep plum, the tenderness of
                soft lavender and blush petals, the warmth of apricot glow, and the quiet luxury of
                champagne cream.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1rem' }}>
                {[
                  { hex: '#AD9AE0', name: 'Soft Lavender' },
                  { hex: '#512C5F', name: 'Royal Plum' },
                  { hex: '#9A4969', name: 'Dusty Berry' },
                  { hex: '#EC9B9F', name: 'Blush Petal' },
                  { hex: '#F4AB6A', name: 'Warm Apricot' },
                  { hex: '#F7DDB0', name: 'Champagne Cream' },
                ].map((sw) => (
                  <div
                    key={sw.hex}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '0.45rem',
                      width: 112,
                    }}
                  >
                    <span
                      style={{
                        width: 68,
                        height: 68,
                        borderRadius: '14px',
                        background: sw.hex,
                        border: '2px solid #fff',
                        boxShadow: '0 8px 20px rgba(81,44,95,0.14)',
                      }}
                    />
                    <span style={{ fontSize: '0.74rem', fontWeight: 600, color: 'var(--color-plum)' }}>
                      {sw.name}
                    </span>
                    <span style={{ fontSize: '0.68rem', color: 'var(--text-muted)', letterSpacing: '0.08em' }}>
                      {sw.hex}
                    </span>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: '2.5rem' }}>
                <Link to="/our-work" className="btn btn-outline">
                  See Our Stories Come to Life <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
