let historyData = [];

async function loadHistory() {
  try {
    const page = await api.getHistory(0, 50);
    historyData = page.content || [];
    renderHistory(historyData);
  } catch (e) {
    console.error('Failed to load history', e);
  }
}

function renderHistory(items) {
  const list = document.getElementById('historyList');
  const empty = document.getElementById('historyEmpty');
  list.innerHTML = '';
  
  if (items.length === 0) {
    empty.classList.remove('hidden');
    return;
  }
  empty.classList.add('hidden');
  
  items.forEach(item => {
    // Apple style subtle score badge
    const scoreBg = item.score >= 70 ? 'rgba(30, 142, 62, 0.08)' : item.score >= 40 ? 'rgba(227, 116, 0, 0.08)' : 'rgba(217, 48, 37, 0.08)';
    const scoreColor = item.score >= 70 ? '#1E8E3E' : item.score >= 40 ? '#E37400' : '#D93025';
    const date = new Date(item.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    
    const el = document.createElement('div');
    el.className = 'history-item';
    el.innerHTML = `
      <div class="item-idea">${escapeHtml(item.idea)}</div>
      <div class="item-meta">
        <span class="score-badge" style="color: ${scoreColor}; background: ${scoreBg};">${item.score}/100</span>
        <span class="item-date">${date}</span>
        <button class="delete-btn" data-id="${item.id}" title="Delete Record">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="3 6 5 6 21 6"></polyline>
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
          </svg>
        </button>
      </div>
    `;
    
    // Click item to view results in validate view
    el.addEventListener('click', async function(e) {
      if (e.target.closest('.delete-btn')) return;
      try {
        const full = await api.getById(item.id);
        window.switchTab('validate');
        const textarea = document.getElementById('ideaInput');
        textarea.value = full.idea;
        textarea.dispatchEvent(new Event('input'));
        window.showResults(full);
      } catch(err) {
        alert('Failed to load this record.');
      }
    });
    
    list.appendChild(el);
  });
  
  // Delete handlers
  list.querySelectorAll('.delete-btn').forEach(btn => {
    btn.addEventListener('click', async function(e) {
      e.stopPropagation();
      const id = this.dataset.id;
      if (!confirm('Delete this startup analysis?')) return;
      try {
        await api.deleteById(id);
        historyData = historyData.filter(h => h.id !== id);
        renderHistory(historyData);
      } catch(err) {
        alert('Failed to delete.');
      }
    });
  });
}

function escapeHtml(str) {
  if (!str) return '';
  return str.replace(/[&<>"']/g, function(m) {
    return {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#039;'
    }[m];
  });
}

document.addEventListener('DOMContentLoaded', function() {
  const searchInput = document.getElementById('historySearch');
  if (searchInput) {
    searchInput.addEventListener('input', function() {
      const q = this.value.toLowerCase();
      const filtered = historyData.filter(h => h.idea && h.idea.toLowerCase().includes(q));
      renderHistory(filtered);
    });
  }
});
