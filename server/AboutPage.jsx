import React from 'react';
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

export default function AboutPage() {
    const { openConsultation } = useModal();

    return (
        <div>
            {/* Page Hero */}
            <section className="page-hero">
                <FloralAccent position="top-left" size={185} opacity={0.3} light />
                <FloralAccent position="bottom-right" size={185} opacity={0.3} light />
                <div className="container" style={{ maxWidth: 800, position: 'relative', zIndex: 1 }}>
                    <span className="eyebrow eyebrow-center eyebrow-light">About Us · Est. 2006</span>
                    <h1 className="heading-xl heading-light">
                        Crafting Moments That <span className="italic-apricot">Linger</span>
                    </h1>
                    <p className="hero-subtitle" style={{ marginBottom: 0 }}>
                        Rooted in hospitality, shaped by artistry, and driven by the belief that the most
                        unforgettable celebrations feel deeply personal.
                    </p>
                </div>
            </section>

            {/* ABOUT — DAMINI OBEROI */}
            <section className="section section-ivory" style={{ overflow: 'hidden' }}>
                <FloralAccent position="top-right" size={200} opacity={0.4} />
                <FloralAccent position="bottom-left" size={175} opacity={0.34} />

                <div className="container" style={{ position: 'relative', zIndex: 1 }}>
                    <div className="grid-2" style={{ alignItems: 'start', gap: 'clamp(2.5rem, 5vw, 4.5rem)' }}>
                        <ScrollReveal className="image-accent-wrap" delay={60}>
                            <div
                                className="arch-frame"
                                style={{
                                    aspectRatio: '4 / 5',
                                    maxWidth: 460,
                                    margin: '0 auto',
                                    position: 'sticky',
                                    top: '7rem',
                                }}
                            >
                                <img
                                    src={FOUNDER.image}
                                    alt={FOUNDER.name}
                                    style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }}
                                />
                            </div>
                        </ScrollReveal>

                        <ScrollReveal delay={120}>
                            <span className="eyebrow">About · {FOUNDER.role}</span>
                            <h2 className="heading-lg" style={{ marginBottom: '0.75rem' }}>
                                {FOUNDER.name}
                            </h2>
                            <div
                                style={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '0.5rem',
                                    padding: '0.4rem 1rem',
                                    borderRadius: '999px',
                                    background: 'var(--color-sky-mist)',
                                    border: '1px solid var(--border-sky)',
                                    color: 'var(--color-plum)',
                                    fontSize: '0.72rem',
                                    fontWeight: 600,
                                    letterSpacing: '0.16em',
                                    textTransform: 'uppercase',
                                    marginBottom: '1.75rem',
                                }}
                            >
                                <Sparkles size={13} color="#9A4969" />
                                {FOUNDER.badge}
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem', marginBottom: '2.25rem' }}>
                                {FOUNDER.paragraphs.map((para, i) => (
                                    <p
                                        key={i}
                                        className="lead-text"
                                        style={{
                                            fontSize: '1.01rem',
                                            lineHeight: 1.85,
                                            color: i === 0 ? 'var(--text-primary)' : 'var(--text-secondary)',
                                        }}
                                    >
                                        {para}
                                    </p>
                                ))}
                            </div>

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

            {/* MEET THE TEAM */}
            <section className="section section-sky" style={{ overflow: 'hidden' }}>
                <FloralAccent position="top-left" size={190} opacity={0.42} />
                <FloralAccent position="bottom-right" size={185} opacity={0.4} />

                <div className="container" style={{ position: 'relative', zIndex: 1 }}>
                    <ScrollReveal>
                        <div style={{ textAlign: 'center', maxWidth: 680, margin: '0 auto 3.5rem' }}>
                            <span className="eyebrow eyebrow-center">The #DreamTeam</span>
                            <h2 className="heading-lg">
                                Meet The <span className="italic-accent">Team</span>
                            </h2>
                            <OrnamentalDivider />
                            <p className="lead-text" style={{ marginTop: '0.7rem' }}>
                                The intuitive, passionate, and detail-driven hearts behind every unforgettable
                                celebration.
                            </p>
                        </div>
                    </ScrollReveal>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
                        {TEAM_MEMBERS.map((member, idx) => (
                            <ScrollReveal key={member.id} delay={idx * 80}>
                                <article
                                    className="grid-2"
                                    style={{
                                        background: '#fff',
                                        borderRadius: '22px',
                                        border: '1px solid var(--border-sky)',
                                        boxShadow: 'var(--shadow-card)',
                                        overflow: 'hidden',
                                        gap: 0,
                                        alignItems: 'stretch',
                                    }}
                                >
                                    <div
                                        style={{
                                            order: idx % 2 === 1 ? 2 : 1,
                                            minHeight: 420,
                                            maxHeight: 580,
                                            position: 'relative',
                                            overflow: 'hidden',
                                            display: member.isCircularPortrait ? 'grid' : 'block',
                                            placeItems: member.isCircularPortrait ? 'center' : undefined,
                                            background: member.isCircularPortrait
                                                ? 'linear-gradient(145deg, var(--color-ivory) 0%, var(--color-sky-mist) 55%, var(--color-lilac-mist) 100%)'
                                                : undefined,
                                            padding: member.isCircularPortrait ? '2.5rem' : 0,
                                        }}
                                    >
                                        <img
                                            src={member.image}
                                            alt={`${member.name} — ${member.role}`}
                                            style={
                                                member.isCircularPortrait
                                                    ? {
                                                        width: 'min(320px, 85%)',
                                                        aspectRatio: '1 / 1',
                                                        objectFit: 'contain',
                                                        borderRadius: '50%',
                                                        boxShadow: '0 16px 40px rgba(81, 44, 95, 0.16)',
                                                    }
                                                    : {
                                                        width: '100%',
                                                        height: '100%',
                                                        objectFit: 'cover',
                                                        objectPosition: member.objectPosition || 'center top',
                                                    }
                                            }
                                        />
                                    </div>

                                    <div
                                        style={{
                                            order: idx % 2 === 1 ? 1 : 2,
                                            padding: 'clamp(2rem, 4vw, 3.5rem)',
                                            display: 'flex',
                                            flexDirection: 'column',
                                            justifyContent: 'center',
                                            position: 'relative',
                                        }}
                                    >
                                        <span className="eyebrow">{member.role}</span>
                                        <h3 className="heading-lg" style={{ fontSize: 'clamp(2rem, 3.4vw, 2.9rem)', marginBottom: '1.25rem' }}>
                                            {member.name}
                                        </h3>
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.95rem' }}>
                                            {member.paragraphs.map((p, pIdx) => (
                                                <p
                                                    key={pIdx}
                                                    className="lead-text"
                                                    style={{ fontSize: '0.97rem', lineHeight: 1.8 }}
                                                >
                                                    {p}
                                                </p>
                                            ))}
                                        </div>
                                    </div>
                                </article>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* PILLARS */}
            <section className="section section-lilac" style={{ overflow: 'hidden' }}>
                <FloralAccent position="top-right" size={175} opacity={0.4} />
                <div className="container" style={{ position: 'relative', zIndex: 1 }}>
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
                                        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.72 }}>
                                            {p.text}
                                        </p>
                                    </div>
                                </ScrollReveal>
                            );
                        })}
                    </div>

                    <div style={{ textAlign: 'center', marginTop: '3rem' }}>
                        <Link to="/our-work" className="btn btn-outline">
                            Explore Our Work <ArrowRight size={15} />
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
