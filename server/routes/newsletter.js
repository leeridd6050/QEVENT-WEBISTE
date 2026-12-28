import { Router } from 'express';
import crypto from 'crypto';
import { readStore, updateStore } from '../db/database.js';
import { requireAdmin } from '../middleware/auth.js';

const router = Router();
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// POST /api/newsletter
router.post('/', (req, res) => {
  const email = (req.body?.email || '').trim().toLowerCase();
  if (!EMAIL_REGEX.test(email)) {
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  }

  const result = updateStore((db) => {
    const exists = db.newsletter.find((s) => s.email === email);
    if (exists) return { alreadyExists: true, subscriber: exists };
    const subscriber = {
      id: `nws-${crypto.randomBytes(4).toString('hex')}`,
      email,
      subscribedAt: new Date().toISOString(),
    };
    db.newsletter.unshift(subscriber);
    return { alreadyExists: false, subscriber };
  });

  if (result.alreadyExists) {
    return res.status(200).json({
      message: 'You are already subscribed to our seasonal journal.',
      subscriber: result.subscriber,
    });
  }

  res.status(201).json({
    message: 'Welcome to the Q Events journal. Beautiful stories await in your inbox.',
    subscriber: result.subscriber,
  });
});

// GET /api/newsletter — admin only
router.get('/', requireAdmin, (_req, res) => {
  const db = readStore();
  res.json({ subscribers: db.newsletter });
});

export default router;
