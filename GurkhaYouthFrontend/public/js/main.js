// GurkhaYouth Public Site Interactive Scripts
document.addEventListener('DOMContentLoaded', () => {
  // 1. Register Service Worker & PWA Install Banner
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  }

  let deferredPrompt = null;
  const pwaInstallBtn = document.getElementById('pwa-install-btn');
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    if (pwaInstallBtn) pwaInstallBtn.classList.remove('opacity-60');
  });

  if (pwaInstallBtn) {
    pwaInstallBtn.addEventListener('click', async () => {
      if (deferredPrompt) {
        deferredPrompt.prompt();
        await deferredPrompt.userChoice;
        deferredPrompt = null;
      } else {
        alert('To install GurkhaYouth App: tap your browser menu (⋮ or Share) and choose "Add to Home Screen".');
      }
    });
  }

  // 2. Consultation Modal Controls
  const modal = document.getElementById('consultation-modal');
  const openBtns = document.querySelectorAll('[data-open-consultation]');
  const closeBtns = document.querySelectorAll('[data-close-consultation]');

  openBtns.forEach((btn) =>
    btn.addEventListener('click', () => {
      if (modal) {
        modal.classList.remove('hidden');
        document.body.classList.add('overflow-hidden');
      }
    })
  );

  const closeModal = () => {
    if (modal) {
      modal.classList.add('hidden');
      document.body.classList.remove('overflow-hidden');
    }
  };
  closeBtns.forEach((btn) => btn.addEventListener('click', closeModal));
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  // AJAX Consultation Form Submit
  const modalForm = document.getElementById('consultation-modal-form');
  const modalFeedback = document.getElementById('consultation-modal-feedback');
  if (modalForm) {
    modalForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const submitBtn = modalForm.querySelector('button[type="submit"]');
      submitBtn.disabled = true;
      submitBtn.textContent = 'Submitting...';
      modalFeedback.className = 'hidden';

      const formData = new FormData(modalForm);
      const body = Object.fromEntries(formData.entries());

      try {
        const res = await fetch('/inquiries', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(body)
        });
        const data = await res.json();
        modalFeedback.classList.remove('hidden');
        if (res.ok && data.success) {
          modalFeedback.className = 'p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm';
          modalFeedback.textContent = data.message || 'Thank you! We will contact you shortly.';
          modalForm.reset();
        } else {
          modalFeedback.className = 'p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm';
          modalFeedback.textContent = data.message || 'Could not submit inquiry.';
        }
      } catch {
        modalFeedback.classList.remove('hidden');
        modalFeedback.className = 'p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm';
        modalFeedback.textContent = 'Network error. Please try again or contact us via WhatsApp.';
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Submit Request';
      }
    });
  }

  // 3. Mobile "More" Drawer Toggle
  const moreBtn = document.getElementById('mobile-more-btn');
  const moreDrawer = document.getElementById('mobile-more-drawer');
  const closeMoreBtn = document.getElementById('close-mobile-more');
  if (moreBtn && moreDrawer) {
    moreBtn.addEventListener('click', () => moreDrawer.classList.remove('hidden'));
    if (closeMoreBtn) closeMoreBtn.addEventListener('click', () => moreDrawer.classList.add('hidden'));
    moreDrawer.addEventListener('click', (e) => {
      if (e.target === moreDrawer) moreDrawer.classList.add('hidden');
    });
  }

  // 4. Hero Photo Carousel (Auto-play + Controls + Counter)
  const slides = document.querySelectorAll('[data-hero-slide]');
  const dots = document.querySelectorAll('[data-hero-dot]');
  const heroCounter = document.getElementById('hero-counter');
  const prevBtn = document.getElementById('hero-prev');
  const nextBtn = document.getElementById('hero-next');
  if (slides.length > 0) {
    let idx = 0;
    const showSlide = (i) => {
      idx = (i + slides.length) % slides.length;
      slides.forEach((s, k) => {
        s.classList.toggle('opacity-100', k === idx);
        s.classList.toggle('opacity-0', k !== idx);
        s.classList.toggle('pointer-events-none', k !== idx);
      });
      dots.forEach((d, k) => {
        d.classList.toggle('bg-white', k === idx);
        d.classList.toggle('w-8', k === idx);
        d.classList.toggle('bg-white/35', k !== idx);
        d.classList.toggle('w-3', k !== idx);
      });
      if (heroCounter) {
        heroCounter.textContent = `${String(idx + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
      }
    };
    let timer = setInterval(() => showSlide(idx + 1), 5000);
    const resetTimer = () => {
      clearInterval(timer);
      timer = setInterval(() => showSlide(idx + 1), 5000);
    };
    if (prevBtn) prevBtn.addEventListener('click', () => { showSlide(idx - 1); resetTimer(); });
    if (nextBtn) nextBtn.addEventListener('click', () => { showSlide(idx + 1); resetTimer(); });
    dots.forEach((d, k) => d.addEventListener('click', () => { showSlide(k); resetTimer(); }));
  }

  // 5. Filterable Training Programs Grid (Status Tabs + Search + Category Chips)
  const programCards = document.querySelectorAll('[data-program-card]');
  const statusTabs = document.querySelectorAll('[data-status-tab]');
  const categoryChips = document.querySelectorAll('[data-category-chip]');
  const searchInput = document.getElementById('program-search');
  const emptyState = document.getElementById('programs-empty');

  if (programCards.length > 0) {
    let activeStatus = 'ALL';
    let activeCategory = 'ALL';
    let query = '';

    const applyFilters = () => {
      let visible = 0;
      programCards.forEach((card) => {
        const st = card.dataset.status || '';
        const cat = card.dataset.category || '';
        const text = (card.dataset.search || '').toLowerCase();
        const matchStatus = activeStatus === 'ALL' || st === activeStatus;
        const matchCat = activeCategory === 'ALL' || cat === activeCategory;
        const matchQuery = !query || text.includes(query);
        const show = matchStatus && matchCat && matchQuery;
        card.classList.toggle('hidden', !show);
        if (show) visible++;
      });
      if (emptyState) emptyState.classList.toggle('hidden', visible > 0);
    };

    statusTabs.forEach((tab) =>
      tab.addEventListener('click', () => {
        activeStatus = tab.dataset.statusTab;
        statusTabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle('bg-olive-800', active);
          t.classList.toggle('text-white', active);
          t.classList.toggle('bg-slate-100', !active);
          t.classList.toggle('text-slate-700', !active);
        });
        applyFilters();
      })
    );

    categoryChips.forEach((chip) =>
      chip.addEventListener('click', () => {
        activeCategory = chip.dataset.categoryChip;
        categoryChips.forEach((c) => {
          const active = c === chip;
          c.classList.toggle('bg-olive-800', active);
          c.classList.toggle('text-white', active);
          c.classList.toggle('border-olive-800', active);
          c.classList.toggle('bg-white', !active);
          c.classList.toggle('text-slate-700', !active);
        });
        applyFilters();
      })
    );

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        query = e.target.value.trim().toLowerCase();
        applyFilters();
      });
    }
  }

  // 6. Categorized Tabbed FAQ Accordion + Collapse All
  const faqTabs = document.querySelectorAll('[data-faq-tab]');
  const faqItems = document.querySelectorAll('[data-faq-item]');
  const collapseAllBtn = document.getElementById('faq-collapse-all');

  if (faqTabs.length > 0) {
    const showFaqCategory = (cat) => {
      faqItems.forEach((item) => {
        item.classList.toggle('hidden', cat !== 'ALL' && item.dataset.faqCategory !== cat);
      });
    };
    faqTabs.forEach((tab) =>
      tab.addEventListener('click', () => {
        faqTabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle('bg-olive-800', active);
          t.classList.toggle('text-white', active);
          t.classList.toggle('bg-slate-100', !active);
          t.classList.toggle('text-slate-700', !active);
        });
        showFaqCategory(tab.dataset.faqTab);
      })
    );
    showFaqCategory(faqTabs[0].dataset.faqTab);
  }

  document.querySelectorAll('[data-faq-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const panel = btn.nextElementSibling;
      const icon = btn.querySelector('[data-faq-chevron]');
      panel.classList.toggle('hidden');
      if (icon) icon.classList.toggle('rotate-180');
    });
  });

  if (collapseAllBtn) {
    collapseAllBtn.addEventListener('click', () => {
      document.querySelectorAll('[data-faq-panel]').forEach((p) => p.classList.add('hidden'));
      document.querySelectorAll('[data-faq-chevron]').forEach((i) => i.classList.remove('rotate-180'));
    });
  }

  // 7. Gallery Lightbox
  const lightbox = document.getElementById('gallery-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');
  document.querySelectorAll('[data-lightbox-src]').forEach((el) => {
    el.addEventListener('click', () => {
      if (!lightbox || !lightboxImg) return;
      lightboxImg.src = el.dataset.lightboxSrc;
      if (lightboxCaption) lightboxCaption.textContent = el.dataset.lightboxCaption || '';
      lightbox.classList.remove('hidden');
      document.body.classList.add('overflow-hidden');
    });
  });
  if (lightbox) {
    const closeLb = () => {
      lightbox.classList.add('hidden');
      document.body.classList.remove('overflow-hidden');
    };
    if (lightboxClose) lightboxClose.addEventListener('click', closeLb);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLb();
    });
  }
});
