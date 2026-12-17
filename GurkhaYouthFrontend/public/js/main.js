// GurkhaYouth Public Site Interactive Scripts + Wilcon Animations
document.addEventListener('DOMContentLoaded', () => {
  // 1. Register Service Worker
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  }

  // 2. Scroll-Reveal Animations (IntersectionObserver with staggered delay)
  const revealEls = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && revealEls.length > 0) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = parseInt(entry.target.dataset.delay || '0', 10);
            setTimeout(() => entry.target.classList.add('is-visible'), delay);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // 3. Animated Stat Counters ([data-counter])
  const counterEls = document.querySelectorAll('[data-counter]');
  if ('IntersectionObserver' in window && counterEls.length > 0) {
    const counterObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = parseInt(el.dataset.counter || '0', 10);
          const duration = 1400;
          const start = performance.now();
          const step = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = Math.floor(eased * target).toLocaleString();
            if (progress < 1) requestAnimationFrame(step);
            else el.textContent = target.toLocaleString();
          };
          requestAnimationFrame(step);
          observer.unobserve(el);
        });
      },
      { threshold: 0.3 }
    );
    counterEls.forEach((el) => counterObserver.observe(el));
  }

  // 3b. Subtle Scroll Parallax ([data-parallax])
  const parallaxEls = document.querySelectorAll('[data-parallax]');
  if (parallaxEls.length > 0 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let ticking = false;
    const updateParallax = () => {
      parallaxEls.forEach((el) => {
        const speed = parseFloat(el.dataset.parallax || '0.2');
        const rect = el.parentElement.getBoundingClientRect();
        const offset = rect.top * speed;
        el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
      });
      ticking = false;
    };
    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(updateParallax);
        ticking = true;
      }
    }, { passive: true });
  }

  // 4. Mobile Hamburger Drawer
  const mobileNavBtn = document.getElementById('mobile-nav-btn');
  const mobileNavDrawer = document.getElementById('mobile-nav-drawer');
  if (mobileNavBtn && mobileNavDrawer) {
    mobileNavBtn.addEventListener('click', () => mobileNavDrawer.classList.toggle('hidden'));
  }

  // 5. Inquire Now / Consultation Modal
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

  // AJAX Inquiry Submit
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
      if (body.selectedProgram && !body.preferredTrack) {
        body.preferredTrack = body.selectedProgram;
      }

      try {
        const res = await fetch('/inquiries', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(body)
        });
        const data = await res.json();
        modalFeedback.classList.remove('hidden');
        if (res.ok && data.success) {
          modalFeedback.className = 'p-3 rounded bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm';
          modalFeedback.textContent = data.message || 'Thank you! We will contact you shortly.';
          modalForm.reset();
        } else {
          modalFeedback.className = 'p-3 rounded bg-red-50 border border-red-200 text-red-700 text-sm';
          modalFeedback.textContent = data.message || 'Could not submit inquiry.';
        }
      } catch {
        modalFeedback.classList.remove('hidden');
        modalFeedback.className = 'p-3 rounded bg-red-50 border border-red-200 text-red-700 text-sm';
        modalFeedback.textContent = 'Network error. Please try again.';
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Submit Inquiry';
      }
    });
  }

  // 6. Training Video Modal
  const videoModal = document.getElementById('video-modal');
  const videoFrame = document.getElementById('video-modal-frame');
  const videoClose = document.getElementById('video-modal-close');
  document.querySelectorAll('[data-open-video]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!videoModal || !videoFrame) return;
      const url = btn.dataset.openVideo;
      videoFrame.src = url.includes('?') ? `${url}&autoplay=1` : `${url}?autoplay=1`;
      videoModal.classList.remove('hidden');
      document.body.classList.add('overflow-hidden');
    });
  });
  const closeVideo = () => {
    if (videoModal && videoFrame) {
      videoModal.classList.add('hidden');
      videoFrame.src = '';
      document.body.classList.remove('overflow-hidden');
    }
  };
  if (videoClose) videoClose.addEventListener('click', closeVideo);
  if (videoModal) videoModal.addEventListener('click', (e) => { if (e.target === videoModal) closeVideo(); });

  // 7. Hero Carousel
  const slides = document.querySelectorAll('[data-hero-slide]');
  const dots = document.querySelectorAll('[data-hero-dot]');
  if (slides.length > 1) {
    let idx = 0;
    const showSlide = (i) => {
      idx = (i + slides.length) % slides.length;
      slides.forEach((s, k) => {
        s.classList.toggle('opacity-100', k === idx);
        s.classList.toggle('opacity-0', k !== idx);
        s.classList.toggle('pointer-events-none', k !== idx);
      });
      dots.forEach((d, k) => {
        d.classList.toggle('bg-brand-accent', k === idx);
        d.classList.toggle('w-8', k === idx);
        d.classList.toggle('bg-white/40', k !== idx);
        d.classList.toggle('w-4', k !== idx);
      });
    };
    setInterval(() => showSlide(idx + 1), 6000);
    dots.forEach((d, k) => d.addEventListener('click', () => showSlide(k)));
  }

  // 8. Testimonials Slider
  const testiTrack = document.getElementById('testimonial-track');
  const testiPrev = document.getElementById('testi-prev');
  const testiNext = document.getElementById('testi-next');
  if (testiTrack && testiTrack.children.length > 1) {
    let tIdx = 0;
    const total = testiTrack.children.length;
    const moveTesti = (i) => {
      tIdx = (i + total) % total;
      testiTrack.style.transform = `translateX(-${tIdx * 100}%)`;
    };
    if (testiPrev) testiPrev.addEventListener('click', () => moveTesti(tIdx - 1));
    if (testiNext) testiNext.addEventListener('click', () => moveTesti(tIdx + 1));
    setInterval(() => moveTesti(tIdx + 1), 6500);
  }

  // 9. Program Filters (on /programs)
  const programCards = document.querySelectorAll('[data-program-card]');
  const statusTabs = document.querySelectorAll('[data-status-tab]');
  const searchInput = document.getElementById('program-search');
  const emptyState = document.getElementById('programs-empty');
  if (programCards.length > 0) {
    let activeStatus = 'ALL';
    let query = '';
    const applyFilters = () => {
      let visible = 0;
      programCards.forEach((card) => {
        const matchStatus = activeStatus === 'ALL' || card.dataset.status === activeStatus;
        const matchQuery = !query || (card.dataset.search || '').toLowerCase().includes(query);
        const show = matchStatus && matchQuery;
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
          t.classList.toggle('bg-brand-surface', active);
          t.classList.toggle('text-white', active);
          t.classList.toggle('bg-slate-100', !active);
          t.classList.toggle('text-slate-700', !active);
        });
        applyFilters();
      })
    );
    if (searchInput) searchInput.addEventListener('input', (e) => { query = e.target.value.trim().toLowerCase(); applyFilters(); });
  }

  // 10. Gallery Lightbox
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
    const closeLb = () => { lightbox.classList.add('hidden'); document.body.classList.remove('overflow-hidden'); };
    if (lightboxClose) lightboxClose.addEventListener('click', closeLb);
    lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLb(); });
  }
});
