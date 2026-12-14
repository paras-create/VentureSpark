const API_BASE = '/api';

async function mutationHeaders() {
  const res = await fetch(`${API_BASE}/csrf`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Session unavailable. Please reload and sign in.');
  const { header, token } = await res.json();
  return header && token ? { [header]: token } : {};
}

const api = {
  async validate(idea) {
    const res = await fetch(`${API_BASE}/validate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...await mutationHeaders() },
      body: JSON.stringify({ idea })
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.message || err.detail || 'Validation failed');
    }
    return res.json();
  },
  
  async getHistory(page = 0, size = 20) {
    const res = await fetch(`${API_BASE}/history?page=${page}&size=${size}`);
    if (!res.ok) throw new Error('Failed to fetch history');
    return res.json();
  },
  
  async getById(id) {
    const res = await fetch(`${API_BASE}/history/${id}`);
    if (!res.ok) throw new Error('Not found');
    return res.json();
  },
  
  async deleteById(id) {
    const res = await fetch(`${API_BASE}/history/${id}`, { method: 'DELETE', headers: await mutationHeaders() });
    if (!res.ok) throw new Error('Failed to delete');
  }
};
