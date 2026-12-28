import { Router } from 'express';
import { readStore, updateStore } from '../db/database.js';
import { requireAdmin, signToken } from '../middleware/auth.js';

const router = Router();

// POST /api/admin/login
router.post('/login', (req, res) => {
  const expected = process.env.ADMIN_PASSWORD || 'qevents2006';
  const password = String(req.body?.password || '');
  if (!password || password !== expected) {
    return res.status(401).json({ error: 'Invalid studio passcode.' });
  }
  const token = signToken({ role: 'admin', studio: 'Q Events & Weddings Pune' });
  res.json({
    token,
    user: { role: 'admin', name: 'Damini Oberoi — Studio Desk' },
  });
});

// GET /api/admin/dashboard — protected summary
router.get('/dashboard', requireAdmin, (_req, res) => {
  const db = readStore();
  res.json({
    metrics: {
      totalInquiries: db.inquiries.length,
      newInquiries: db.inquiries.filter((i) => i.status === 'new').length,
      bookedInquiries: db.inquiries.filter((i) => i.status === 'booked').length,
      subscribers: db.newsletter.length,
      testimonials: db.testimonials.length,
      portfolioStories: db.work.length,
    },
    inquiries: db.inquiries,
    subscribers: db.newsletter,
    testimonials: db.testimonials,
  });
});

// DELETE /api/admin/testimonials/:id — protected moderation
router.delete('/testimonials/:id', requireAdmin, (req, res) => {
  const removed = updateStore((db) => {
    const idx = db.testimonials.findIndex((t) => t.id === req.params.id);
    if (idx === -1) return null;
    return db.testimonials.splice(idx, 1)[0];
  });
  if (!removed) {
    return res.status(404).json({ error: 'Testimonial not found.' });
  }
  res.json({ message: 'Testimonial deleted.', id: removed.id });
});

export default router;
