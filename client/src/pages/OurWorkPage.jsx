import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Search, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { api } from '../api/client';
import ScrollReveal from '../components/ScrollReveal';

const GALLERY_TABS = [
  { id: 'all', label: 'All Moments' },
  { id: 'weddings', label: 'Weddings' },
  { id: 'envents', label: 'Events' },
  { id: 'birthday', label: 'Birthdays' },
  { id: 'team', label: 'Team' },
];

export default function OurWorkPage() {
  const [work, setWork] = useState([]);
  const [categories, setCategories] = useState(['All']);
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  const [media, setMedia] = useState({ weddings: [], envents: [], birthday: [], team: [] });
  const [galleryTab, setGalleryTab] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setLoading(true);
      api
        .getWork({ category, q: search })
        .then((res) => {
          setWork(res.work);
          setCategories(res.categories);
        })
        .catch((err) => console.error(err))
        .finally(() => setLoading(false));
    }, 180);
    return () => window.clearTimeout(timer);
  }, [category, search]);

  useEffect(() => {
    api
      .getMediaAll()
      .then((res) => {
        if (res.groups) setMedia(res.groups);
      })
      .catch((err) => console.error(err));
  }, []);

  const flatGallery = [
    ...media.weddings.map((f) => ({ ...f, group: 'weddings', label: 'Weddings' })),
    ...media.envents.map((f) => ({ ...f, group: 'envents', label: 'Events' })),
    ...media.birthday.map((f) => ({ ...f, group: 'birthday', label: 'Birthdays' })),
    ...media.team.map((f) => ({ ...f, group: 'team', label: 'Team' })),
  ];

  const visibleGallery =
    galleryTab === 'all' ? flatGallery : flatGallery.filter((item) => item.group === galleryTab);

  const currentPhoto = lightboxIndex !== null ? visibleGallery[lightboxIndex] : null;

  return (
    <div>
      <section className="page-hero">
        <div className="container" style={{ maxWidth: 800 }}>
          <span className="eyebrow eyebrow-center eyebrow-light">Our Work · Portfolio</span>
          <h1 className="heading-xl heading-light">
            Love Stories <span className="italic-apricot">Brought to Life</span>
          </h1>
          <p className="hero-subtitle" style={{ marginBottom: 0 }}>
            Explore our curated archive of destination weddings, misty forest vows, milestone
            birthdays, and bespoke celebrations—powered live from your ImageKit library.
          </p>
        </div>
      </section>

      <section className="section section-ivory">
        <div className="container">
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '1.25rem',
              marginBottom: '2.75rem',
            }}
          >
            <div style={{ position: 'relative', width: '100%', maxWidth: 420 }}>
              <Search
                size={16}
                style={{
                  position: 'absolute',
                  left: 16,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--text-muted)',
                }}
              />
              <input
                type="search"
                className="form-input"
                placeholder="Search couple, city, or venue..."
                style={{ paddingLeft: 44, borderRadius: '999px' }}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="filter-bar" style={{ marginBottom: 0 }}>
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`filter-pill ${category === cat ? 'active' : ''}`}
                  onClick={() => setCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {loading ? (
            <div className="loader-wrap">
              <div className="loader-ring" />
            </div>
          ) : work.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '4rem 1rem', color: 'var(--text-secondary)' }}>
              <p className="font-display" style={{ fontSize: '1.6rem', color: 'var(--color-plum)' }}>
                No matching celebrations found.
              </p>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                style={{ marginTop: '1rem' }}
                onClick={() => {
                  setCategory('All');
                  setSearch('');
                }}
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid-3">
              {work.map((item, idx) => (
                <ScrollReveal key={item.id} delay={idx * 60}>
                  <Link to={`/our-work/${item.slug}`} style={{ display: 'block', height: '100%' }}>
                    <article className="luxury-card" style={{ height: '100%' }}>
                      <div className="card-media">
                        <img src={item.heroImage} alt={`${item.couple} — ${item.title}`} />
                        <span className="card-pill">{item.category}</span>
                      </div>
                      <div className="card-body">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                          <span className="card-meta" style={{ marginBottom: 0, display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                            <MapPin size={12} /> {item.location}
                          </span>
                          <div className="swatch-row">
                            {item.palette.map((hex) => (
                              <span key={hex} className="swatch-dot" style={{ background: hex }} />
                            ))}
                          </div>
                        </div>
                        <h3 className="card-title">{item.couple}</h3>
                        <p style={{ fontSize: '0.84rem', fontStyle: 'italic', color: 'var(--color-berry)', marginBottom: '0.5rem' }}>
                          {item.title}
                        </p>
                        <p className="card-text">{item.excerpt}</p>
                        <span className="editorial-link" style={{ alignSelf: 'flex-start' }}>
                          Open Story <ArrowRight size={14} />
                        </span>
                      </div>
                    </article>
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* LIVE IMAGEKIT GALLERY — ALL 50 PHOTOS */}
      {flatGallery.length > 0 && (
        <section className="section section-lilac">
          <div className="container">
            <ScrollReveal>
              <div style={{ textAlign: 'center', maxWidth: 680, margin: '0 auto 2.25rem' }}>
                <span className="eyebrow eyebrow-center">Live ImageKit Gallery</span>
                <h2 className="heading-lg">
                  Complete Celebration <span className="italic-accent">Lookbook</span>
                </h2>
                <p className="lead-text" style={{ marginTop: '0.6rem' }}>
                  Click any photo to view full-screen. Automatically synced with your{' '}
                  <code>/q envents</code> folders.
                </p>
              </div>
            </ScrollReveal>

            <div className="filter-bar">
              {GALLERY_TABS.map((t) => {
                const count = t.id === 'all' ? flatGallery.length : media[t.id]?.length || 0;
                return (
                  <button
                    key={t.id}
                    type="button"
                    className={`filter-pill ${galleryTab === t.id ? 'active' : ''}`}
                    onClick={() => {
                      setGalleryTab(t.id);
                      setLightboxIndex(null);
                    }}
                  >
                    {t.label} ({count})
                  </button>
                );
              })}
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
                gap: '1.25rem',
              }}
            >
              {visibleGallery.map((photo, idx) => (
                <button
                  key={photo.fileId}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  style={{
                    position: 'relative',
                    borderRadius: '14px',
                    overflow: 'hidden',
                    aspectRatio: photo.width > photo.height ? '4 / 3' : '3 / 4',
                    boxShadow: 'var(--shadow-soft)',
                    border: '1px solid var(--border-subtle)',
                    background: '#fff',
                    display: 'block',
                    padding: 0,
                  }}
                >
                  <img
                    src={photo.url}
                    alt={`${photo.label} gallery ${idx + 1}`}
                    loading="lazy"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: photo.group === 'team' ? 'center top' : 'center',
                      transition: 'transform 0.5s ease',
                    }}
                  />
                  <span className="card-pill" style={{ top: '0.75rem', left: '0.75rem' }}>
                    {photo.label}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* LIGHTBOX VIEWER */}
      {currentPhoto && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={(e) => e.target === e.currentTarget && setLightboxIndex(null)}
        >
          <button
            type="button"
            aria-label="Close lightbox"
            onClick={() => setLightboxIndex(null)}
            style={{
              position: 'fixed',
              top: 24,
              right: 24,
              width: 44,
              height: 44,
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.16)',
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
              setLightboxIndex((prev) => (prev - 1 + visibleGallery.length) % visibleGallery.length)
            }
            style={{
              position: 'fixed',
              left: 20,
              top: '50%',
              transform: 'translateY(-50%)',
              width: 46,
              height: 46,
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.16)',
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
              alt={currentPhoto.label}
              style={{
                maxWidth: '88vw',
                maxHeight: '80vh',
                borderRadius: '14px',
                boxShadow: 'var(--shadow-float)',
                objectFit: 'contain',
              }}
            />
            <p style={{ color: 'var(--color-cream)', marginTop: '0.85rem', fontSize: '0.85rem', letterSpacing: '0.14em', textTransform: 'uppercase' }}>
              {currentPhoto.label} · {lightboxIndex + 1} / {visibleGallery.length}
            </p>
          </div>

          <button
            type="button"
            aria-label="Next photo"
            onClick={() => setLightboxIndex((prev) => (prev + 1) % visibleGallery.length)}
            style={{
              position: 'fixed',
              right: 20,
              top: '50%',
              transform: 'translateY(-50%)',
              width: 46,
              height: 46,
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.16)',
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
