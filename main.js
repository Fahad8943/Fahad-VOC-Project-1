/* ==========================================================================
   EDITKARO.IN - CYBER-NEXT STUDIO JAVASCRIPT
   Handles: Cyan Interactive Particle Canvas, 3D Mouse Parallax Tilt, 
            ScrollSpy Nav, ScrollReveal Animations, Lightbox Player
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* -------------------------------------------------------------------------- */
  /* 1. Holographic Electric Cyan Interactive Particle Canvas                    */
  /* -------------------------------------------------------------------------- */
  const canvas = document.getElementById('ambient-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    let mouseX = width / 2;
    let mouseY = height / 2;

    const particles = [];
    const particleCount = Math.min(width < 768 ? 25 : 60, 75);

    class Particle {
      constructor() {
        this.reset();
      }

      reset() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.radius = Math.random() * 1.8 + 0.4;
        this.vx = (Math.random() - 0.5) * 0.4;
        this.vy = (Math.random() - 0.5) * 0.4;
        this.alpha = Math.random() * 0.5 + 0.15;
      }

      update() {
        // Mouse repelling physics
        const dx = mouseX - this.x;
        const dy = mouseY - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          const angle = Math.atan2(dy, dx);
          this.x -= Math.cos(angle) * 1.5;
          this.y -= Math.sin(angle) * 1.5;
        }

        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 240, 255, ${this.alpha})`;
        ctx.shadowBlur = 8;
        ctx.shadowColor = '#00F0FF';
        ctx.fill();
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });

    function animateCanvas() {
      ctx.clearRect(0, 0, width, height);
      particles.forEach(p => {
        p.update();
        p.draw();
      });
      requestAnimationFrame(animateCanvas);
    }

    animateCanvas();

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });
  }

  /* -------------------------------------------------------------------------- */
  /* 2. Light & Dark Theme Switcher with LocalStorage Memory                     */
  /* -------------------------------------------------------------------------- */
  const themeToggleBtn = document.getElementById('theme-toggle');
  const savedTheme = localStorage.getItem('editkaro-theme');

  if (savedTheme === 'light') {
    document.body.classList.add('light-theme');
  }

  themeToggleBtn?.addEventListener('click', () => {
    document.body.classList.toggle('light-theme');
    const currentTheme = document.body.classList.contains('light-theme') ? 'light' : 'dark';
    localStorage.setItem('editkaro-theme', currentTheme);
  });

  /* -------------------------------------------------------------------------- */
  /* 3. Mobile Navigation Menu Toggle & ScrollSpy                               */
  /* -------------------------------------------------------------------------- */
  const hamburger = document.querySelector('.hamburger-menu');
  const navLinks = document.querySelector('.nav-links');
  const navItems = document.querySelectorAll('.nav-item');
  const sections = document.querySelectorAll('section[id]');

  hamburger?.addEventListener('click', () => {
    navLinks?.classList.toggle('active');
  });

  navItems.forEach(item => {
    item.addEventListener('click', () => {
      navLinks?.classList.remove('active');
      navItems.forEach(i => i.classList.remove('active'));
      item.classList.add('active');
    });
  });

  // ScrollSpy Active Link Indicator
  window.addEventListener('scroll', () => {
    let current = '';
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
      const sectionTop = section.offsetTop - 150;
      const sectionHeight = section.offsetHeight;
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    if (current) {
      navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href') === `#${current}`) {
          item.classList.add('active');
        }
      });
    }
  });

  /* -------------------------------------------------------------------------- */
  /* 4. 3D Mouse Parallax Tilt Effect for Cards                                 */
  /* -------------------------------------------------------------------------- */
  const tiltCards = document.querySelectorAll('.tilt-card');
  tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -7;
      const rotateY = ((x - centerX) / centerX) * 7;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)`;
    });
  });

  /* -------------------------------------------------------------------------- */
  /* 5. ScrollReveal Animations via IntersectionObserver                        */
  /* -------------------------------------------------------------------------- */
  const revealElements = document.querySelectorAll('.reveal-on-scroll');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.15 });

  revealElements.forEach(el => revealObserver.observe(el));

  /* -------------------------------------------------------------------------- */
  /* 6. Interactive Capability Accordion Slats Toggle                           */
  /* -------------------------------------------------------------------------- */
  const slatItems = document.querySelectorAll('.slat-item');
  slatItems.forEach(slat => {
    slat.addEventListener('click', () => {
      slatItems.forEach(s => s.classList.remove('active'));
      slat.classList.add('active');
    });
  });

  /* -------------------------------------------------------------------------- */
  /* 7. User Exact 9 YouTube Portfolio Dataset & Masonry Grid Generator         */
  /* -------------------------------------------------------------------------- */
  const portfolioData = [
    {
      id: 1,
      category: 'short-form',
      categoryLabel: 'Short-form / Reels',
      title: '3 Video Editing Tips for Viral Shorts & Reels',
      desc: 'Retention-engineered short-form edit with kinetic captions, sound design, and custom frame animations.',
      duration: '0:45',
      views: '4.8M Views',
      videoUrl: 'https://www.youtube.com/watch?v=ZD7OYFFamKo',
      thumb: 'assets/images/shortform_thumb.jpg',
      size: 'size-large'
    },
    {
      id: 2,
      category: 'long-form',
      categoryLabel: 'Long-form Podcast',
      title: '$100K/Month Agency Blueprint: The Complete AI-Powered Masterclass',
      desc: 'High-production masterclass podcast with multi-cam switching and motion graphic overlays.',
      duration: '42:10',
      views: '1.2M Views',
      videoUrl: 'https://www.youtube.com/watch?v=fY90vmW3FTg',
      thumb: 'assets/images/hero_bg.jpg',
      size: 'size-normal'
    },
    {
      id: 3,
      category: 'gaming',
      categoryLabel: 'Gaming Edits',
      title: 'The Beauty of Cyberpunk 2077',
      desc: 'Atmospheric cinematic edit featuring custom speed ramping, sound risers, and neon color grade.',
      duration: '4:15',
      views: '890K Views',
      videoUrl: 'https://www.youtube.com/watch?v=rxwYBXzOPJw',
      thumb: 'assets/images/football_thumb.jpg',
      size: 'size-normal'
    },
    {
      id: 4,
      category: 'football',
      categoryLabel: 'Football Edits',
      title: 'Champions League Speed Ramp Edit',
      desc: 'High-energy beat-synced edit with optical flow speed ramping and stadium acoustics.',
      duration: '2:30',
      views: '3.4M Views',
      videoUrl: 'https://www.youtube.com/watch?v=1nNt4BN85t4',
      thumb: 'assets/images/football_thumb.jpg',
      size: 'size-wide'
    },
    {
      id: 5,
      category: 'documentary',
      categoryLabel: 'Documentary Style',
      title: 'A.I. Revolution | Full Documentary (NOVA | PBS)',
      desc: 'Pacing-focused documentary style with archival rotoscoping and orchestral score layering.',
      duration: '52:40',
      views: '6.7M Views',
      videoUrl: 'https://www.youtube.com/watch?v=-sB12gk9ESA',
      thumb: 'assets/images/hero_bg.jpg',
      size: 'size-normal'
    },
    {
      id: 6,
      category: 'ecommerce',
      categoryLabel: 'eCommerce Ads',
      title: 'Rolex Cosmograph Daytona Commercial',
      desc: 'Luxury product commercial with macro lens stabilization, 3D reflection passes, and gold grading.',
      duration: '1:00',
      views: '2.1M Views',
      videoUrl: 'https://www.youtube.com/watch?v=0aeewxUzKjo',
      thumb: 'assets/images/shortform_thumb.jpg',
      size: 'size-normal'
    },
    {
      id: 7,
      category: 'color-grade',
      categoryLabel: 'Color Grading',
      title: 'How I Color Grade my Videos in DaVinci Resolve',
      desc: 'DaVinci Resolve color grading showcase converting LOG footage into filmic Rec.709 warmth.',
      duration: '15:20',
      views: '540K Views',
      videoUrl: 'https://www.youtube.com/watch?v=gSMyVLQojdE',
      thumb: 'assets/images/football_thumb.jpg',
      size: 'size-wide'
    },
    {
      id: 8,
      category: 'anime',
      categoryLabel: 'Anime Videos',
      title: 'Darkside「AMV」Anime Mix',
      desc: 'Precision frame-by-frame beat sync with glow effects and audio visualizer overlays.',
      duration: '3:45',
      views: '5.2M Views',
      videoUrl: 'https://www.youtube.com/watch?v=zQGQLEE1nQs',
      thumb: 'assets/images/shortform_thumb.jpg',
      size: 'size-normal'
    },
    {
      id: 9,
      category: 'ads',
      categoryLabel: 'Advertisements',
      title: 'Best SaaS Product Launch Ad Video | LangEase',
      desc: 'High-converting SaaS product launch video ad with UI callouts and dynamic kinetic text.',
      duration: '1:15',
      views: '1.8M Views',
      videoUrl: 'https://www.youtube.com/watch?v=SgmuplXU2iY',
      thumb: 'assets/images/hero_bg.jpg',
      size: 'size-normal'
    }
  ];

  const masonryGrid = document.querySelector('.masonry-grid');

  function renderMasonry(filter = 'all') {
    if (!masonryGrid) return;
    masonryGrid.innerHTML = '';

    const filtered = filter === 'all' ? portfolioData : portfolioData.filter(item => item.category === filter);

    filtered.forEach(item => {
      const card = document.createElement('div');
      card.className = `portfolio-card ${item.size} show tilt-card`;
      card.setAttribute('data-category', item.category);
      card.setAttribute('data-video', item.videoUrl);
      card.setAttribute('data-title', item.title);
      card.setAttribute('data-desc', item.desc);

      card.innerHTML = `
        <div class="portfolio-thumb-box">
          <img src="${item.thumb}" alt="${item.title}" class="portfolio-thumb">
          <span class="portfolio-category-tag">${item.categoryLabel}</span>
          <span class="portfolio-duration-tag">${item.duration}</span>
          <div class="portfolio-play-overlay">
            <div class="card-play-btn">▶</div>
          </div>
        </div>
        <div class="portfolio-details">
          <div>
            <h3 class="portfolio-title">${item.title}</h3>
            <p class="portfolio-desc-short">${item.desc}</p>
          </div>
          <div class="portfolio-meta">
            <span class="portfolio-stat">👁 ${item.views}</span>
            <span>Watch Preview ➔</span>
          </div>
        </div>
      `;

      masonryGrid.appendChild(card);
    });
  }

  renderMasonry('all');

  // Segmented Filter Button Event Listeners
  const segBtns = document.querySelectorAll('.seg-btn');
  segBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      segBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filterValue = btn.getAttribute('data-filter');
      renderMasonry(filterValue);
    });
  });

  /* -------------------------------------------------------------------------- */
  /* 8. YouTube Video Lightbox Player Modal                                     */
  /* -------------------------------------------------------------------------- */
  const lightboxModal = document.getElementById('lightbox-modal');
  const lightboxVideoWrapper = document.querySelector('.lightbox-video-wrapper');
  const lightboxTitle = document.querySelector('.lightbox-title');
  const lightboxDesc = document.querySelector('.lightbox-desc');
  const lightboxCloseBtn = document.querySelector('.lightbox-close-btn');

  function getYouTubeId(url) {
    if (!url) return 'ZD7OYFFamKo';
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|shorts\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : 'ZD7OYFFamKo';
  }

  const openLightbox = (url, title, desc) => {
    if (!lightboxModal || !lightboxVideoWrapper) return;

    const videoId = getYouTubeId(url);
    const embedUrl = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&enablejsapi=1`;

    lightboxVideoWrapper.innerHTML = `
      <iframe 
        src="${embedUrl}" 
        title="${title || 'Editkaro.in Video Showcase'}" 
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
        allowfullscreen 
        style="width:100%; height:100%; border:none; display:block;">
      </iframe>
    `;

    if (lightboxTitle) lightboxTitle.textContent = title || "Video Preview";
    if (lightboxDesc) lightboxDesc.textContent = desc || "Editkaro.in Video Portfolio Project";

    lightboxModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    if (!lightboxModal) return;
    lightboxModal.classList.remove('active');
    document.body.style.overflow = 'auto';
    if (lightboxVideoWrapper) {
      lightboxVideoWrapper.innerHTML = '';
    }
  };

  // Global Event Delegation for Lightbox Video Triggers
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-video]');
    if (trigger) {
      e.preventDefault();
      const videoUrl = trigger.getAttribute('data-video');
      const title = trigger.getAttribute('data-title');
      const desc = trigger.getAttribute('data-desc');
      if (videoUrl) {
        openLightbox(videoUrl, title, desc);
      }
    }
  });

  lightboxCloseBtn?.addEventListener('click', closeLightbox);

  lightboxModal?.addEventListener('click', (e) => {
    if (e.target === lightboxModal) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightboxModal?.classList.contains('active')) {
      closeLightbox();
    }
  });

  /* -------------------------------------------------------------------------- */
  /* 9. Metric Ribbon Counter Animation                                        */
  /* -------------------------------------------------------------------------- */
  const ribbonCounters = document.querySelectorAll('.ribbon-num');

  const startRibbonCounters = () => {
    ribbonCounters.forEach(counter => {
      const target = parseFloat(counter.getAttribute('data-target'));
      const duration = 2000;
      const stepTime = 20;
      const steps = duration / stepTime;
      const increment = target / steps;
      let current = 0;

      const updateCounter = () => {
        current += increment;
        if (current >= target) {
          counter.textContent = target % 1 === 0 ? target : target.toFixed(1);
          counter.textContent += counter.getAttribute('data-suffix') || '';
        } else {
          counter.textContent = current % 1 === 0 ? Math.floor(current) : current.toFixed(1);
          counter.textContent += counter.getAttribute('data-suffix') || '';
          setTimeout(updateCounter, stepTime);
        }
      };

      updateCounter();
    });
  };

  let ribbonAnimated = false;
  const observerOptions = { threshold: 0.3 };

  const ribbonObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !ribbonAnimated) {
        startRibbonCounters();
        ribbonAnimated = true;
      }
    });
  }, observerOptions);

  const ribbonSection = document.querySelector('.metric-ribbon');
  if (ribbonSection) ribbonObserver.observe(ribbonSection);

  /* -------------------------------------------------------------------------- */
  /* 10. Contact Form Handler & Toast Notification                             */
  /* -------------------------------------------------------------------------- */
  const contactForm = document.getElementById('agency-contact-form');
  const formToast = document.getElementById('form-toast');

  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();

    const btn = contactForm.querySelector('button[type="submit"]');
    if (!btn) return;

    const originalText = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = `<span>SENDING MESSAGE...</span>`;

    setTimeout(() => {
      btn.disabled = false;
      btn.innerHTML = originalText;
      contactForm.reset();

      if (formToast) {
        formToast.style.display = 'block';
        formToast.textContent = '⚡ Thank you! Your project inquiry has been logged. Our studio desk will respond within 2 hours.';
        setTimeout(() => {
          formToast.style.display = 'none';
        }, 6000);
      }
    }, 1200);
  });

  /* -------------------------------------------------------------------------- */
  /* 11. Back to Top Floating Button Logic                                     */
  /* -------------------------------------------------------------------------- */
  const backToTopBtn = document.querySelector('.back-to-top');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      backToTopBtn?.classList.add('show');
    } else {
      backToTopBtn?.classList.remove('show');
    }
  });

  backToTopBtn?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

});
