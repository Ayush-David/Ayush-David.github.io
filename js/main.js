document.addEventListener('DOMContentLoaded', () => {
  const sections = [...document.querySelectorAll('main section[id]')];
  const navLinks = [...document.querySelectorAll('.site-nav a[href^="#"]')];
  const linkById = new Map(navLinks.map(link => [link.getAttribute('href').slice(1), link]));

  const observer = new IntersectionObserver(entries => {
    const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!visible) return;
    navLinks.forEach(link => link.classList.remove('active'));
    const active = linkById.get(visible.target.id);
    if (active) active.classList.add('active');
  }, { rootMargin: '-35% 0px -55% 0px', threshold: [0.15, 0.3, 0.6] });

  sections.forEach(section => observer.observe(section));
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Initialize UI enhancements
  try {
    if (!prefersReducedMotion) {
      initScrollAnimations();
      initProfessionalAnimations();
    }
    initBackToTop();
    initQuickJump();
    initBibtexCopy();
    initProjectFilters();
    initThemeToggle();
  } catch (e) {
    // non-fatal
    console.warn('UI init error', e);
  }

  // Hamburger visual toggle & auto-close on link click for small screens
  const navToggle = document.getElementById('nav-toggle');
  const hamburger = document.querySelector('.hamburger');
  if (navToggle && hamburger) {
    navToggle.addEventListener('change', () => {
      if (navToggle.checked) hamburger.classList.add('active');
      else hamburger.classList.remove('active');
    });
    document.querySelectorAll('.site-nav a').forEach(link => {
      link.addEventListener('click', () => {
        navToggle.checked = false;
        hamburger.classList.remove('active');
      });
    });
  }
});

// Enhanced scroll animations
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);
  
  // Observe sections for fade-in animation
  const sections = document.querySelectorAll('section');
  sections.forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'all 0.6s ease';
    observer.observe(section);
  });
}

// Professional animations for CV engineer portfolio
function initProfessionalAnimations() {
  const subtitle = document.querySelector('.hero-subtitle');
  if (subtitle) {
    // Subtle fade-in with professional timing
    subtitle.style.opacity = '0';
    subtitle.style.transform = 'translateY(10px)';
    subtitle.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
    
    setTimeout(() => {
      subtitle.style.opacity = '1';
      subtitle.style.transform = 'translateY(0)';
    }, 800);
  }
  
  // Professional project card interactions
  const projectCards = document.querySelectorAll('.project-card');
  projectCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      const img = card.querySelector('img');
      if (img) {
        img.style.filter = 'brightness(1.1) contrast(1.05)';
      }
    });
    
    card.addEventListener('mouseleave', () => {
      const img = card.querySelector('img');
      if (img) {
        img.style.filter = 'none';
      }
    });
  });
}

// Back to top functionality
function initBackToTop() {
  const backToTopBtn = document.getElementById('back-to-top');
  if (!backToTopBtn) return;
  
  // Show/hide button based on scroll position
  window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
      backToTopBtn.style.display = 'inline-flex';
    } else {
      backToTopBtn.style.display = 'none';
    }
  });
  
  // Smooth scroll to top
  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

function initThemeToggle() {
  const buttons = [...document.querySelectorAll('#theme-toggle, .theme-toggle')];
  if (!buttons.length) return;

  const applyTheme = (theme) => {
    if (theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    buttons.forEach(btn => {
      const isDark = theme === 'dark';
      btn.setAttribute('aria-pressed', isDark ? 'true' : 'false');
      btn.textContent = isDark ? 'Light' : 'Dark';
    });
  };

  const saved = localStorage.getItem('theme') === 'dark' ? 'dark' : 'light';
  applyTheme(saved);

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      localStorage.setItem('theme', next);
      applyTheme(next);
    });
  });
}

function initProjectFilters() {
  const buttons = [...document.querySelectorAll('.filter-btn[data-filter]')];
  const cards = [...document.querySelectorAll('.project-card[data-category]')];
  if (!buttons.length || !cards.length) return;

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      buttons.forEach(b => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      cards.forEach(card => {
        const cats = (card.dataset.category || '').split(/\s+/);
        const show = filter === 'all' || cats.includes(filter);
        card.classList.toggle('is-hidden', !show);
      });
    });
  });
}

// Scroll parallax intentionally omitted for layout stability and reduced-motion accessibility.

// Add CSS animations
const animationStyles = document.createElement('style');
animationStyles.textContent = `
  @keyframes slideIn {
    from { transform: translateX(100%); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
  }
  
  @keyframes slideOut {
    from { transform: translateX(0); opacity: 1; }
    to { transform: translateX(100%); opacity: 0; }
  }
  
  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    25% { transform: translateX(-5px); }
    75% { transform: translateX(5px); }
  }
  
  @keyframes glow {
    0%, 100% { box-shadow: 0 0 5px var(--accent); }
    50% { box-shadow: 0 0 20px var(--accent), 0 0 30px var(--accent); }
  }
  
  .notification button {
    background: none;
    border: none;
    color: var(--muted);
    cursor: pointer;
    font-size: 1.2rem;
    padding: 0;
    width: 20px;
    height: 20px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  
  .notification button:hover {
    color: var(--text);
  }
  
  input.error, textarea.error {
    border-color: #ef4444 !important;
    box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1) !important;
  }
  
  input.success, textarea.success {
    border-color: #10b981 !important;
    box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.1) !important;
  }
  
  .hamburger.active span:nth-child(1) {
    transform: rotate(45deg) translate(5px, 5px);
  }
  
  .hamburger.active span:nth-child(2) {
    opacity: 0;
  }
  
  .hamburger.active span:nth-child(3) {
    transform: rotate(-45deg) translate(7px, -6px);
  }
`;

document.head.appendChild(animationStyles);


// BibTeX one-click copy
function initBibtexCopy() {
  document.querySelectorAll('.bibtex-copy').forEach(btn => {
    btn.addEventListener('click', async () => {
      const target = document.getElementById(btn.dataset.copyTarget);
      if (!target || !navigator.clipboard) return;
      try {
        await navigator.clipboard.writeText(target.textContent);
        const prev = btn.textContent;
        btn.textContent = 'Copied';
        setTimeout(() => { btn.textContent = prev; }, 1500);
      } catch (_) {}
    });
  });
}

// Ctrl+K / Cmd+K Quick-Jump Palette
function initQuickJump() {
  const dialog = document.getElementById('quick-jump');
  const input = document.getElementById('quick-jump-input');
  const results = document.getElementById('quick-jump-results');
  const openBtn = document.getElementById('open-quick-jump');
  const closeBtn = document.getElementById('quick-jump-close');
  if (!dialog || !input || !results) return;

  const items = [];
  document.querySelectorAll('main section[id]').forEach(sec => {
    const h2 = sec.querySelector('h2');
    if (h2) items.push({ title: h2.textContent.trim(), cat: 'Section', href: `#${sec.id}` });
  });
  document.querySelectorAll('.project-card h3').forEach(h3 => {
    items.push({ title: h3.textContent.trim(), cat: 'Project', href: '#selected-work' });
  });
  document.querySelectorAll('#publications .report-title').forEach(el => {
    items.push({ title: el.textContent.trim(), cat: 'Publication', href: '#publications' });
  });
  document.querySelectorAll('#technical-reports .report-title').forEach(el => {
    items.push({ title: el.textContent.trim(), cat: 'Report', href: '#technical-reports' });
  });
  document.querySelectorAll('.repo-card h3 a').forEach(a => {
    items.push({ title: a.textContent.trim(), cat: 'Repo', href: a.href, external: true });
  });

  let selectedIndex = 0;

  function render(query) {
    const q = query.trim().toLowerCase();
    const filtered = q ? items.filter(i => i.title.toLowerCase().includes(q) || i.cat.toLowerCase().includes(q)) : items;
    selectedIndex = 0;
    results.innerHTML = '';
    if (!filtered.length) {
      const li = document.createElement('li');
      li.style.padding = '0.75rem';
      li.style.color = 'var(--color-text-muted)';
      li.textContent = 'No matching items';
      results.appendChild(li);
      return;
    }
    filtered.slice(0, 12).forEach((item, idx) => {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = item.href;
      if (item.external) {
        a.target = '_blank';
        a.rel = 'noopener';
      }
      if (idx === 0) a.classList.add('is-selected');
      const spanTitle = document.createElement('span');
      spanTitle.textContent = item.title;
      const spanCat = document.createElement('span');
      spanCat.className = 'quick-jump-cat';
      spanCat.textContent = item.cat;
      a.append(spanTitle, spanCat);
      a.addEventListener('click', () => dialog.close());
      li.appendChild(a);
      results.appendChild(li);
    });
  }

  function openPalette() {
    input.value = '';
    render('');
    if (typeof dialog.showModal === 'function') dialog.showModal();
    input.focus();
  }

  if (openBtn) openBtn.addEventListener('click', openPalette);
  if (closeBtn) closeBtn.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
  input.addEventListener('input', () => render(input.value));

  input.addEventListener('keydown', e => {
    const links = [...results.querySelectorAll('a')];
    if (!links.length) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      links[selectedIndex]?.classList.remove('is-selected');
      selectedIndex = (selectedIndex + 1) % links.length;
      links[selectedIndex]?.classList.add('is-selected');
      links[selectedIndex]?.scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      links[selectedIndex]?.classList.remove('is-selected');
      selectedIndex = (selectedIndex - 1 + links.length) % links.length;
      links[selectedIndex]?.classList.add('is-selected');
      links[selectedIndex]?.scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'Enter') {
      e.preventDefault();
      links[selectedIndex]?.click();
    }
  });

  document.addEventListener('keydown', e => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (dialog.open) dialog.close();
      else openPalette();
    }
  });
}
