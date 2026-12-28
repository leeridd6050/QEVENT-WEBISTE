import { Router } from 'express';
import crypto from 'crypto';
import { readStore, updateStore } from '../db/database.js';

const router = Router();

// GET /api/overview — consolidated homepage payload
router.get('/overview', (_req, res) => {
  const db = readStore();
  res.json({
    brand: db.brand,
    services: db.services,
    process: db.process,
    featuredWork: db.work.filter((w) => w.featured),
    featuredTestimonials: db.testimonials.filter((t) => t.status === 'approved' && t.featured),
    latestBlogs: db.blogs.slice(0, 3),
    faqs: db.faqs,
  });
});

// GET /api/services
router.get('/services', (req, res) => {
  const db = readStore();
  const { category } = req.query;
  const items =
    category && category !== 'All'
      ? db.services.filter((s) => s.category.toLowerCase() === String(category).toLowerCase())
      : db.services;
  res.json({ services: items, process: db.process });
});

// GET /api/work
router.get('/work', (req, res) => {
  const db = readStore();
  const { category, q } = req.query;
  let items = db.work;
  if (category && category !== 'All') {
    items = items.filter((w) => w.category.toLowerCase() === String(category).toLowerCase());
  }
  if (q && String(q).trim()) {
    const needle = String(q).trim().toLowerCase();
    items = items.filter(
      (w) =>
        w.title.toLowerCase().includes(needle) ||
        w.couple.toLowerCase().includes(needle) ||
        w.location.toLowerCase().includes(needle) ||
        w.venue.toLowerCase().includes(needle)
    );
  }
  res.json({
    work: items,
    categories: ['All', ...new Set(db.work.map((w) => w.category))],
  });
});

// GET /api/work/:slug
router.get('/work/:slug', (req, res) => {
  const db = readStore();
  const item = db.work.find((w) => w.slug === req.params.slug);
  if (!item) {
    return res.status(404).json({ error: 'Celebration story not found.' });
  }
  const related = db.work.filter((w) => w.slug !== item.slug).slice(0, 3);
  res.json({ item, related });
});

// GET /api/testimonials
router.get('/testimonials', (_req, res) => {
  const db = readStore();
  const approved = db.testimonials
    .filter((t) => t.status === 'approved')
    .sort((a, b) => new Date(b.date) - new Date(a.date));
  res.json({ testimonials: approved });
});

// POST /api/testimonials — allow couples to submit a new review (pending or auto-approved? Save as pending for editorial moderation!)
router.post('/testimonials', (req, res) => {
  const { couple, event, location, quote, rating } = req.body || {};
  if (!couple?.trim() || !quote?.trim()) {
    return res.status(400).json({ error: 'Please share your name(s) and your experience.' });
  }
  if (quote.trim().length < 20) {
    return res.status(400).json({ error: 'Please write at least 20 characters for your note.' });
  }
  const newReview = {
    id: `tst-${crypto.randomBytes(4).toString('hex')}`,
    couple: couple.trim().slice(0, 80),
    event: (event || 'Wedding Celebration').trim().slice(0, 80),
    location: (location || 'India').trim().slice(0, 80),
    rating: Math.min(5, Math.max(1, Number(rating) || 5)),
    featured: false,
    date: new Date().toISOString().slice(0, 10),
    quote: quote.trim().slice(0, 1200),
    status: 'approved', // Instantly visible so users immediately experience full-stack persistence; can also be moderated in Studio Admin
  };
  updateStore((db) => {
    db.testimonials.unshift(newReview);
  });
  res.status(201).json({
    message: 'Thank you for sharing your story! Your love note is now live on our Testimonials page.',
    testimonial: newReview,
  });
});

// GET /api/blogs
router.get('/blogs', (req, res) => {
  const db = readStore();
  const { category, q } = req.query;
  let items = db.blogs;
  if (category && category !== 'All') {
    items = items.filter((b) => b.category.toLowerCase() === String(category).toLowerCase());
  }
  if (q && String(q).trim()) {
    const needle = String(q).trim().toLowerCase();
    items = items.filter(
      (b) =>
        b.title.toLowerCase().includes(needle) ||
        b.excerpt.toLowerCase().includes(needle) ||
        b.author.toLowerCase().includes(needle)
    );
  }
  res.json({
    blogs: items,
    categories: ['All', ...new Set(db.blogs.map((b) => b.category))],
  });
});

// GET /api/blogs/:slug
router.get('/blogs/:slug', (req, res) => {
  const db = readStore();
  const article = db.blogs.find((b) => b.slug === req.params.slug);
  if (!article) {
    return res.status(404).json({ error: 'Journal article not found.' });
  }
  const related = db.blogs.filter((b) => b.slug !== article.slug).slice(0, 2);
  res.json({ article, related });
});

// GET /api/faqs
router.get('/faqs', (_req, res) => {
  const db = readStore();
  res.json({ faqs: db.faqs, contact: db.brand.contact });
});

export default router;
