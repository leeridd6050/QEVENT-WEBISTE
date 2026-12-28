import React, { useEffect, useState } from 'react';
import { X, Send } from 'lucide-react';
import { api } from '../api/client';
import { useModal } from '../context/ModalContext';

const INITIAL_STATE = {
  name: '',
  email: '',
  phone: '',
  eventType: 'Destination Wedding',
  destination: '',
  eventDate: '',
  guestCount: '',
  budgetRange: '',
  message: '',
};

export default function ConsultationModal() {
  const { consultationOpen, defaultEventType, closeConsultation, showToast } = useModal();
  const [form, setForm] = useState(INITIAL_STATE);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (consultationOpen) {
      setForm((prev) => ({ ...prev, eventType: defaultEventType || 'Destination Wedding' }));
      setError('');
      setSuccess('');
    }
  }, [consultationOpen, defaultEventType]);

  if (!consultationOpen) return null;

  const update = (field) => (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }));

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSuccess('');
    setSubmitting(true);
    try {
      const res = await api.submitInquiry(form);
      setSuccess(res.message);
      showToast('Consultation request saved! Our Pune studio will reach out soon.');
      setForm(INITIAL_STATE);
      window.setTimeout(() => closeConsultation(), 1600);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="consultation-modal-title"
      onClick={(e) => e.target === e.currentTarget && closeConsultation()}
    >
      <div className="modal-panel">
        <div className="modal-header">
          <div>
            <span className="eyebrow eyebrow-light" style={{ marginBottom: '0.45rem' }}>
              Private Discovery Call
            </span>
            <h2
              id="consultation-modal-title"
              className="font-display"
              style={{ fontSize: '2.1rem', fontWeight: 400, lineHeight: 1.1 }}
            >
              Begin Your Story With Us
            </h2>
          </div>
          <button
            type="button"
            onClick={closeConsultation}
            aria-label="Close modal"
            style={{ color: 'var(--color-cream)', padding: 6 }}
          >
            <X size={24} />
          </button>
        </div>

        <div className="modal-body">
          {error && <div className="alert alert-error">{error}</div>}
          {success && <div className="alert alert-success">{success}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="form-field">
                <label className="form-label" htmlFor="m-name">Your Name(s) *</label>
                <input
                  id="m-name"
                  className="form-input"
                  required
                  placeholder="e.g. Aanya & Kabir"
                  value={form.name}
                  onChange={update('name')}
                />
              </div>
              <div className="form-field">
                <label className="form-label" htmlFor="m-email">Email Address *</label>
                <input
                  id="m-email"
                  type="email"
                  className="form-input"
                  required
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={update('email')}
                />
              </div>
              <div className="form-field">
                <label className="form-label" htmlFor="m-phone">Phone / WhatsApp</label>
                <input
                  id="m-phone"
                  className="form-input"
                  placeholder="+91 98220 00000"
                  value={form.phone}
                  onChange={update('phone')}
                />
              </div>
              <div className="form-field">
                <label className="form-label" htmlFor="m-type">Celebration Type</label>
                <select
                  id="m-type"
                  className="form-select"
                  value={form.eventType}
                  onChange={update('eventType')}
                >
                  <option>Destination Wedding</option>
                  <option>Intimate Wedding</option>
                  <option>Private Celebration</option>
                  <option>Curated Experience</option>
                  <option>Sustainable Wedding</option>
                </select>
              </div>
              <div className="form-field">
                <label className="form-label" htmlFor="m-dest">Preferred Destination</label>
                <input
                  id="m-dest"
                  className="form-input"
                  placeholder="Udaipur, Goa, Mahabaleshwar..."
                  value={form.destination}
                  onChange={update('destination')}
                />
              </div>
              <div className="form-field">
                <label className="form-label" htmlFor="m-date">Tentative Date</label>
                <input
                  id="m-date"
                  type="date"
                  className="form-input"
                  value={form.eventDate}
                  onChange={update('eventDate')}
                />
              </div>
              <div className="form-field full">
                <label className="form-label" htmlFor="m-msg">Tell Us About Your Vision *</label>
                <textarea
                  id="m-msg"
                  className="form-textarea"
                  required
                  placeholder="Share guest count, vibe, cultural traditions, or favorite memories you want woven in..."
                  value={form.message}
                  onChange={update('message')}
                />
              </div>
            </div>

            <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
              <button type="button" className="btn btn-outline btn-sm" onClick={closeConsultation}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary" disabled={submitting}>
                <Send size={15} />
                {submitting ? 'Sending...' : 'Request Consultation'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
