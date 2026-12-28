import { Router } from 'express';
import crypto from 'crypto';
import { readStore, updateStore } from '../db/database.js';
import { requireAdmin } from '../middleware/auth.js';

const router = Router();
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// POST /api/inquiries — public consultation / contact form
router.post('/', (req, res) => {
  const { name, email, phone, eventType, destination, eventDate, guestCount, budgetRange, message } = req.body || {};

  if (!name?.trim() || !email?.trim() || !message?.trim()) {
    return res.status(400).json({ error: 'Name, email, and celebration details are required.' });
  }
  if (!EMAIL_REGEX.test(email.trim())) {
    return res.status(400).json({ error: 'Please provide a valid email address.' });
  }

  const record = {
    id: `inq-${crypto.randomBytes(4).toString('hex')}`,
    name: name.trim().slice(0, 100),
    email: email.trim().toLowerCase().slice(0, 120),
    phone: (phone || '').trim().slice(0, 40),
    eventType: (eventType || 'Destination Wedding').trim().slice(0, 60),
    destination: (destination || 'To be decided').trim().slice(0, 100),
    eventDate: (eventDate || '').trim().slice(0, 40),
    guestCount: (guestCount || '').trim().slice(0, 30),
    budgetRange: (budgetRange || '').trim().slice(0, 50),
    message: message.trim().slice(0, 2000),
    status: 'new',
    createdAt: new Date().toISOString(),
  };

  updateStore((db) => {
    db.inquiries.unshift(record);
  });

  res.status(201).json({
    message: 'Thank you for reaching out. Damini and our Pune studio will respond within 24 hours.',
    inquiry: { id: record.id, name: record.name, eventType: record.eventType, createdAt: record.createdAt },
  });
});

// GET /api/inquiries — admin only
router.get('/', requireAdmin, (_req, res) => {
  const db = readStore();
  res.json({ inquiries: db.inquiries });
});

// PATCH /api/inquiries/:id — admin only
router.patch('/:id', requireAdmin, (req, res) => {
  const { status } = req.body || {};
  const allowed = ['new', 'contacted', 'booked', 'archived'];
  if (!allowed.includes(status)) {
    return res.status(400).json({ error: `Status must be one of: ${allowed.join(', ')}` });
  }
  const updated = updateStore((db) => {
    const item = db.inquiries.find((i) => i.id === req.params.id);
    if (!item) return null;
    item.status = status;
    return item;
  });
  if (!updated) {
    return res.status(404).json({ error: 'Inquiry not found.' });
  }
  res.json({ inquiry: updated });
});

// DELETE /api/inquiries/:id — admin only
router.delete('/:id', requireAdmin, (req, res) => {
  const removed = updateStore((db) => {
    const idx = db.inquiries.findIndex((i) => i.id === req.params.id);
    if (idx === -1) return null;
    return db.inquiries.splice(idx, 1)[0];
  });
  if (!removed) {
    return res.status(404).json({ error: 'Inquiry not found.' });
  }
  res.json({ message: 'Inquiry removed.', id: removed.id });
});

export default router;
