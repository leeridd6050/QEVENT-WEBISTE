const API_ORIGIN = (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '');
const API_BASE = API_ORIGIN ? `${API_ORIGIN}/api` : '/api';

async function request(path, options = {}) {
  const token = localStorage.getItem('qevents_admin_token');
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {}),
  };

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Request failed with status ${res.status}`);
  }
  return data;
}

export const api = {
  getOverview: () => request('/overview'),
  getServices: (category = 'All') =>
    request(`/services${category !== 'All' ? `?category=${encodeURIComponent(category)}` : ''}`),
  getWork: (params = {}) => {
    const qs = new URLSearchParams();
    if (params.category && params.category !== 'All') qs.set('category', params.category);
    if (params.q) qs.set('q', params.q);
    const query = qs.toString();
    return request(`/work${query ? `?${query}` : ''}`);
  },
  getWorkBySlug: (slug) => request(`/work/${encodeURIComponent(slug)}`),
  getTestimonials: () => request('/testimonials'),
  createTestimonial: (payload) =>
    request('/testimonials', { method: 'POST', body: JSON.stringify(payload) }),
  getBlogs: (params = {}) => {
    const qs = new URLSearchParams();
    if (params.category && params.category !== 'All') qs.set('category', params.category);
    if (params.q) qs.set('q', params.q);
    const query = qs.toString();
    return request(`/blogs${query ? `?${query}` : ''}`);
  },
  getBlogBySlug: (slug) => request(`/blogs/${encodeURIComponent(slug)}`),
  getFaqs: () => request('/faqs'),
  submitInquiry: (payload) =>
    request('/inquiries', { method: 'POST', body: JSON.stringify(payload) }),
  subscribeNewsletter: (email) =>
    request('/newsletter', { method: 'POST', body: JSON.stringify({ email }) }),
  getMediaAll: () => request('/media/all'),
  getMediaFolder: (path) => request(`/media?path=${encodeURIComponent(path)}`),

  // Admin
  adminLogin: (password) =>
    request('/admin/login', { method: 'POST', body: JSON.stringify({ password }) }),
  getAdminDashboard: () => request('/admin/dashboard'),
  updateInquiryStatus: (id, status) =>
    request(`/inquiries/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    }),
  deleteInquiry: (id) =>
    request(`/inquiries/${encodeURIComponent(id)}`, { method: 'DELETE' }),
  deleteTestimonial: (id) =>
    request(`/admin/testimonials/${encodeURIComponent(id)}`, { method: 'DELETE' }),
};
