let scoreAnimationTimer;

function renderResults(data) {
  const resultsSection = document.getElementById('resultsSection');
  const analysisGrid = document.getElementById('analysisGrid');
  const breakdownBars = document.getElementById('breakdownBars');
  
  // Animate score ring & color-code based on value
  animateScore(data.score, data.scoreBreakdown);
  
  // Analysis cards definitions with formatting rules
  const sections = [
    { title: 'Problem Solved', key: 'problem', tag: 'Problem Statement' },
    { title: 'Target Customers', key: 'targetAudience', tag: 'Target Audience' },
    { title: 'Market Opportunity', key: 'marketOpportunity', tag: 'Market Size & TAM' },
    { title: 'Competitor Landscape', key: 'competitors', tag: 'Market Competition' },
    { title: 'Key Risks & Watchouts', key: 'risks', tag: 'Risk Assessment' },
    { title: 'How You Make Money', key: 'revenueModel', tag: 'Monetization Plan' },
    { title: 'Step-by-Step MVP Plan', key: 'mvpRoadmap', tag: 'Launch Roadmap' },
  ];
  
  analysisGrid.innerHTML = '';
  sections.forEach((section, i) => {
    const card = document.createElement('div');
    card.className = 'analysis-card';
    card.style.animationDelay = `${i * 0.05}s`;
    
    const formattedContent = formatCardContent(data[section.key] || 'No information generated.');
    
    card.innerHTML = `
      <div class="card-header">
        <div class="card-title">${section.title}</div>
        <span class="card-tag">${section.tag}</span>
      </div>
      <div class="card-content">${formattedContent}</div>
    `;
    analysisGrid.appendChild(card);
  });
  
  // Score breakdown bars with visual high/mid/low colors
  if (data.scoreBreakdown) {
    const dims = [
      { label: 'Market Demand', key: 'marketSize' },
      { label: 'Feasibility', key: 'feasibility' },
      { label: 'Uniqueness', key: 'differentiation' },
      { label: 'Revenue Potential', key: 'monetization' },
      { label: 'Market Timing', key: 'timing' },
    ];
    breakdownBars.innerHTML = '';
    dims.forEach(dim => {
      const val = Math.max(0, Math.min(100, Number(data.scoreBreakdown[dim.key]) || 0));
      const tier = getScoreTier(val);
      
      const bar = document.createElement('div');
      bar.className = 'breakdown-bar-row';
      bar.innerHTML = `
        <div class="bar-label-group">
          <span class="bar-label">${dim.label}</span>
          <span class="bar-tier-tag" style="color: ${tier.color}; background: ${tier.bg};">${tier.label}</span>
        </div>
        <div class="bar-track">
          <div class="bar-fill" style="width:0%; background: ${tier.color};" data-target="${val}"></div>
        </div>
        <div class="bar-val" style="color: ${tier.color};">${val}</div>
      `;
      breakdownBars.appendChild(bar);
    });
    
    // Animate bars
    setTimeout(() => {
      document.querySelectorAll('.bar-fill').forEach(fill => {
        fill.style.width = fill.dataset.target + '%';
      });
    }, 80);
  }
  
  resultsSection.classList.remove('hidden');
  resultsSection.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' });
}

function getScoreTier(score) {
  if (score >= 75) {
    return { label: 'Strong', color: '#10B981', bg: 'rgba(16, 185, 129, 0.1)' };
  } else if (score >= 50) {
    return { label: 'Moderate', color: '#F59E0B', bg: 'rgba(245, 158, 11, 0.1)' };
  } else {
    return { label: 'Challenging', color: '#EF4444', bg: 'rgba(239, 68, 68, 0.1)' };
  }
}

function formatCardContent(text) {
  if (!text) return '';
  
  // Clean special characters
  let clean = String(text).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[ch]);
  
  // Check for numbered points (1), 2), 3) or 1., 2., 3.)
  if (/\b[1-3][\)\.]\s+/.test(clean)) {
    const parts = clean.split(/(?=\b[1-3][\)\.]\s+)/);
    let html = '<ul class="content-list">';
    parts.forEach(p => {
      const trimmed = p.trim();
      if (trimmed) {
        // Highlight title before colon if present
        const styled = trimmed.replace(/^([1-3][\)\.]\s*)([^:]+)(:)/, '$1<strong>$2</strong>$3');
        html += `<li class="content-item">${styled}</li>`;
      }
    });
    html += '</ul>';
    return html;
  }
  
  // Check for Phase patterns: Phase 1, Phase 2, Phase 3
  if (/Phase\s+[1-3]/i.test(clean)) {
    const parts = clean.split(/(?=Phase\s+[1-3])/i);
    let html = '<div class="phase-container">';
    parts.forEach(p => {
      const trimmed = p.trim();
      if (trimmed) {
        const highlighted = trimmed.replace(/^(Phase\s+[1-3][^:]*:?)/i, '<span class="phase-badge">$1</span>');
        html += `<div class="phase-step">${highlighted}</div>`;
      }
    });
    html += '</div>';
    return html;
  }
  
  // Split multiple sentences into clean readable bullet points or paragraphs
  const sentences = clean.split(/(?<=[.!?])\s+(?=[A-Z0-9])/);
  if (sentences.length > 1) {
    let html = '<div class="content-paragraphs">';
    sentences.forEach((s, idx) => {
      const trimmed = s.trim();
      if (trimmed) {
        html += `<p class="content-p"><span class="bullet-indicator"></span>${trimmed}</p>`;
      }
    });
    html += '</div>';
    return html;
  }
  
  return `<p class="content-p">${clean}</p>`;
}

function animateScore(score, breakdown) {
  const scoreNum = document.getElementById('scoreNum');
  const ringFill = document.getElementById('ringFill');
  const circumference = 2 * Math.PI * 50; // r=50
  
  const tier = getScoreTier(score);
  
  ringFill.style.stroke = tier.color;
  ringFill.style.strokeDasharray = circumference;
  ringFill.style.strokeDashoffset = circumference;
  
  setTimeout(() => {
    const offset = circumference - (score / 100) * circumference;
    ringFill.style.strokeDashoffset = offset;
  }, 40);
  
  // Count-up animation
  let current = 0;
  const duration = 900;
  const step = score / (duration / 16);
  clearInterval(scoreAnimationTimer);
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    scoreNum.textContent = String(score);
    scoreNum.style.color = tier.color;
    return;
  }
  scoreAnimationTimer = setInterval(() => {
    current = Math.min(current + step, score);
    scoreNum.textContent = Math.round(current);
    scoreNum.style.color = tier.color;
    if (current >= score) clearInterval(scoreAnimationTimer);
  }, 16);
}
