const API_BASE = '/api';

const api = {
  async validate(idea) {
    const res = await fetch(`${API_BASE}/validate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ idea })
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.message || 'Validation failed');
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
    const res = await fetch(`${API_BASE}/history/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Failed to delete');
  }
};
