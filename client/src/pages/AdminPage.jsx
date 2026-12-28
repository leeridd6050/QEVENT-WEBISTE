import React, { useEffect, useState, useCallback } from 'react';
import { Lock, LogOut, Trash2, RefreshCw } from 'lucide-react';
import { api } from '../api/client';
import { useModal } from '../context/ModalContext';

export default function AdminPage() {
  const [token, setToken] = useState(() => localStorage.getItem('qevents_admin_token') || '');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(false);
  const [tab, setTab] = useState('inquiries');
  const { showToast } = useModal();

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.getAdminDashboard();
      setDashboard(res);
    } catch (err) {
      if (err.message.toLowerCase().includes('unauthorized')) {
        localStorage.removeItem('qevents_admin_token');
        setToken('');
        setDashboard(null);
      } else {
        showToast(err.message);
      }
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    if (token) loadDashboard();
  }, [token, loadDashboard]);

  async function handleLogin(e) {
    e.preventDefault();
    setAuthError('');
    try {
      const res = await api.adminLogin(password);
      localStorage.setItem('qevents_admin_token', res.token);
      setToken(res.token);
      setPassword('');
      showToast('Signed in to Q Events Studio Portal');
    } catch (err) {
      setAuthError(err.message);
    }
  }

  function handleLogout() {
    localStorage.removeItem('qevents_admin_token');
    setToken('');
    setDashboard(null);
  }

  async function handleStatusChange(id, status) {
    try {
      await api.updateInquiryStatus(id, status);
      showToast(`Inquiry status updated to "${status}"`);
      loadDashboard();
    } catch (err) {
      showToast(err.message);
    }
  }

  async function handleDeleteInquiry(id) {
    try {
      await api.deleteInquiry(id);
      showToast('Inquiry removed.');
      loadDashboard();
    } catch (err) {
      showToast(err.message);
    }
  }

  async function handleDeleteTestimonial(id) {
    try {
      await api.deleteTestimonial(id);
      showToast('Testimonial deleted.');
      loadDashboard();
    } catch (err) {
      showToast(err.message);
    }
  }

  if (!token) {
    return (
      <section className="section section-lilac" style={{ minHeight: '85vh', display: 'grid', placeItems: 'center', paddingTop: '8rem' }}>
        <div
          style={{
            width: '100%',
            maxWidth: 440,
            background: '#fff',
            borderRadius: '20px',
            padding: '2.75rem',
            border: '1px solid var(--border-lavender)',
            boxShadow: 'var(--shadow-card)',
            textAlign: 'center',
          }}
        >
          <div style={{ width: 52, height: 52, borderRadius: '50%', background: 'var(--color-plum)', color: 'var(--color-apricot)', display: 'grid', placeItems: 'center', margin: '0 auto 1.25rem' }}>
            <Lock size={22} />
          </div>
          <h1 className="heading-md" style={{ marginBottom: '0.45rem' }}>Studio Portal</h1>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '1.75rem' }}>
            Manage client inquiries, newsletter subscribers, and couple testimonials.
            <br />
            <span style={{ color: 'var(--color-berry)' }}>Default demo passcode: <strong>qevents2006</strong></span>
          </p>
          {authError && <div className="alert alert-error">{authError}</div>}
          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <input
              type="password"
              className="form-input"
              required
              placeholder="Enter studio passcode"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button type="submit" className="btn btn-primary">Sign In</button>
          </form>
        </div>
      </section>
    );
  }

  return (
    <div>
      <section className="page-hero" style={{ paddingBottom: '3.25rem' }}>
        <div className="container" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1.25rem', textAlign: 'left' }}>
          <div>
            <span className="eyebrow eyebrow-light">Authenticated Server Console</span>
            <h1 className="heading-lg heading-light">Studio Management Portal</h1>
          </div>
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <button type="button" className="btn btn-outline-light btn-sm" onClick={loadDashboard}>
              <RefreshCw size={14} /> Refresh
            </button>
            <button type="button" className="btn btn-apricot btn-sm" onClick={handleLogout}>
              <LogOut size={14} /> Sign Out
            </button>
          </div>
        </div>
      </section>

      <section className="section section-ivory">
        <div className="container">
          {loading || !dashboard ? (
            <div className="loader-wrap"><div className="loader-ring" /></div>
          ) : (
            <>
              <div className="grid-4" style={{ marginBottom: '2.5rem' }}>
                {[
                  { label: 'Total Inquiries', value: dashboard.metrics.totalInquiries },
                  { label: 'New Inquiries', value: dashboard.metrics.newInquiries },
                  { label: 'Newsletter Subscribers', value: dashboard.metrics.subscribers },
                  { label: 'Published Reviews', value: dashboard.metrics.testimonials },
                ].map((m) => (
                  <div
                    key={m.label}
                    style={{
                      background: '#fff',
                      border: '1px solid var(--border-lavender)',
                      borderRadius: '16px',
                      padding: '1.5rem',
                      boxShadow: 'var(--shadow-soft)',
                      textAlign: 'center',
                    }}
                  >
                    <div className="font-display" style={{ fontSize: '2.5rem', color: 'var(--color-plum)', lineHeight: 1 }}>{m.value}</div>
                    <div style={{ fontSize: '0.74rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--color-berry)', marginTop: '0.45rem', fontWeight: 600 }}>
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="filter-bar" style={{ justifyContent: 'flex-start' }}>
                {[
                  { id: 'inquiries', label: `Inquiries (${dashboard.inquiries.length})` },
                  { id: 'subscribers', label: `Subscribers (${dashboard.subscribers.length})` },
                  { id: 'testimonials', label: `Testimonials (${dashboard.testimonials.length})` },
                ].map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    className={`filter-pill ${tab === t.id ? 'active' : ''}`}
                    onClick={() => setTab(t.id)}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              {tab === 'inquiries' && (
                <div className="table-wrap">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Couple / Client</th>
                        <th>Celebration</th>
                        <th>Destination &amp; Date</th>
                        <th>Message</th>
                        <th>Status</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {dashboard.inquiries.map((inq) => (
                        <tr key={inq.id}>
                          <td>
                            <strong style={{ color: 'var(--color-plum)' }}>{inq.name}</strong>
                            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{inq.email}</div>
                            {inq.phone && <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{inq.phone}</div>}
                          </td>
                          <td>
                            {inq.eventType}
                            {inq.budgetRange && <div style={{ fontSize: '0.78rem', color: 'var(--color-berry)' }}>{inq.budgetRange}</div>}
                          </td>
                          <td>
                            {inq.destination}
                            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{inq.eventDate || 'Flexible'} · {inq.guestCount || 'TBD'} guests</div>
                          </td>
                          <td style={{ maxWidth: 280 }}>{inq.message}</td>
                          <td>
                            <select
                              className="form-select"
                              style={{ padding: '0.4rem 0.65rem', fontSize: '0.78rem' }}
                              value={inq.status}
                              onChange={(e) => handleStatusChange(inq.id, e.target.value)}
                            >
                              <option value="new">New</option>
                              <option value="contacted">Contacted</option>
                              <option value="booked">Booked</option>
                              <option value="archived">Archived</option>
                            </select>
                          </td>
                          <td>
                            <button
                              type="button"
                              aria-label={`Delete inquiry from ${inq.name}`}
                              onClick={() => handleDeleteInquiry(inq.id)}
                              style={{ color: 'var(--color-berry)', padding: 6 }}
                            >
                              <Trash2 size={16} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {tab === 'subscribers' && (
                <div className="table-wrap">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Email</th>
                        <th>Subscribed At</th>
                      </tr>
                    </thead>
                    <tbody>
                      {dashboard.subscribers.map((sub) => (
                        <tr key={sub.id}>
                          <td><strong style={{ color: 'var(--color-plum)' }}>{sub.email}</strong></td>
                          <td>{new Date(sub.subscribedAt).toLocaleString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {tab === 'testimonials' && (
                <div className="table-wrap">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Couple</th>
                        <th>Event</th>
                        <th>Quote</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {dashboard.testimonials.map((t) => (
                        <tr key={t.id}>
                          <td><strong style={{ color: 'var(--color-plum)' }}>{t.couple}</strong></td>
                          <td>{t.event} · {t.location}</td>
                          <td style={{ maxWidth: 420 }}>{t.quote}</td>
                          <td>
                            <button
                              type="button"
                              aria-label={`Delete testimonial from ${t.couple}`}
                              onClick={() => handleDeleteTestimonial(t.id)}
                              style={{ color: 'var(--color-berry)', padding: 6 }}
                            >
                              <Trash2 size={16} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
}
