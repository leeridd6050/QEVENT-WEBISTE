import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { X, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { api } from '../api/client';
import { useModal } from '../context/ModalContext';
import ScrollReveal from '../components/ScrollReveal';
import OrnamentalDivider from '../components/OrnamentalDivider';
import FloralAccent from '../components/FloralAccent';
import InfiniteSpiral from '../components/InfiniteSpiral';
import PetalShower from '../components/PetalShower';
import CelebrationVibes from '../components/CelebrationVibes';
import WeddingDecorBackdrop from '../components/WeddingDecorBackdrop';

const SECTIONS = [
  {
    id: 'weddings',
    label: 'Weddings',
    eyebrow: 'Destination & Intimate Weddings',
    subtitle: 'Palace courtyards, floral mandaps, sunset pheras, and heartfelt multi-day celebrations.',
    bgClass: 'section-champagne',
    inquiryType: 'Destination Wedding',
  },
  {
    id: 'envents',
    label: 'Events',
    eyebrow: 'Curated Events & Experiences',
    subtitle: 'Bespoke soirées, welcome teas, cocktail evenings, and artfully styled gatherings.',
    bgClass: 'section-sky',
    inquiryType: 'Curated Experience',
  },
  {
    id: 'birthday',
    label: 'Birthdays',
    eyebrow: 'Milestone Birthdays & Private Celebrations',
    subtitle: 'Enchanting themed parties, joyful family milestones, and unforgettable evenings.',
    bgClass: 'section-blush',
    inquiryType: 'Private Celebration',
  },
];

export default function OurWorkPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = searchParams.get('section') || 'all';
  const [activeTab, setActiveTab] = useState(
    ['all', 'weddings', 'envents', 'birthday'].includes(initialTab) ? initialTab : 'all'
  );
  const [media, setMedia] = useState({ weddings: [], envents: [], birthday: [] });
  const [loading, setLoading] = useState(true);
  const [lightbox, setLightbox] = useState(null); // { sectionId, index }
  const { openConsultation } = useModal();

  useEffect(() => {
    api
      .getMediaAll()
      .then((res) => {
        if (res.groups) {
          setMedia({
            weddings: res.groups.weddings || [],
            envents: res.groups.envents || [],
            birthday: res.groups.birthday || [],
          });
        }
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    const param = searchParams.get('section');
    if (param && ['weddings', 'envents', 'birthday'].includes(param)) {
      setActiveTab(param);
    }
  }, [searchParams]);

  function handleTabChange(tabId) {
    setActiveTab(tabId);
    setLightbox(null);
    if (tabId === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ section: tabId });
    }
  }

  const visibleSections =
    activeTab === 'all' ? SECTIONS : SECTIONS.filter((s) => s.id === activeTab);

  const spiralItems = React.useMemo(() => {
    const mapGroup = (arr, sectionId, label) =>
      arr.map((p, i) => ({
        id: p.fileId,
        src: p.url,
        alt: `${label} ${i + 1}`,
        label,
        sectionId,
        index: i,
      }));
    if (activeTab === 'all') {
      return [
        ...mapGroup(media.weddings, 'weddings', 'Weddings'),
        ...mapGroup(media.envents, 'envents', 'Events'),
        ...mapGroup(media.birthday, 'birthday', 'Birthdays'),
      ].slice(0, 18);
    }
    const sec = SECTIONS.find((s) => s.id === activeTab);
    return mapGroup(media[activeTab] || [], activeTab, sec?.label || '');
  }, [activeTab, media]);

  const totalPhotos =
    media.weddings.length + media.envents.length + media.birthday.length;

  const currentList = lightbox ? media[lightbox.sectionId] || [] : [];
  const currentPhoto = lightbox ? currentList[lightbox.index] : null;
  const currentSectionLabel = lightbox
    ? SECTIONS.find((s) => s.id === lightbox.sectionId)?.label || ''
    : '';

  useEffect(() => {
    if (!lightbox) return;
    function onKey(e) {
      if (e.key === 'Escape') setLightbox(null);
      if (e.key === 'ArrowRight') {
        setLightbox((prev) =>
          prev ? { ...prev, index: (prev.index + 1) % media[prev.sectionId].length } : null
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightbox((prev) =>
          prev
            ? {
                ...prev,
                index:
                  (prev.index - 1 + media[prev.sectionId].length) %
                  media[prev.sectionId].length,
              }
            : null
        );
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox, media]);

  return (
    <div>
      {/* Sky Blue Filter Bar */}
      <section
        className="section-compact"
        style={{
          paddingTop: '6.5rem',
          paddingBottom: '1.5rem',
          backgroundColor: 'var(--color-sky-mist)',
          borderBottom: 'none',
        }}
      >
        <div className="container">
          <div className="filter-bar" style={{ marginBottom: 0 }} role="tablist" aria-label="Celebration categories">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'all'}
              className={`filter-pill ${activeTab === 'all' ? 'active' : ''}`}
              onClick={() => handleTabChange('all')}
            >
              All ({totalPhotos})
            </button>
            {SECTIONS.map((sec) => (
              <button
                key={sec.id}
                type="button"
                role="tab"
                aria-selected={activeTab === sec.id}
                className={`filter-pill ${activeTab === sec.id ? 'active' : ''}`}
                onClick={() => handleTabChange(sec.id)}
              >
                {sec.label} ({media[sec.id]?.length || 0})
              </button>
            ))}
          </div>
        </div>
      </section>

      {loading ? (
        <div className="loader-wrap section-ivory">
          <div className="loader-ring" />
          <span className="font-display" style={{ fontSize: '1.25rem', fontStyle: 'italic' }}>
            Opening gallery…
          </span>
        </div>
      ) : (
        <>
          {/* INTERACTIVE 3D INFINITE SPIRAL WITH CATEGORY-SPECIFIC CELEBRATION VIBES */}
          {spiralItems.length > 0 && (
            <section
              style={{
                position: 'relative',
                height: '660px',
                overflow: 'hidden',
                backgroundColor:
                  activeTab === 'envents'
                    ? 'var(--color-sky-mist)'
                    : activeTab === 'birthday'
                    ? 'var(--color-champagne)'
                    : 'var(--color-blush-mist)',
                borderBottom: 'none',
                transition: 'background-color 0.5s ease',
              }}
            >
              <FloralAccent position="top-left" size={200} opacity={0.38} />
              <FloralAccent position="bottom-right" size={200} opacity={0.38} />

              {activeTab === 'weddings' && <WeddingDecorBackdrop showArches={true} />}

              {activeTab === 'all' ? (
                <PetalShower count={64} delayMs={80} sizeMultiplier={1.22} />
              ) : (
                <CelebrationVibes variant={activeTab} count={48} zIndex={1} />
              )}

              <div style={{ position: 'relative', zIndex: 2, width: '100%', height: '100%' }}>
                <InfiniteSpiral
                  items={spiralItems}
                  animationMode="all"
                  speed={0.5}
                  radius={275}
                  cardWidth={185}
                  cardHeight={185}
                  verticalSpacing={86}
                  perspective={1050}
                  cardRadius={14}
                  centerScale={1.26}
                  edgeFade={0.3}
                  edgeBlur={4}
                  cardsPerTurn={7}
                  pauseOnHover
                  onItemClick={(item) =>
                    setLightbox({ sectionId: item.sectionId, index: item.index })
                  }
                />
              </div>

              <div
                style={{
                  position: 'absolute',
                  bottom: 18,
                  left: '50%',
                  transform: 'translateX(-50%)',
                  zIndex: 3,
                  pointerEvents: 'none',
                  padding: '0.45rem 1.25rem',
                  borderRadius: '999px',
                  background: 'rgba(139, 40, 73, 0.9)',
                  border: 'none',
                  fontSize: '0.72rem',
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  color: '#F7E08F',
                  backdropFilter: 'blur(8px)',
                }}
              >
                Scroll, Drag or Click Any Moment
              </div>
            </section>
          )}

          {visibleSections.map((sec) => {
          const photos = media[sec.id] || [];
          return (
            <section
              key={sec.id}
              id={sec.id}
              className={`section ${sec.bgClass}`}
              style={{ overflow: 'hidden' }}
            >
              <FloralAccent position="top-right" size={180} opacity={0.4} />
              <FloralAccent position="bottom-left" size={160} opacity={0.34} />
              {sec.id === 'weddings' && <WeddingDecorBackdrop showArches={false} />}
              <CelebrationVibes variant={sec.id} count={28} zIndex={0} />

              <div className="container" style={{ position: 'relative', zIndex: 1 }}>
                <ScrollReveal>
                  <div style={{ textAlign: 'center', maxWidth: 680, margin: '0 auto 3rem' }}>
                    <span className="eyebrow eyebrow-center">{sec.eyebrow}</span>
                    <h2 className="heading-lg">{sec.label}</h2>
                    <OrnamentalDivider />
                    <p className="lead-text" style={{ marginTop: '0.75rem' }}>
                      {sec.subtitle}
                    </p>
                  </div>
                </ScrollReveal>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                    gap: '1.5rem',
                    alignItems: 'stretch',
                  }}
                >
                  {photos.map((photo, idx) => (
                    <ScrollReveal key={photo.fileId} delay={(idx % 4) * 50}>
                      <button
                        type="button"
                        onClick={() => setLightbox({ sectionId: sec.id, index: idx })}
                        aria-label={`View ${sec.label} photo ${idx + 1}`}
                        className="luxury-card"
                        style={{
                          width: '100%',
                          height: '100%',
                          padding: 0,
                          borderRadius: '16px',
                          aspectRatio: '4 / 3',
                          overflow: 'hidden',
                          display: 'block',
                        }}
                      >
                        <img
                          src={photo.url}
                          alt={`${sec.label} celebration ${idx + 1}`}
                          loading="lazy"
                          style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            transition: 'transform 0.7s var(--ease-luxury)',
                          }}
                        />
                      </button>
                    </ScrollReveal>
                  ))}
                </div>

                <div style={{ textAlign: 'center', marginTop: '2.75rem' }}>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => openConsultation(sec.inquiryType)}
                  >
                    Plan Your {sec.label === 'Birthdays' ? 'Birthday' : sec.label === 'Weddings' ? 'Wedding' : 'Event'}
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </section>
          );
        })}
        </>
      )}

      {/* Full-Screen Lightbox Viewer */}
      {currentPhoto && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={(e) => e.target === e.currentTarget && setLightbox(null)}
        >
          <button
            type="button"
            aria-label="Close lightbox"
            onClick={() => setLightbox(null)}
            style={{
              position: 'fixed',
              top: 24,
              right: 24,
              width: 44,
              height: 44,
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.18)',
              color: '#fff',
              display: 'grid',
              placeItems: 'center',
            }}
          >
            <X size={22} />
          </button>

          <button
            type="button"
            aria-label="Previous photo"
            onClick={() =>
              setLightbox((prev) => ({
                ...prev,
                index: (prev.index - 1 + currentList.length) % currentList.length,
              }))
            }
            style={{
              position: 'fixed',
              left: 20,
              top: '50%',
              transform: 'translateY(-50%)',
              width: 46,
              height: 46,
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.18)',
              color: '#fff',
              display: 'grid',
              placeItems: 'center',
            }}
          >
            <ChevronLeft size={24} />
          </button>

          <div style={{ maxWidth: '88vw', maxHeight: '88vh', textAlign: 'center' }}>
            <img
              src={currentPhoto.url}
              alt={`${currentSectionLabel} ${lightbox.index + 1}`}
              style={{
                maxWidth: '88vw',
                maxHeight: '80vh',
                borderRadius: '14px',
                boxShadow: 'var(--shadow-float)',
                objectFit: 'contain',
              }}
            />
            <p
              style={{
                color: 'var(--color-cream)',
                marginTop: '0.85rem',
                fontSize: '0.82rem',
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
              }}
            >
              {currentSectionLabel} · {lightbox.index + 1} / {currentList.length}
            </p>
          </div>

          <button
            type="button"
            aria-label="Next photo"
            onClick={() =>
              setLightbox((prev) => ({
                ...prev,
                index: (prev.index + 1) % currentList.length,
              }))
            }
            style={{
              position: 'fixed',
              right: 20,
              top: '50%',
              transform: 'translateY(-50%)',
              width: 46,
              height: 46,
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.18)',
              color: '#fff',
              display: 'grid',
              placeItems: 'center',
            }}
          >
            <ChevronRight size={24} />
          </button>
        </div>
      )}
    </div>
  );
}
