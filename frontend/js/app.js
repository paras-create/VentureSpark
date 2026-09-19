document.addEventListener('DOMContentLoaded', function() {
  // Tab switching via Segmented Control
  document.querySelectorAll('.segment-btn').forEach(tab => {
    tab.addEventListener('click', function() {
      window.switchTab(this.dataset.tab);
    });
  });
});

window.switchTab = function(tab) {
  document.querySelectorAll('.segment-btn').forEach(t => {
    t.classList.toggle('active', t.dataset.tab === tab);
  });
  document.querySelectorAll('.view').forEach(v => v.classList.add('hidden'));
  
  const targetView = document.getElementById(tab + 'View');
  if (targetView) {
    targetView.classList.remove('hidden');
  }
  
  if (tab === 'history') {
    loadHistory();
  }
};

window.showLoading = function() {
  document.getElementById('loadingSection').classList.remove('hidden');
  document.getElementById('resultsSection').classList.add('hidden');
};

window.hideLoading = function() {
  document.getElementById('loadingSection').classList.add('hidden');
};

window.showResults = function(data) {
  hideLoading();
  renderResults(data);
};

window.submitIdea = async function(idea) {
  showLoading();
  const btn = document.getElementById('validateBtn');
  btn.disabled = true;
  btn.classList.remove('active');
  
  try {
    const result = await api.validate(idea);
    showResults(result);
  } catch (err) {
    hideLoading();
    alert('Error: ' + err.message);
  } finally {
    btn.disabled = false;
    btn.classList.add('active');
  }
};
