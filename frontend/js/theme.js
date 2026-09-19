(function() {
  const saved = localStorage.getItem('venturespark-theme') || 'light';
  document.documentElement.setAttribute('data-theme', saved);
  
  function initTheme() {
    const btn = document.getElementById('themeToggle');
    if (!btn) return;
    updateIcon();
    btn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('venturespark-theme', next);
      updateIcon();
    });
  }
  
  function updateIcon() {
    const icon = document.querySelector('.theme-icon');
    if (!icon) return;
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    icon.textContent = isDark ? '☀️' : '🌙';
  }
  
  document.addEventListener('DOMContentLoaded', initTheme);
})();
