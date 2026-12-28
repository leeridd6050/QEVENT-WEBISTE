import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Search } from 'lucide-react';
import { api } from '../api/client';
import ScrollReveal from '../components/ScrollReveal';

export default function BlogsPage() {
  const [blogs, setBlogs] = useState([]);
  const [categories, setCategories] = useState(['All']);
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setLoading(true);
      api
        .getBlogs({ category, q: search })
        .then((res) => {
          setBlogs(res.blogs);
          setCategories(res.categories);
        })
        .catch((err) => console.error(err))
        .finally(() => setLoading(false));
    }, 180);
    return () => window.clearTimeout(timer);
  }, [category, search]);

  return (
    <div>
      <section className="page-hero">
        <div className="container" style={{ maxWidth: 800 }}>
          <span className="eyebrow eyebrow-center eyebrow-light">Journal &amp; Blogs</span>
          <h1 className="heading-xl heading-light">
            Notes From the <span className="italic-apricot">Atelier</span>
          </h1>
          <p className="hero-subtitle" style={{ marginBottom: 0 }}>
            Reflections on mindful sustainability, painterly color stories, and the art of
            heartfelt destination hospitality.
          </p>
        </div>
      </section>

      <section className="section section-ivory">
        <div className="container">
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.25rem', marginBottom: '2.75rem' }}>
            <div style={{ position: 'relative', width: '100%', maxWidth: 420 }}>
              <Search size={16} style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input
                type="search"
                className="form-input"
                placeholder="Search journal articles..."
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
          ) : (
            <div className="grid-3">
              {blogs.map((blog, idx) => (
                <ScrollReveal key={blog.id} delay={idx * 60}>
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
                        <h3 className="card-title">{blog.title}</h3>
                        <p className="card-text">{blog.excerpt}</p>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>By {blog.author}</span>
                          <span className="editorial-link">Read <ArrowRight size={14} /></span>
                        </div>
                      </div>
                    </article>
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
