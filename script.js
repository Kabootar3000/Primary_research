document.addEventListener('DOMContentLoaded', function() {
  // DOM Elements
  const menuToggle = document.querySelector('.menu-toggle');
  const siteNav = document.querySelector('.site-nav');
  const navLinks = document.querySelectorAll('.site-nav a');
  const sections = document.querySelectorAll('section[id]');
  
  // Mobile menu toggle
  if (menuToggle) {
    menuToggle.addEventListener('click', function() {
      const isExpanded = this.getAttribute('aria-expanded') === 'true';
      this.setAttribute('aria-expanded', !isExpanded);
      siteNav.classList.toggle('active');
      document.body.style.overflow = isExpanded ? '' : 'hidden';
      this.classList.toggle('active');
    });
  }
  
  // Close mobile menu when clicking on a nav link
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (siteNav.classList.contains('active') && menuToggle) {
        menuToggle.setAttribute('aria-expanded', 'false');
        siteNav.classList.remove('active');
        document.body.style.overflow = '';
        menuToggle.classList.remove('active');
      }
    });
  });
  
  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (!href || href === '#') return;
      
      const target = document.querySelector(href);
      if (!target) return;
      
      e.preventDefault();
      
      // Calculate the scroll position, accounting for fixed header
      const headerOffset = document.querySelector('.site-header').offsetHeight;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset - 20;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      
      // Update URL without causing a page reload
      if (history.pushState) {
        history.pushState(null, null, href);
      } else {
        location.hash = href;
      }
    });
  });
  
  // Active link highlighting on scroll
  function highlightNav() {
    let current = '';
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      
      if (pageYOffset >= (sectionTop - 200)) {
        current = section.getAttribute('id');
      }
    });
    
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  }
  
  // Run once on load and then on scroll
  highlightNav();
  window.addEventListener('scroll', highlightNav);
  
  // Accordion behavior
  document.querySelectorAll('.accordion').forEach(acc => {
    const btn = acc.querySelector('.accordion-btn');
    const content = acc.querySelector('.accordion-content');
    
    if (btn && content) {
      btn.addEventListener('click', () => {
        const isExpanded = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', !isExpanded);
        content.style.maxHeight = isExpanded ? '0' : `${content.scrollHeight}px`;
        content.setAttribute('aria-hidden', isExpanded);
      });
    }
  });
  
  // Initialize any charts or other interactive elements
  initializeCharts();
});

function initializeCharts() {
  // Initialize any chart-related functionality here
  // This is a placeholder for any chart initialization code
}
    const btn = qs('.accordion-trigger', acc);
    const panel = qs('.accordion-panel', acc);
    if (!btn || !panel) return;

    const open = (v) => {
      if (v) {
        acc.setAttribute('open', '');
        btn.setAttribute('aria-expanded', 'true');
      } else {
        acc.removeAttribute('open');
        btn.setAttribute('aria-expanded', 'false');
      }
    };

    btn.addEventListener('click', () => {
      const isOpen = acc.hasAttribute('open');
      open(!isOpen);
    });
  });

  // Responsive nav toggle
  const toggle = qs('.nav-toggle');
  const list = qs('.site-nav ul');
  if (toggle && list) {
    toggle.addEventListener('click', () => {
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!expanded));
      list.classList.toggle('open');
      list.setAttribute('aria-expanded', String(!expanded));
    });
    // Close nav on link click (mobile)
    navLinks.forEach((lnk) => lnk.addEventListener('click', () => {
      if (list.classList.contains('open')) {
        toggle.setAttribute('aria-expanded', 'false');
        list.classList.remove('open');
        list.setAttribute('aria-expanded', 'false');
      }
    }));
  }

  // Chart downloads: button has data-download-target="prev"; copy previous <img> src to link href
  qsa('[data-download-target="prev"]').forEach((btn) => {
    const fig = btn.closest('figure');
    const img = fig ? qs('img', fig) : null;
    if (img && img.src) {
      btn.setAttribute('href', img.src);
    }
  });

  // Footer year
  const yearEl = qs('#year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Back to top shortcut
  const toTop = qs('#to-top');
  if (toTop) {
    toTop.addEventListener('click', (e) => {
      if (location.hash) e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      history.replaceState(null, '', location.pathname);
    });
  }
})();
