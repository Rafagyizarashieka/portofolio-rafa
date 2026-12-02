/**
 * ==========================================================================
 * SCRIPT.JS - Interactive Functions (Theme Toggle, Navigation, Filter & Modal)
 * Rafa Gyiza Rashieka Portfolio
 * ==========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  // Translation helper (falls back to the Indonesian text baked into the markup)
  const t = (key, fallback) => (window.PortfolioI18n ? window.PortfolioI18n.t(key, fallback) : fallback);

  // Shared pointer / motion capabilities. Declared first because several
  // modules below (form micro-interactions, tilt, cursor glow) depend on them.
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  // ---------------------------------------------------------------------------
  // 1. Dark / Light Mode Toggle Logic
  // ---------------------------------------------------------------------------
  const themeToggleBtns = document.querySelectorAll('.theme-toggle-btn');
  const lightIcons = document.querySelectorAll('.theme-icon-light');
  const darkIcons = document.querySelectorAll('.theme-icon-dark');

  /**
   * Sync icon displays based on whether dark mode is currently active
   */
  function syncThemeIcons(isDark) {
    lightIcons.forEach(icon => {
      if (isDark) {
        icon.classList.remove('hidden'); // Show sun icon in dark mode
      } else {
        icon.classList.add('hidden');
      }
    });

    darkIcons.forEach(icon => {
      if (isDark) {
        icon.classList.add('hidden');
      } else {
        icon.classList.remove('hidden'); // Show moon icon in light mode
      }
    });
  }

  /**
   * Set theme and persist preference to localStorage
   */
  function setTheme(theme) {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
      syncThemeIcons(true);
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
      syncThemeIcons(false);
    }
  }

  // Initial check on load
  const isCurrentlyDark = document.documentElement.classList.contains('dark');
  syncThemeIcons(isCurrentlyDark);

  // Attach click listeners to all theme toggle buttons (desktop & mobile)
  themeToggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const isDark = document.documentElement.classList.contains('dark');
      setTheme(isDark ? 'light' : 'dark');
    });
  });

  // Listen to OS theme changes if user has not explicitly set a preference
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (!localStorage.getItem('theme')) {
      setTheme(e.matches ? 'dark' : 'light');
    }
  });

  // ---------------------------------------------------------------------------
  // 1b. Ambient motion toggle (WCAG 2.2.2 pause control)
  // ---------------------------------------------------------------------------
  const motionToggleBtn = document.getElementById('motion-toggle');
  const motionIconOn = document.querySelector('.motion-icon-on');
  const motionIconOff = document.querySelector('.motion-icon-off');

  function syncMotionUi() {
    const enabled = document.documentElement.dataset.motion !== 'off';
    if (motionIconOn) motionIconOn.classList.toggle('hidden', !enabled);
    if (motionIconOff) motionIconOff.classList.toggle('hidden', enabled);
    if (motionToggleBtn) {
      motionToggleBtn.setAttribute('aria-pressed', enabled ? 'true' : 'false');
      motionToggleBtn.setAttribute('aria-label', t(
        enabled ? 'a11y.motionOn' : 'a11y.motionOff',
        enabled ? 'Animasi latar aktif. Klik untuk menjeda.' : 'Animasi latar dijeda. Klik untuk mengaktifkan.'
      ));
    }
  }

  function setMotion(enabled) {
    document.documentElement.dataset.motion = enabled ? 'on' : 'off';
    try {
      localStorage.setItem('motion', enabled ? 'on' : 'off');
    } catch (err) { /* storage blocked */ }
    syncMotionUi();
  }

  syncMotionUi();

  if (motionToggleBtn) {
    motionToggleBtn.addEventListener('click', () => {
      setMotion(document.documentElement.dataset.motion === 'off');
    });
  }

  // Re-label the button when the language changes
  window.__refreshMotionUi = syncMotionUi;

  // Follow OS motion changes only while the visitor has not chosen explicitly
  window.matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', (e) => {
    let chosen = null;
    try { chosen = localStorage.getItem('motion'); } catch (err) { /* storage blocked */ }
    if (chosen) return;
    document.documentElement.dataset.motion = e.matches ? 'off' : 'on';
    syncMotionUi();
  });

  // ---------------------------------------------------------------------------
  // 1c. Ambient motion: only animate the sections that are on screen
  // ---------------------------------------------------------------------------
  const fxSections = Array.from(document.querySelectorAll('.fx-section'));

  function setFxActive(section, active) {
    section.classList.toggle('fx-active', active);
  }

  if (fxSections.length && 'IntersectionObserver' in window) {
    const fxObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => setFxActive(entry.target, entry.isIntersecting));
    }, { threshold: 0.08 });

    fxSections.forEach((section) => fxObserver.observe(section));

    // Stop everything while the tab is in the background
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) return;
      fxSections.forEach((section) => setFxActive(section, false));
    });
  } else {
    // No IntersectionObserver: leave the sections active rather than frozen
    fxSections.forEach((section) => setFxActive(section, true));
  }

  // The timeline packet travels the full rail; measure it on resize.
  const timelinePacket = document.querySelector('[data-timeline-packet]');
  const timelineRailParent = timelinePacket ? timelinePacket.parentElement : null;

  function measureTimelinePacket() {
    if (!timelinePacket || !timelineRailParent) return;
    const height = timelineRailParent.getBoundingClientRect().height;
    timelinePacket.style.setProperty('--packet-travel', `${Math.max(0, height - 7)}px`);
  }

  measureTimelinePacket();
  window.addEventListener('resize', measureTimelinePacket, { passive: true });
  window.setTimeout(measureTimelinePacket, 1200);

  // The trace pulse needs the real path length so the dash always matches it.
  const tracePaths = Array.from(document.querySelectorAll('.trace-line .trace-pulse'));

  function measureTrace() {
    tracePaths.forEach((path) => {
      if (typeof path.getTotalLength !== 'function') return;
      const len = path.getTotalLength();
      if (!len) return;
      path.style.setProperty('--trace-len', `${len.toFixed(1)}`);
      path.style.setProperty('--trace-dash', `${(len * 0.16).toFixed(1)}`);
      path.style.setProperty('--trace-gap', `${(len * 0.84).toFixed(1)}`);
    });
  }

  measureTrace();
  window.addEventListener('resize', measureTrace, { passive: true });

  // ---------------------------------------------------------------------------
  // 2. Mobile Navigation Menu Toggle
  // ---------------------------------------------------------------------------
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const hamburgerIcon = document.getElementById('hamburger-icon');
  const closeIcon = document.getElementById('close-icon');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  if (mobileMenuBtn && mobileMenu) {
    const closeMobileMenu = () => {
      mobileMenu.classList.add('hidden');
      hamburgerIcon.classList.remove('hidden');
      closeIcon.classList.add('hidden');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    };

    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = !mobileMenu.classList.contains('hidden');
      if (isOpen) {
        closeMobileMenu();
      } else {
        mobileMenu.classList.remove('hidden');
        hamburgerIcon.classList.add('hidden');
        closeIcon.classList.remove('hidden');
        mobileMenuBtn.setAttribute('aria-expanded', 'true');
      }
    });

    // Close menu when clicking any navigation link
    mobileNavLinks.forEach(link => {
      link.addEventListener('click', closeMobileMenu);
    });

    // The hamburger disappears at the desktop breakpoint, so never leave the
    // drawer open (and the page scrolled underneath it) after a resize.
    window.addEventListener('resize', () => {
      if (window.innerWidth >= 1120 && !mobileMenu.classList.contains('hidden')) {
        closeMobileMenu();
      }
    }, { passive: true });
  }

  // ---------------------------------------------------------------------------
  // 3. Experience Section Filter Logic
  // ---------------------------------------------------------------------------
  const expTabBtns = document.querySelectorAll('.exp-tab-btn');
  const timelineItems = document.querySelectorAll('.timeline-item');

  if (expTabBtns.length > 0 && timelineItems.length > 0) {
    expTabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter');

        // Update active styling for tab buttons
        expTabBtns.forEach(b => {
          b.classList.remove('active', 'bg-copper-500', 'text-petrol-night', 'border-copper-500', 'shadow-sm');
          b.classList.add('bg-surface', 'dark:bg-neutral-900/80', 'text-ink-soft', 'dark:text-neutral-400', 'border-line', 'dark:border-neutral-800');
        });

        btn.classList.add('active', 'bg-copper-500', 'text-petrol-night', 'border-copper-500', 'shadow-sm');
        btn.classList.remove('bg-surface', 'dark:bg-neutral-900/80', 'text-ink-soft', 'dark:text-neutral-400', 'border-line', 'dark:border-neutral-800');

        // Filter timeline items
        timelineItems.forEach(item => {
          const category = item.getAttribute('data-category');
          if (filter === 'all' || category === filter) {
            item.classList.remove('hidden');
            item.classList.remove('animate-fade-in');
            // Trigger reflow for smooth re-animation
            void item.offsetWidth;
            item.classList.add('animate-fade-in');
          } else {
            item.classList.add('hidden');
            item.classList.remove('animate-fade-in');
          }
        });
      });
    });
  }

  // ---------------------------------------------------------------------------
  // 4. Certificates: Dynamic Data Array, Card Rendering, Filter & Modal
  // ---------------------------------------------------------------------------

  // ===== COMPLETE CERTIFICATE DATA (53 entries from assets/Sertifikat/) =====
  const certData = [
    // ── Penghargaan / Awards ──
    { title: "Penghargaan Prestasi & Kompetisi", titleEn: "Achievement & Competition Award", issuer: "Universitas Pendidikan Indonesia", date: "2024", file: "assets/optimized/Sertifikat/award.webp", type: "image", category: "Awards" },
    { title: "Foto Dokumentasi Penghargaan Award", titleEn: "Award Documentation Photo", issuer: "Universitas Pendidikan Indonesia", date: "2024", file: "assets/optimized/Sertifikat/foto-award.webp", type: "image", category: "Awards" },
    { title: "Kompetisi Pemrograman (Kompetegram)", titleEn: "Programming Competition (Kompetegram)", issuer: "Kompetegram Indonesia", date: "2024", file: "assets/optimized/Sertifikat/kompetegram.webp", type: "image", category: "Awards" },

    // ── Organisasi & Kepemimpinan ──
    { title: "Ketua Pelaksana Legislative Fair 2024", titleEn: "Chairperson, Legislative Fair 2024", issuer: "DPM UPI Kampus di Cibiru", date: "November 2024", file: "assets/optimized/Sertifikat/ketuplak.webp", type: "image", category: "Pelatihan" },
    { title: "Kepala Badan Legislatif (Baleg) HIMARPL", titleEn: "Head of Legislative Body (Baleg), HIMARPL", issuer: "HIMARPL UPI", date: "Periode 2024–2025", file: "assets/optimized/Sertifikat/baleg.webp", type: "image", category: "Pelatihan" },
    { title: "Staf Komisi Dewan Perwakilan Mahasiswa", titleEn: "Staff, Student Representative Council Commission", issuer: "DPM UPI Kampus di Cibiru", date: "2024", file: "assets/optimized/Sertifikat/staff-komisi-dpm.webp", type: "image", category: "Pelatihan" },
    { title: "Staf Komisi DPM (Dokumentasi)", titleEn: "Staff, DPM Commission (Documentation)", issuer: "DPM UPI Kampus di Cibiru", date: "2024", file: "assets/optimized/Sertifikat/staf-komisi.webp", type: "image", category: "Pelatihan" },
    { title: "Panitia Musyawarah Mahasiswa (MUMAS)", titleEn: "Committee, Student General Assembly (MUMAS)", issuer: "KM UPI Kampus di Cibiru", date: "2024", file: "assets/optimized/Sertifikat/mumas.webp", type: "image", category: "Pelatihan" },
    { title: "Sertifikat Pengurus Organisasi", titleEn: "Organisation Board Certificate", issuer: "UPI Kampus di Cibiru", date: "2024", file: "assets/Sertifikat/Sertifikat Pengurus - Rafa Gyiza Rashieka.pdf", type: "pdf", category: "Pelatihan" },
    { title: "Sertifikat Panitia Kegiatan", titleEn: "Event Committee Certificate", issuer: "UPI Kampus di Cibiru", date: "2024", file: "assets/Sertifikat/Sertifikat - Panitia #Rafa Gyza.pdf", type: "pdf", category: "Pelatihan" },
    { title: "Sertifikat Pemateri Kegiatan", titleEn: "Event Speaker Certificate", issuer: "UPI Kampus di Cibiru", date: "2024", file: "assets/Sertifikat/Sertifikat - Pemateri #Rafa Gyiza.pdf", type: "pdf", category: "Pelatihan" },
    { title: "Sertifikat Panitia (King)", titleEn: "Committee Certificate (King)", issuer: "UPI Kampus di Cibiru", date: "2024", file: "assets/Sertifikat/Sertifikat Panitia - #King Rafa.pdf", type: "pdf", category: "Pelatihan" },
    { title: "Steering Committee", issuer: "UPI Kampus di Cibiru", date: "2024", file: "assets/Sertifikat/Steering Committee_Rafa Gyiza Rashieka.pdf", type: "pdf", category: "Pelatihan" },
    { title: "Pelatihan & Publikasi Media Informasi", titleEn: "Information Media Training & Publication", issuer: "Redaksi Media Kabar Biru", date: "2024", file: "assets/optimized/Sertifikat/kabar-biru.webp", type: "image", category: "Pelatihan" },
    { title: "Cybersecurity Fundamentals Webinar", issuer: "Cybersecurity Tech Forum", date: "2024", file: "assets/optimized/Sertifikat/webinar-cybersecurity.webp", type: "image", category: "Pelatihan" },

    // ── Coursera (Google & AI Programs) ──
    { title: "Google Cybersecurity Professional Certificate", issuer: "Coursera — Google", date: "2025", file: "assets/Sertifikat/Coursera Google Cybersecurity.pdf", type: "pdf", category: "Coursera" },
    { title: "Foundations of Cybersecurity", issuer: "Coursera — Google", date: "2025", file: "assets/Sertifikat/Coursera Foundations of Cybersecurity.pdf", type: "pdf", category: "Coursera" },
    { title: "Play It Safe: Manage Security Risks", issuer: "Coursera — Google", date: "2025", file: "assets/Sertifikat/Coursera Play It Safe Manage Security Risks.pdf", type: "pdf", category: "Coursera" },
    { title: "Connect and Protect: Networks and Network Security", issuer: "Coursera — Google", date: "2025", file: "assets/Sertifikat/Coursera Connect and Protect Networks and Network.pdf", type: "pdf", category: "Coursera" },
    { title: "Tools of the Trade: Linux and SQL", issuer: "Coursera — Google", date: "2025", file: "assets/Sertifikat/Coursera Tools of the Trade Linux and SQL.pdf", type: "pdf", category: "Coursera" },
    { title: "Assets, Threats, and Vulnerabilities", issuer: "Coursera — Google", date: "2025", file: "assets/Sertifikat/Coursera Assets, Threats, and Vulnerabilities.pdf", type: "pdf", category: "Coursera" },
    { title: "Sound the Alarm: Detection and Response", issuer: "Coursera — Google", date: "2025", file: "assets/Sertifikat/Coursera Sound the Alarm Detection and Response.pdf", type: "pdf", category: "Coursera" },
    { title: "Automate Cybersecurity Tasks with Python", issuer: "Coursera — Google", date: "2025", file: "assets/Sertifikat/Coursera Automate Cybersecurity Tasks with Python.pdf", type: "pdf", category: "Coursera" },
    { title: "Prepare for Cybersecurity Jobs", issuer: "Coursera — Google", date: "2025", file: "assets/Sertifikat/Coursera  Prepare for Cybersecurity Jobs.pdf", type: "pdf", category: "Coursera" },
    { title: "Google AI Essentials", issuer: "Coursera — Google", date: "2025", file: "assets/Sertifikat/Coursera Google AI Essentials.pdf", type: "pdf", category: "Coursera" },
    { title: "Introduction to Artificial Intelligence", issuer: "Coursera", date: "2025", file: "assets/Sertifikat/Coursera Introduction AI.pdf", type: "pdf", category: "Coursera" },
    { title: "Discover the Art of Prompting", issuer: "Coursera", date: "2025", file: "assets/Sertifikat/Coursera Discover the Art of Prompting.pdf", type: "pdf", category: "Coursera" },
    { title: "Stay Ahead of the AI Curve", issuer: "Coursera", date: "2025", file: "assets/Sertifikat/Coursera Stay Ahead of the AI Curve.pdf", type: "pdf", category: "Coursera" },
    { title: "Maximize Productivity With AI Tools", issuer: "Coursera", date: "2025", file: "assets/Sertifikat/Coursera Maximize Productivity With AI Tools.pdf", type: "pdf", category: "Coursera" },
    { title: "Use AI Responsibly", issuer: "Coursera", date: "2025", file: "assets/Sertifikat/Coursera Use AI Responsibly.pdf", type: "pdf", category: "Coursera" },
    { title: "Accelerate Your Job Search with AI", issuer: "Coursera", date: "2025", file: "assets/Sertifikat/Coursera Accelerate Your Job Search with AI.pdf", type: "pdf", category: "Coursera" },

    // ── IBM SkillsBuild ──
    { title: "Classifying Data for Efficient AI — SkillsBuild", issuer: "IBM SkillsBuild", date: "2025", file: "assets/Sertifikat/Completion Certificate Classifaying Data _ SkillsBuild.pdf", type: "pdf", category: "IBM" },
    { title: "Introduction to Coding — SkillsBuild", issuer: "IBM SkillsBuild", date: "2025", file: "assets/Sertifikat/Completion Certificate Code _ SkillsBuild.pdf", type: "pdf", category: "IBM" },
    { title: "Data Classification — SkillsBuild", issuer: "IBM SkillsBuild", date: "2025", file: "assets/Sertifikat/Completion Certificate data classification _ SkillsBuild.pdf", type: "pdf", category: "IBM" },
    { title: "SkillsBuild Code Completion", issuer: "IBM SkillsBuild", date: "2025", file: "assets/Sertifikat/Completion Certificate _ SkillsBuild Code.pdf", type: "pdf", category: "IBM" },
    { title: "IBM Granite Models — SkillsBuild", issuer: "IBM SkillsBuild", date: "2025", file: "assets/Sertifikat/Completion Certificate _ SkillsBuild IBM Granit.pdf", type: "pdf", category: "IBM" },
    { title: "IBM Software Essentials — SkillsBuild", issuer: "IBM SkillsBuild", date: "2025", file: "assets/Sertifikat/Completion Certificate _ SkillsBuild IBM Software.pdf", type: "pdf", category: "IBM" },
    { title: "IBM Enterprise Design Thinking", issuer: "IBM", date: "Juli 2025", file: "assets/Sertifikat/IBMDesign20250725-32-90gsef.pdf", type: "pdf", category: "IBM" },

    // ── Pelatihan & Bootcamp ──
    { title: "Pelatihan Bahasa", titleEn: "Language Training", issuer: "Balai Bahasa", date: "2025", file: "assets/Sertifikat/Pelatihan/Sertif pelatihan balai bahasa.pdf", type: "pdf", category: "Pelatihan" },
    { title: "Associate Data Scientist + Python (Nasional)", issuer: "Digital Talent Scholarship", date: "2025", file: "assets/Sertifikat/Pelatihan/Sertifikat_Pelatihan_Associate Data Scientist + Python - Nasional.pdf", type: "pdf", category: "Pelatihan" },
    { title: "AI Engineer for Milenial", issuer: "Digital Talent Scholarship", date: "2025", file: "assets/Sertifikat/Pelatihan/Sertifikat_RAFA GYIZA RASHIEKA_AI Engineer For Milenial (1).pdf", type: "pdf", category: "Pelatihan" },
    { title: "Intermediate Associate Network Administrator (Nasional)", issuer: "Digital Talent Scholarship", date: "2025", file: "assets/Sertifikat/Pelatihan/Sertifikat_RAFA GYIZA RASHIEKA_Intermediate Associate Network Administrator - Nasional.pdf", type: "pdf", category: "Pelatihan" },
    { title: "Pengenalan Data Science & Pemanfaatannya", titleEn: "Introduction to Data Science & Its Applications", issuer: "Digital Talent Scholarship", date: "2025", file: "assets/Sertifikat/Pelatihan/Sertifikat_RAFA GYIZA RASHIEKA_Pengenalan Data Science dan Pemanfaatannya di Berbagai Sektor (1).pdf", type: "pdf", category: "Pelatihan" },

    // ── Lainnya (Skill Certifications, TOEFL, etc.) ──
    { title: "IDCamp x Dicoding: UiPath Agentic Automation", issuer: "Dicoding & IDCamp", date: "2025", file: "assets/Sertifikat/idcamp-x-dicoding-live-10-uipath-agentic-automation-introduction-and-use-case-certificate.pdf", type: "pdf", category: "Pelatihan" },
    { title: "Prompt Engineering with GitHub Copilot", issuer: "GitHub / Microsoft", date: "2025", file: "assets/Sertifikat/Prompt engiginering GitHub Copilot.pdf", type: "pdf", category: "Pelatihan" },
    { title: "CCSE — Certified Computer Security Expert", issuer: "SECC Indonesia", date: "Juli 2025", file: "assets/Sertifikat/SECC_rafarashieka@gmail.com_CCSE140725-01-1-00281.pdf", type: "pdf", category: "Pelatihan" },
    { title: "Data Analyst Certification", issuer: "Skill Academy / Kominfo", date: "2025", file: "assets/Sertifikat/Sertif Data analyst.pdf", type: "pdf", category: "Pelatihan" },
    { title: "Prompt Engineering Certification", issuer: "Skill Academy / Kominfo", date: "2025", file: "assets/Sertifikat/Sertif Promt Engginering.pdf", type: "pdf", category: "Pelatihan" },
    { title: "SkillUp Professional Development", issuer: "Simplilearn SkillUp", date: "2025", file: "assets/Sertifikat/Sertif SkillUp.pdf", type: "pdf", category: "Pelatihan" },
    { title: "Software Testing Certification", issuer: "Skill Academy / Kominfo", date: "2025", file: "assets/Sertifikat/sertif software testing.pdf", type: "pdf", category: "Pelatihan" },
    { title: "SkillUp Full-Stack Developer", issuer: "Simplilearn SkillUp", date: "2025", file: "assets/Sertifikat/Sertifikat skill up full stack.pdf", type: "pdf", category: "Pelatihan" },
    { title: "TOEFL Prediction Test Certificate", issuer: "Lembaga Bahasa", date: "2024", file: "assets/Sertifikat/sertifikat toefl (2).pdf", type: "pdf", category: "TOEFL" },
    { title: "Machine Learning Foundations", issuer: "Dicoding Indonesia", date: "2025", file: "assets/Sertifikat/sertifikat_course_184_Machine Learning.pdf", type: "pdf", category: "Pelatihan" },
  ];

  // ===== SVG Icon Templates =====
  const svgCheck = `<svg class="w-3 h-3 text-copper-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"></path></svg>`;
  const svgBuilding = `<svg class="w-3.5 h-3.5 text-copper-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>`;
  const svgExternal = `<svg class="w-3 h-3 text-copper-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>`;
  const svgPdf = `<svg class="w-12 h-12 text-red-400/70 dark:text-red-400/50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 13h6m-6 3h4"></path></svg>`;

  // ===== Render Certificate Cards with Show More & Filter Tabs =====
  const certGrid = document.getElementById('cert-grid');
  const certCountEl = document.getElementById('cert-count');
  const certShowMoreContainer = document.getElementById('cert-show-more-container');
  const certShowMoreBtn = document.getElementById('cert-show-more-btn');
  const certShowMoreText = document.getElementById('cert-show-more-text');
  const certShowMoreIcon = document.getElementById('cert-show-more-icon');

  const INITIAL_CERT_LIMIT = 8;
  let isCertExpanded = false;
  let currentCertFilter = 'All';

  function filterMatches(cert, filter) {
    if (filter === 'All' || filter === 'Semua') return true;
    if (filter === 'Awards') return cert.category === 'Awards' || cert.category === 'Penghargaan';
    if (filter === 'IBM') return cert.category === 'IBM' || cert.category.includes('IBM');
    if (filter === 'Coursera') return cert.category === 'Coursera';
    if (filter === 'Pelatihan') return cert.category === 'Pelatihan' || cert.category.includes('Pelatihan') || cert.category.includes('Bootcamp') || cert.category.includes('Organisasi') || cert.category === 'Lainnya';
    if (filter === 'TOEFL') return cert.category === 'TOEFL' || cert.title.toLowerCase().includes('toefl') || cert.file.toLowerCase().includes('toefl');
    return cert.category === filter;
  }

  // Certificate titles/dates are mostly English already; the Indonesian ones carry an
  // extra field so the card can follow the active language.
  const isEnglish = () => (window.PortfolioI18n ? window.PortfolioI18n.current === 'en' : false);
  const certTitleOf = (cert) => (isEnglish() && cert.titleEn ? cert.titleEn : cert.title);
  const certDateOf = (cert) => (isEnglish() && cert.dateEn ? cert.dateEn : cert.date);

  function renderCertCards(filterCategory) {
    if (!certGrid) return;
    certGrid.innerHTML = '';

    const filtered = certData.filter(c => filterMatches(c, filterCategory));

    // Update count badge
    if (certCountEl) certCountEl.textContent = filtered.length;

    // Determine how many cards to show
    const visibleCerts = isCertExpanded ? filtered : filtered.slice(0, INITIAL_CERT_LIMIT);

    visibleCerts.forEach((cert, idx) => {
      const isImage = cert.type === 'image';

      // Build the preview area
      const previewContent = isImage
        ? `<img src="${cert.file}" alt="${certTitleOf(cert)}" class="cert-image w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" decoding="async">`
        : `<div class="w-full h-full flex flex-col items-center justify-center gap-2 p-4 group-hover:scale-105 transition-transform duration-500">
             ${svgPdf}
             <span class="text-[10px] font-semibold text-neutral-400 dark:text-neutral-500 uppercase tracking-wider">PDF</span>
           </div>`;

      // Build the action button: images open modal, PDFs open in new tab
      const actionBtn = isImage
        ? `<button type="button" class="cert-modal-trigger inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-neutral-100 hover:bg-neutral-200 dark:bg-neutral-800 dark:hover:bg-neutral-700 text-neutral-800 dark:text-neutral-200 border border-neutral-200/80 dark:border-neutral-700/60 transition-all duration-200" data-img="${cert.file}" data-title="${certTitleOf(cert)}" data-issuer="${cert.issuer}" data-date="${certDateOf(cert)}"><span>${t('cert.credential', 'Kredensial')}</span>${svgExternal}</button>`
        : `<a href="${cert.file}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-neutral-100 hover:bg-neutral-200 dark:bg-neutral-800 dark:hover:bg-neutral-700 text-neutral-800 dark:text-neutral-200 border border-neutral-200/80 dark:border-neutral-700/60 transition-all duration-200"><span>${t('cert.viewPdf', 'Lihat PDF')}</span>${svgExternal}</a>`;

      const card = document.createElement('div');
      card.className = 'cert-card fx group flex flex-col justify-between overflow-hidden rounded-2xl bg-white/70 dark:bg-neutral-900/60 border border-neutral-200/80 dark:border-neutral-800 hover:border-copper-500/50 dark:hover:border-copper-500/50 shadow-sm transition-all duration-300';
      card.style.animationDelay = `${(idx % 8) * 35}ms`;
      card.style.setProperty('--glint-i', String(idx % 8));
      card.classList.add('animate-fade-in');

      card.innerHTML = `
        <div class="relative aspect-video overflow-hidden bg-neutral-100 dark:bg-neutral-950/80 border-b border-neutral-200/70 dark:border-neutral-800/70">
          ${previewContent}
          <div class="absolute top-2.5 right-2.5">
            <span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-neutral-900/85 backdrop-blur-md text-copper-400 border border-copper-500/40 shadow-sm">
              ${svgCheck}
              <span>${t('cert.verified', 'Terverifikasi')}</span>
            </span>
          </div>
        </div>
        <div class="p-4 flex-1 flex flex-col justify-between space-y-2.5">
          <div class="space-y-1.5">
            <h3 class="text-sm font-bold text-neutral-900 dark:text-white group-hover:text-copper-700 dark:group-hover:text-copper-400 transition-colors line-clamp-2">${certTitleOf(cert)}</h3>
            <p class="text-xs text-neutral-500 dark:text-neutral-400 flex items-center gap-1.5">
              ${svgBuilding}
              <span class="truncate">${cert.issuer}</span>
            </p>
          </div>
          <div class="pt-2.5 border-t border-neutral-200/60 dark:border-neutral-800/60 flex items-center justify-between gap-2">
            <span class="text-[11px] text-neutral-500 dark:text-neutral-400 font-medium">${certDateOf(cert)}</span>
            ${actionBtn}
          </div>
        </div>
      `;

      certGrid.appendChild(card);
    });

    markLoadedImages(certGrid);

    // Update Show More Button State
    if (certShowMoreContainer) {
      if (filtered.length <= INITIAL_CERT_LIMIT) {
        certShowMoreContainer.classList.add('hidden');
      } else {
        certShowMoreContainer.classList.remove('hidden');
        if (isCertExpanded) {
          if (certShowMoreText) certShowMoreText.textContent = t('cert.less', 'Tampilkan Lebih Sedikit');
          if (certShowMoreIcon) certShowMoreIcon.classList.add('rotate-180');
        } else {
          if (certShowMoreText) certShowMoreText.textContent = t('cert.all', 'Lihat Semua Sertifikat') + ` (${filtered.length})`;
          if (certShowMoreIcon) certShowMoreIcon.classList.remove('rotate-180');
        }
      }
    }

    // Re-attach modal triggers for newly rendered image cards
    attachCertModalTriggers();
  }

  // ===== Show More Toggle Button Click Event =====
  if (certShowMoreBtn) {
    certShowMoreBtn.addEventListener('click', () => {
      isCertExpanded = !isCertExpanded;
      if (!isCertExpanded) {
        const certSection = document.getElementById('certificates');
        if (certSection) {
          certSection.scrollIntoView({ behavior: 'smooth' });
        }
      }
      renderCertCards(currentCertFilter);
    });
  }

  // ===== Certificate Filter Tab Logic =====
  const certTabBtns = document.querySelectorAll('.cert-tab-btn');

  if (certTabBtns.length > 0) {
    certTabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-cert-filter');
        currentCertFilter = filter;
        isCertExpanded = false; // Reset collapse on tab change

        // Update active tab styling
        certTabBtns.forEach(b => {
          b.classList.remove('active', 'bg-copper-500', 'text-petrol-night', 'border-copper-500', 'shadow-sm');
          b.classList.add('bg-white/70', 'dark:bg-neutral-900/60', 'text-neutral-700', 'dark:text-neutral-300', 'border-neutral-200/80', 'dark:border-neutral-700');
        });
        btn.classList.add('active', 'bg-copper-500', 'text-petrol-night', 'border-copper-500', 'shadow-sm');
        btn.classList.remove('bg-white/70', 'dark:bg-neutral-900/60', 'text-neutral-700', 'dark:text-neutral-300', 'border-neutral-200/80', 'dark:border-neutral-700');

        renderCertCards(filter);
      });
    });
  }

  // ===== Certificate Lightbox Modal Logic =====
  const certModal = document.getElementById('cert-modal');
  const certModalClose = document.getElementById('cert-modal-close');
  const certModalImg = document.getElementById('cert-modal-img');
  const certModalTitle = document.getElementById('cert-modal-title');
  const certModalIssuer = document.getElementById('cert-modal-issuer');
  const certModalDate = document.getElementById('cert-modal-date');

  function openCertModal(trigger) {
    const img = trigger.getAttribute('data-img') || '';
    const title = trigger.getAttribute('data-title') || '';
    const issuer = trigger.getAttribute('data-issuer') || '';
    const date = trigger.getAttribute('data-date') || '';

    if (certModalImg) certModalImg.src = img;
    if (certModalTitle) certModalTitle.textContent = title;
    if (certModalIssuer) certModalIssuer.textContent = issuer;
    if (certModalDate) certModalDate.textContent = date;

    if (certModal) {
      certModal.classList.remove('hidden');
      document.body.classList.add('overflow-hidden');
    }
  }

  function closeCertModal() {
    if (certModal) {
      certModal.classList.add('hidden');
      // Clearing with "" makes the browser request the page URL, so drop the attribute
      if (certModalImg) certModalImg.removeAttribute('src');
      document.body.classList.remove('overflow-hidden');
    }
  }

  function attachCertModalTriggers() {
    const triggers = document.querySelectorAll('.cert-modal-trigger');
    triggers.forEach(trigger => {
      trigger.addEventListener('click', (e) => {
        e.preventDefault();
        openCertModal(trigger);
      });
    });
  }

  if (certModalClose) {
    certModalClose.addEventListener('click', closeCertModal);
  }

  if (certModal) {
    certModal.addEventListener('click', (e) => {
      if (e.target === certModal) {
        closeCertModal();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !certModal.classList.contains('hidden')) {
        closeCertModal();
      }
    });
  }

  // ===== Initial Render: Show 8 certificates by default =====
  renderCertCards('All');

  // Let the language switcher re-render labels without reloading the page
  window.__rerenderCerts = () => renderCertCards(currentCertFilter);

  // ---------------------------------------------------------------------------
  // 5. Documentation gallery: data, rendering, category filter, lightbox
  // ---------------------------------------------------------------------------
  const DOC_INITIAL_LIMIT = 12;
  const DOC_ACTIVITY_DIR = 'assets/optimized/dokumentasi-kegiatan/';
  const DOC_PROJECT_DIR = 'assets/optimized/Project/';

  // Project screenshots that used to sit on the cards now live here, with honest
  // captions (the PLN content shot is labelled as PLN, not as another client).
  const docProjects = [
    {
      category: 'proyek',
      thumb: `${DOC_PROJECT_DIR}proyek-live-chat-scraper.webp`,
      full: `${DOC_PROJECT_DIR}proyek-live-chat-scraper.webp`,
      title: 'Live Chat Scraper — Panel Ekstensi',
      titleEn: 'Live Chat Scraper — Extension Panel',
    },
    {
      category: 'proyek',
      thumb: `${DOC_PROJECT_DIR}proyek-dashboard-deteksi.webp`,
      full: `${DOC_PROJECT_DIR}proyek-dashboard-deteksi.webp`,
      title: 'Dashboard Monitoring Live Chat',
      titleEn: 'Live Chat Monitoring Dashboard',
    },
    {
      category: 'proyek',
      thumb: `${DOC_PROJECT_DIR}proyek-deteksi-komentar.webp`,
      full: `${DOC_PROJECT_DIR}proyek-deteksi-komentar.webp`,
      title: 'Deteksi Komentar Abusive — Antarmuka Ekstensi',
      titleEn: 'Abusive Comment Detection — Extension UI',
    },
    {
      category: 'proyek',
      thumb: `${DOC_PROJECT_DIR}proyek-pln-up2d-konten.webp`,
      full: `${DOC_PROJECT_DIR}proyek-pln-up2d-konten.webp`,
      title: 'PLN UP2D Jabar — Konten Profil',
      titleEn: 'PLN UP2D Jabar — Profile Content',
    },
    {
      category: 'proyek',
      thumb: `${DOC_PROJECT_DIR}proyek-eduhealth-1.webp`,
      full: `${DOC_PROJECT_DIR}proyek-eduhealth-1.webp`,
      title: 'Riset Edu Health — Tampilan Platform',
      titleEn: 'Edu Health Research — Platform View',
    },
    {
      category: 'proyek',
      thumb: `${DOC_PROJECT_DIR}proyek-eduhealth-2.webp`,
      full: `${DOC_PROJECT_DIR}proyek-eduhealth-2.webp`,
      title: 'Riset Edu Health — Tampilan Materi',
      titleEn: 'Edu Health Research — Content View',
    },
  ];

  // The 26 activity photos keep their original order; names are generated so the
  // optimised files stay predictable.
  const docActivities = Array.from({ length: 26 }, (_, index) => {
    const n = String(index + 1).padStart(2, '0');
    return {
      category: 'kegiatan',
      thumb: `${DOC_ACTIVITY_DIR}kegiatan-${n}-800.webp`,
      full: `${DOC_ACTIVITY_DIR}kegiatan-${n}-1600.webp`,
      title: `Dokumentasi Kegiatan ${index + 1}`,
      titleEn: `Activity Documentation ${index + 1}`,
    };
  });

  const docData = [...docProjects, ...docActivities];

  const docGallery = document.getElementById('doc-gallery');
  const docTabBtns = document.querySelectorAll('.doc-tab-btn');
  const docShowMoreBtn = document.getElementById('doc-show-more-btn');
  const docShowMoreContainer = document.getElementById('doc-show-more-container');
  const docShowMoreText = document.getElementById('doc-show-more-text');
  const docShowMoreIcon = document.getElementById('doc-show-more-icon');
  const docSection = document.getElementById('documentation');

  let currentDocFilter = 'all';
  let isDocExpanded = false;
  let currentDocVisible = [];

  const docTitleOf = (item) => (isEnglish() && item.titleEn ? item.titleEn : item.title);

  const TAB_ACTIVE = ['bg-copper-500', 'text-petrol-night', 'border-copper-500', 'shadow-sm'];
  const TAB_IDLE = ['bg-white/70', 'dark:bg-neutral-900/60', 'text-neutral-700', 'dark:text-neutral-300', 'border-neutral-200/80', 'dark:border-neutral-700'];

  function setActiveTab(buttons, activeBtn) {
    buttons.forEach((btn) => {
      const isActive = btn === activeBtn;
      btn.classList.remove(...TAB_ACTIVE, ...TAB_IDLE);
      btn.classList.add(...(isActive ? TAB_ACTIVE : TAB_IDLE));
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });
  }

  function renderDocCounts() {
    const counts = { all: docData.length };
    docData.forEach((item) => {
      counts[item.category] = (counts[item.category] || 0) + 1;
    });
    document.querySelectorAll('#doc-filter-tabs [data-doc-filter]').forEach((btn) => {
      const badge = btn.querySelector('.doc-tab-count');
      if (badge && counts[btn.getAttribute('data-doc-filter')] !== undefined) {
        badge.textContent = counts[btn.getAttribute('data-doc-filter')];
      }
    });
  }

  function renderDocs() {
    if (!docGallery) return;

    const filtered = docData.filter(
      (item) => currentDocFilter === 'all' || item.category === currentDocFilter
    );
    const visible = isDocExpanded ? filtered : filtered.slice(0, DOC_INITIAL_LIMIT);
    currentDocVisible = visible;

    docGallery.innerHTML = visible
      .map((item, index) => {
        const title = docTitleOf(item);
        return `<button type="button"
          class="doc-gallery-item lightbox-trigger group relative aspect-[4/3] overflow-hidden rounded-xl border border-neutral-200/80 bg-neutral-100 cursor-pointer dark:border-neutral-800/80 dark:bg-neutral-900"
          data-doc-index="${index}" data-lightbox-src="${item.full}" data-lightbox-title="${title}"
          aria-label="${title}">
          <img src="${item.thumb}" alt="${title}" width="800" height="600"
            class="doc-image h-full w-full object-cover object-center" loading="lazy" decoding="async">
          <span class="pointer-events-none absolute inset-0 flex items-center justify-center bg-neutral-950/0 transition-colors duration-300 group-hover:bg-neutral-950/25 group-focus-visible:bg-neutral-950/25">
            <span class="pointer-events-none flex translate-y-2 items-center justify-center rounded-full bg-neutral-900/80 p-2 text-white opacity-0 shadow-lg backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 sm:p-2.5">
              <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"></path>
              </svg>
            </span>
          </span>
        </button>`;
      })
      .join('');

    // Show-more state
    if (docShowMoreContainer) {
      if (filtered.length <= DOC_INITIAL_LIMIT) {
        docShowMoreContainer.classList.add('hidden');
      } else {
        docShowMoreContainer.classList.remove('hidden');
        if (docShowMoreText) {
          docShowMoreText.textContent = isDocExpanded
            ? t('docs.showLess', 'Tampilkan Lebih Sedikit')
            : t('docs.showAll', 'Lihat Semua Dokumentasi');
        }
        if (docShowMoreIcon) docShowMoreIcon.classList.toggle('rotate-180', isDocExpanded);
        docShowMoreBtn.setAttribute('aria-expanded', isDocExpanded ? 'true' : 'false');
      }
    }

    markLoadedImages(docGallery);
  }

  function openDocCategory(category) {
    currentDocFilter = category;
    isDocExpanded = false;
    const target = document.querySelector(`#doc-filter-tabs [data-doc-filter="${category}"]`);
    if (target) setActiveTab(docTabBtns, target);
    renderDocs();
    if (docSection) {
      docSection.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
  }

  if (docGallery) {
    docGallery.addEventListener('click', (event) => {
      const trigger = event.target.closest('[data-doc-index]');
      if (!trigger) return;
      event.preventDefault();
      openLightbox(Number(trigger.getAttribute('data-doc-index')));
    });
  }

  if (docTabBtns.length) {
    docTabBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        currentDocFilter = btn.getAttribute('data-doc-filter') || 'all';
        isDocExpanded = false;
        setActiveTab(docTabBtns, btn);
        renderDocs();
      });
    });
  }

  if (docShowMoreBtn) {
    docShowMoreBtn.addEventListener('click', () => {
      isDocExpanded = !isDocExpanded;
      if (!isDocExpanded && docSection) {
        docSection.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      }
      renderDocs();
    });
  }

  renderDocCounts();
  renderDocs();
  if (docTabBtns.length) {
    const initialDocTab = document.querySelector('#doc-filter-tabs [data-doc-filter="all"]');
    if (initialDocTab) setActiveTab(docTabBtns, initialDocTab);
  }

  // Let the language switcher re-render the gallery in the new language
  window.__renderDocs = () => {
    renderDocCounts();
    renderDocs();
  };

  // ---------------------------------------------------------------------------
  // 5b. Lightbox with prev / next, counter and loading state
  // ---------------------------------------------------------------------------
  const lightboxModal = document.getElementById('lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');
  const lightboxCounter = document.getElementById('lightbox-counter');
  const lightboxLoader = document.getElementById('lightbox-loader');

  let lbIndex = 0;
  let lbLastFocus = null;
  let lbItems = [];
  let lbCloseTimer = null;

  function showLightboxAt(index) {
    if (!lbItems.length) return;
    lbIndex = (index + lbItems.length) % lbItems.length;

    const item = lbItems[lbIndex];
    const title = item.title || '';
    const multi = lbItems.length > 1;

    // Start the spinner before swapping the source, so a cached image cannot
    // finish loading first and leave the spinner stuck on screen.
    if (lightboxLoader) lightboxLoader.classList.add('is-active');

    if (lightboxImg) {
      lightboxImg.classList.remove('is-loaded');
      lightboxImg.onload = () => {
        lightboxImg.classList.add('is-loaded');
        if (lightboxLoader) lightboxLoader.classList.remove('is-active');
      };
      lightboxImg.onerror = () => {
        if (lightboxLoader) lightboxLoader.classList.remove('is-active');
      };
      lightboxImg.src = item.full;
      lightboxImg.alt = title;
    }

    if (lightboxTitle) lightboxTitle.textContent = title;
    if (lightboxCounter) lightboxCounter.textContent = `${lbIndex + 1} / ${lbItems.length}`;
    if (lightboxPrev) lightboxPrev.hidden = !multi;
    if (lightboxNext) lightboxNext.hidden = !multi;

    // Warm the neighbours so paging feels instant
    [lbIndex - 1, lbIndex + 1].forEach((offset) => {
      if (!multi) return;
      const neighbour = lbItems[(offset + lbItems.length) % lbItems.length];
      if (neighbour) {
        const preload = new Image();
        preload.src = neighbour.full;
      }
    });
  }

  // items: optional list of { full, title }. Defaults to the visible gallery.
  function openLightbox(index, items) {
    if (!lightboxModal || !lightboxImg) return;
    // Cancel a pending close so a quick reopen never hides the modal underneath
    if (lbCloseTimer) {
      window.clearTimeout(lbCloseTimer);
      lbCloseTimer = null;
    }
    lbItems = items && items.length
      ? items
      : currentDocVisible.map((doc) => ({ full: doc.full, title: docTitleOf(doc) }));
    lbLastFocus = document.activeElement;
    showLightboxAt(index);
    lightboxModal.classList.remove('hidden');
    requestAnimationFrame(() => lightboxModal.classList.add('active'));
    document.body.classList.add('overflow-hidden');
    if (lightboxClose) lightboxClose.focus({ preventScroll: true });
  }

  function closeLightbox() {
    if (!lightboxModal) return;
    lightboxModal.classList.remove('active');
    lbCloseTimer = window.setTimeout(() => {
      lbCloseTimer = null;
      lightboxModal.classList.add('hidden');
      if (lightboxImg) {
        lightboxImg.removeAttribute('src');
        lightboxImg.classList.remove('is-loaded');
      }
      document.body.classList.remove('overflow-hidden');
    }, 200);
    if (lbLastFocus && typeof lbLastFocus.focus === 'function') {
      lbLastFocus.focus({ preventScroll: true });
    }
  }

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener('click', () => showLightboxAt(lbIndex - 1));
  if (lightboxNext) lightboxNext.addEventListener('click', () => showLightboxAt(lbIndex + 1));

  if (lightboxModal) {
    lightboxModal.addEventListener('click', (event) => {
      if (event.target === lightboxModal || event.target.classList.contains('lightbox-backdrop')) {
        closeLightbox();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (lightboxModal.classList.contains('hidden')) return;
      if (event.key === 'Escape') {
        closeLightbox();
      } else if (event.key === 'ArrowLeft') {
        showLightboxAt(lbIndex - 1);
      } else if (event.key === 'ArrowRight') {
        showLightboxAt(lbIndex + 1);
      }
    });

    // Swipe left / right on touch devices, where the arrows cover the photo
    let touchStartX = 0;
    let touchStartY = 0;

    lightboxModal.addEventListener('touchstart', (event) => {
      if (event.touches.length !== 1) return;
      touchStartX = event.touches[0].clientX;
      touchStartY = event.touches[0].clientY;
    }, { passive: true });

    lightboxModal.addEventListener('touchend', (event) => {
      if (!touchStartX || !event.changedTouches.length) return;
      const dx = event.changedTouches[0].clientX - touchStartX;
      const dy = event.changedTouches[0].clientY - touchStartY;
      touchStartX = 0;
      if (Math.abs(dx) < 45 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
      showLightboxAt(lbIndex + (dx < 0 ? 1 : -1));
    }, { passive: true });
  }

  // Images that finish loading get a soft fade-in instead of popping in
  function markLoadedImages(root) {
    const scope = root || document;
    scope.querySelectorAll('img.doc-image, img.cert-image').forEach((img) => {
      const reveal = () => {
        img.classList.remove('is-pending');
        img.classList.add('is-loaded');
      };

      if (img.complete && img.naturalWidth > 0) {
        reveal();
        return;
      }

      img.addEventListener('load', reveal, { once: true });
      img.addEventListener('error', reveal, { once: true });

      // Only fade images the visitor can actually see right now. Anything far
      // down the page stays visible while it lazily loads, so a slow network can
      // never leave an empty tile behind.
      const rect = img.getBoundingClientRect();
      const nearViewport = rect.top < window.innerHeight * 2 && rect.bottom > -window.innerHeight;
      if (!nearViewport) return;

      img.classList.add('is-pending');
      window.setTimeout(() => {
        if (!img.classList.contains('is-loaded')) reveal();
      }, 4000);
    });
  }

  // ---------------------------------------------------------------------------
  // 5c. Project category filter (FLIP) + case-study modal
  // ---------------------------------------------------------------------------
  const projectGrid = document.getElementById('project-grid');
  const projectCards = projectGrid
    ? Array.from(projectGrid.querySelectorAll('.project-card[data-project-id]'))
    : [];
  const projTabBtns = document.querySelectorAll('.proj-tab-btn');
  let currentProjectFilter = 'all';

  function countProjects(category) {
    if (category === 'all') return projectCards.length;
    return projectCards.filter((card) => card.getAttribute('data-project-category') === category).length;
  }

  function renderProjectCounts() {
    document.querySelectorAll('#project-filter-tabs [data-project-filter]').forEach((btn) => {
      const badge = btn.querySelector('.proj-tab-count');
      const count = countProjects(btn.getAttribute('data-project-filter'));
      if (badge) badge.textContent = count;
    });
  }

  function applyProjectFilter(filter, animate) {
    const previousRects = new Map();
    if (animate && !prefersReducedMotion) {
      projectCards.forEach((card) => {
        // Hidden cards report a 0×0 rect, so only record what is actually on screen
        if (!card.classList.contains('hidden')) previousRects.set(card, card.getBoundingClientRect());
      });
    }

    projectCards.forEach((card) => {
      const show = filter === 'all' || card.getAttribute('data-project-category') === filter;
      card.classList.toggle('hidden', !show);
      if (show) card.classList.add('is-visible');
    });

    if (!animate || prefersReducedMotion) return;

    // FLIP: play back the difference between the old and new positions
    projectCards.forEach((card) => {
      if (card.classList.contains('hidden')) return;
      const previous = previousRects.get(card);

      if (!previous) {
        card.animate(
          [
            { opacity: 0, transform: 'scale(0.96)' },
            { opacity: 1, transform: 'none' },
          ],
          { duration: 260, easing: 'ease-out' }
        );
        return;
      }

      const next = card.getBoundingClientRect();
      const dx = previous.left - next.left;
      const dy = previous.top - next.top;
      if (!dx && !dy) return;

      card.animate(
        [
          { transform: `translate(${dx}px, ${dy}px)` },
          { transform: 'none' },
        ],
        { duration: 320, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
      );
    });
  }

  if (projTabBtns.length) {
    renderProjectCounts();
    const initialProjTab = document.querySelector('#project-filter-tabs [data-project-filter="all"]');
    if (initialProjTab) setActiveTab(projTabBtns, initialProjTab);
    projTabBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-project-filter') || 'all';
        if (filter === currentProjectFilter) return;
        currentProjectFilter = filter;
        setActiveTab(projTabBtns, btn);
        applyProjectFilter(filter, true);
      });
    });
  }

  const projectModal = document.getElementById('project-modal');
  const projectModalPanel = document.getElementById('project-modal-panel');
  const projectModalClose = document.getElementById('project-modal-close');
  const projectModalMedia = document.getElementById('project-modal-media');
  const projectModalCategory = document.getElementById('project-modal-category');
  const projectModalRole = document.getElementById('project-modal-role');
  const projectModalTitle = document.getElementById('project-modal-title');
  const projectModalSummary = document.getElementById('project-modal-summary');
  const projectModalChallenge = document.getElementById('project-modal-challenge');
  const projectModalApproach = document.getElementById('project-modal-approach');
  const projectModalResult = document.getElementById('project-modal-result');
  const projectModalTags = document.getElementById('project-modal-tags');
  const projectModalLinks = document.getElementById('project-modal-links');

  const projectMedia = {
    'live-chat-scraper': [
      `${DOC_PROJECT_DIR}proyek-live-chat-scraper.webp`,
      `${DOC_PROJECT_DIR}proyek-dashboard-deteksi.webp`,
    ],
    'abusive-comment-detection': [
      `${DOC_PROJECT_DIR}proyek-deteksi-komentar.webp`,
      `${DOC_PROJECT_DIR}proyek-dashboard-deteksi.webp`,
    ],
    'pln-up2d': [`${DOC_PROJECT_DIR}proyek-pln-up2d-konten.webp`],
  };

  // Projects with a documentation entry they can jump to
  const projectDocLink = {
    'live-chat-scraper': 'proyek',
    'abusive-comment-detection': 'proyek',
    'pln-up2d': 'proyek',
  };

  let projectModalLastFocus = null;
  let pmCloseTimer = null;

  function buildProjectLinks(id) {
    const links = [];

    if (id === 'masagi-energi-hijau') {
      links.push({ label: t('projectModal.viewDoc', 'Lihat Dokumen'), href: 'assets/Project/PT Masagi Energi Hijau.pdf', external: true });
    }
    if (id === 'pln-up2d') {
      links.push({ label: t('projectModal.viewDoc', 'Lihat Dokumen'), href: 'assets/Project/PLN UP2D Jawa Barat.pdf', external: true });
    }
    if (id === 'digestify') {
      links.push({ label: t('projectModal.watchDemo', 'Tonton Demo'), href: 'assets/Project/gameDigestify.mp4', external: true });
    }
    if (projectDocLink[id]) {
      links.push({ label: t('projectModal.seeGallery', 'Lihat di Dokumentasi'), gallery: projectDocLink[id] });
    }

    // Cards with no document and no screenshot still need a way forward
    if (!links.length) {
      links.push({ label: t('projectModal.discuss', 'Diskusikan Proyek Ini'), href: '#contact', internal: true });
    }

    return links;
  }

  // Fills every field from the current language; also used to refresh the modal
  // in place when the visitor switches language while it is open.
  function fillProjectModal(id) {
    if (!projectModal) return false;
    const detail = window.PortfolioI18n ? window.PortfolioI18n.getProjectDetail(id) : null;
    if (!detail) return false;

    projectModal.dataset.projectId = id;

    if (projectModalCategory) projectModalCategory.textContent = detail.category || '';
    if (projectModalRole) projectModalRole.textContent = detail.role || '';

    // The card heading already carries the localised title
    const card = projectCards.find((c) => c.getAttribute('data-project-id') === id);
    const heading = card ? card.querySelector('h3') : null;
    const modalTitle = heading ? heading.textContent.trim() : '';
    if (projectModalTitle) projectModalTitle.textContent = modalTitle;

    if (projectModalSummary) projectModalSummary.textContent = detail.summary || '';
    if (projectModalChallenge) projectModalChallenge.textContent = detail.challenge || '';
    if (projectModalApproach) projectModalApproach.textContent = detail.approach || '';
    if (projectModalResult) projectModalResult.textContent = detail.result || '';

    if (projectModalTags) {
      projectModalTags.innerHTML = (detail.tags || [])
        .map(
          (tag) =>
            `<span class="rounded-md border border-neutral-200/80 bg-neutral-100 px-2.5 py-1 text-[11px] font-medium text-neutral-700 dark:border-neutral-700/60 dark:bg-neutral-800/80 dark:text-neutral-300">${tag}</span>`
        )
        .join('');
    }

    if (projectModalMedia) {
      const media = projectMedia[id] || [];
      const video = id === 'digestify' ? 'assets/Project/gameDigestify.mp4' : null;

      if (video) {
        projectModalMedia.innerHTML = `<div class="bg-neutral-950 p-1.5 pt-14">
            <video class="max-h-[42vh] w-full rounded-lg bg-black" controls preload="none" playsinline>
              <source src="${video}" type="video/mp4">
            </video>
          </div>`;
        projectModalMedia.classList.remove('hidden');
      } else if (media.length) {
        projectModalMedia.innerHTML = `<div class="grid gap-1.5 bg-neutral-950 p-1.5 pt-14 ${media.length > 1 ? 'sm:grid-cols-2' : ''}">
            ${media
              .map(
                (src, index) =>
                  `<button type="button" data-media-index="${index}"
                    class="group relative block overflow-hidden rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-copper-500"
                    aria-label="${isEnglish() ? 'Enlarge screenshot' : 'Perbesar tangkapan layar'}">
                    <img src="${src}" alt="${modalTitle}"
                      class="doc-image h-40 w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03] sm:h-48"
                      loading="lazy" decoding="async">
                    <span class="pointer-events-none absolute right-2 bottom-2 flex items-center gap-1 rounded-full bg-neutral-950/70 px-2 py-1 text-[10px] font-semibold text-white opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                      <svg class="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"></path>
                      </svg>
                      ${isEnglish() ? 'Enlarge' : 'Perbesar'}
                    </span>
                  </button>`
              )
              .join('')}
          </div>`;
        projectModalMedia.classList.remove('hidden');
        markLoadedImages(projectModalMedia);

        // Full-size view: the modal crops the screenshots, so let them open big
        projectModalMedia.querySelectorAll('[data-media-index]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const items = media.map((src) => ({ full: src, title: modalTitle }));
            const index = Number(btn.getAttribute('data-media-index'));
            closeProjectModal();
            window.setTimeout(() => openLightbox(index, items), 240);
          });
        });
      } else {
        projectModalMedia.innerHTML = '';
        projectModalMedia.classList.add('hidden');
      }
    }

    if (projectModalLinks) {
      projectModalLinks.innerHTML = buildProjectLinks(id)
        .map((link) => {
          const cls =
            'inline-flex items-center gap-1.5 rounded-full border border-copper-500/40 bg-copper-500/10 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.1em] text-copper-700 transition-colors hover:bg-copper-500/20 dark:text-copper-300';
          if (link.href) {
            const target = link.external ? ' target="_blank" rel="noopener noreferrer"' : '';
            return `<a href="${link.href}"${target} class="${cls}">${link.label}</a>`;
          }
          return `<button type="button" data-gallery-category="${link.gallery}" class="${cls}">${link.label}</button>`;
        })
        .join('');

      projectModalLinks.querySelectorAll('[data-gallery-category]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const category = btn.getAttribute('data-gallery-category');
          closeProjectModal();
          // Wait for the body scroll lock to be released before jumping.
          window.setTimeout(() => openDocCategory(category), 240);
        });
      });

      // In-page anchors (e.g. the contact fallback) must close the modal first
      projectModalLinks.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener('click', (event) => {
          event.preventDefault();
          const target = document.querySelector(anchor.getAttribute('href'));
          closeProjectModal();
          window.setTimeout(() => {
            if (target) target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
          }, 240);
        });
      });
    }

    return true;
  }

  function openProjectModal(id) {
    if (!fillProjectModal(id)) return;

    if (pmCloseTimer) {
      window.clearTimeout(pmCloseTimer);
      pmCloseTimer = null;
    }
    projectModalLastFocus = document.activeElement;
    projectModal.classList.remove('hidden');
    projectModal.classList.add('flex');
    requestAnimationFrame(() => projectModal.classList.add('active'));
    document.body.classList.add('overflow-hidden');
    if (projectModalClose) projectModalClose.focus({ preventScroll: true });
  }

  // Re-render the open modal when the language changes
  window.__refreshProjectModal = () => {
    if (!projectModal || projectModal.classList.contains('hidden')) return;
    const id = projectModal.dataset.projectId;
    if (id) fillProjectModal(id);
  };

  function closeProjectModal() {
    if (!projectModal) return;
    projectModal.classList.remove('active');
    pmCloseTimer = window.setTimeout(() => {
      pmCloseTimer = null;
      projectModal.classList.add('hidden');
      projectModal.classList.remove('flex');
      // Only release the scroll lock when nothing else is open on top
      if (lightboxModal && !lightboxModal.classList.contains('hidden')) return;
      document.body.classList.remove('overflow-hidden');
    }, 200);
    if (projectModalLastFocus && typeof projectModalLastFocus.focus === 'function') {
      projectModalLastFocus.focus({ preventScroll: true });
    }
  }

  document.querySelectorAll('[data-project-open]').forEach((btn) => {
    btn.addEventListener('click', () => openProjectModal(btn.getAttribute('data-project-open')));
  });

  if (projectModalClose) projectModalClose.addEventListener('click', closeProjectModal);

  if (projectModal) {
    projectModal.addEventListener('click', (event) => {
      if (event.target === projectModal || event.target.classList.contains('project-modal-backdrop')) {
        closeProjectModal();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (projectModal.classList.contains('hidden')) return;
      if (event.key === 'Escape') {
        closeProjectModal();
        return;
      }
      if (event.key === 'Tab' && projectModalPanel) {
        const focusables = projectModalPanel.querySelectorAll(
          'a[href], button:not([disabled]), video[controls], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });
  }

  // ---------------------------------------------------------------------------
  // 6. Contact Form & Copy Email Logic
  // ---------------------------------------------------------------------------
  const copyEmailBtn = document.getElementById('copy-email-btn');
  const copyFeedback = document.getElementById('copy-feedback');

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', () => {
      navigator.clipboard.writeText('rafarashieka@gmail.com').then(() => {
        if (copyFeedback) {
          copyFeedback.classList.remove('opacity-0', 'pointer-events-none');
          copyFeedback.classList.add('opacity-100');
          setTimeout(() => {
            copyFeedback.classList.remove('opacity-100');
            copyFeedback.classList.add('opacity-0', 'pointer-events-none');
          }, 2000);
        }
      });
    });
  }

  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');
  const formStatusText = document.getElementById('form-status-text');
  const formStatusIcon = formStatus ? formStatus.querySelector('.form-status-icon') : null;
  const contactSubmit = document.getElementById('contact-submit');
  const contactSubmitLabel = document.getElementById('contact-submit-label');

  const ICON_CHECK = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>';
  const ICON_ERROR = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"></path>';

  function setFormStatus(state, message) {
    if (!formStatus || !formStatusText) return;
    formStatus.setAttribute('data-state', state);
    formStatusText.textContent = message;
    formStatus.classList.add('is-visible');
    if (formStatusIcon) {
      formStatusIcon.innerHTML = state === 'error' ? ICON_ERROR : ICON_CHECK;
    }
  }

  // ---------------------------------------------------------------------------
  // FormSubmit integration
  // FormSubmit only delivers mail after the owner clicks the "Activate Form"
  // link sent to their inbox once. Until then the API answers with
  // success:false + "This form needs Activation", so we surface the real reason
  // instead of a generic error and always offer a WhatsApp fallback.
  // ---------------------------------------------------------------------------
  const FORMSUBMIT_ENDPOINT = 'https://formsubmit.co/ajax/rafarashieka@gmail.com';
  const FORMSUBMIT_TIMEOUT_MS = 15000;

  /**
   * Translate a FormSubmit failure into a human message + a flag telling the
   * UI whether the fallback channel should be offered.
   */
  function describeSubmitFailure(message) {
    const raw = String(message || '');
    const lower = raw.toLowerCase();

    if (lower.includes('activation') || lower.includes('actived') || lower.includes('activ')) {
      return { kind: 'notActivated', text: t('form.notActivated', 'Layanan email sedang disiapkan. Silakan gunakan WhatsApp di bawah ini.') };
    }
    if (lower.includes('web server') || lower.includes('html files')) {
      return { kind: 'localFile', text: t('form.fallback', 'Email belum bisa terkirim. Isi pesan Anda sudah saya siapkan di WhatsApp.') };
    }
    if (lower.includes('rate') || lower.includes('limit') || lower.includes('too many')) {
      return { kind: 'rateLimit', text: t('form.fallback', 'Email belum bisa terkirim. Isi pesan Anda sudah saya siapkan di WhatsApp.') };
    }
    return { kind: 'unknown', text: t('form.fallback', 'Email belum bisa terkirim. Isi pesan Anda sudah saya siapkan di WhatsApp.') };
  }

  /**
   * Build a wa.me link pre-filled with everything the visitor typed, so a
   * failed email never means a lost message.
   */
  function buildWhatsAppFallbackUrl(data) {
    const number = window.__PORTFOLIO_WA_NUMBER || '6281336096291';
    const isEn = window.PortfolioI18n && window.PortfolioI18n.current === 'en';

    const lines = isEn
      ? [
        'Hi Rafa, I would like to get in touch.',
        '',
        `Name: ${data.name || '-'}`,
        `Email: ${data.email || '-'}`,
        `Topic: ${data.subject || '-'}`,
        '',
        data.message || '',
        '',
        '(Sent from the portfolio contact form)',
      ]
      : [
        'Halo Rafa, saya ingin menghubungi Anda.',
        '',
        `Nama: ${data.name || '-'}`,
        `Email: ${data.email || '-'}`,
        `Tujuan: ${data.subject || '-'}`,
        '',
        data.message || '',
        '',
        '(Dikirim dari formulir kontak portofolio)',
      ];

    return `https://wa.me/${number}?text=${encodeURIComponent(lines.join('\n'))}`;
  }

  const waFallbackLink = document.getElementById('contact-wa-fallback');
  const messageField = document.getElementById('contact-message');
  const messageCounter = document.getElementById('contact-message-counter');
  const MESSAGE_MAX = 1000;

  function showWhatsAppFallback(data) {
    if (!waFallbackLink) return;
    waFallbackLink.setAttribute('href', buildWhatsAppFallbackUrl(data));
    waFallbackLink.hidden = false;
  }

  function hideWhatsAppFallback() {
    if (!waFallbackLink) return;
    waFallbackLink.hidden = true;
  }

  // --- Live character counter ------------------------------------------------
  function updateMessageCounter() {
    if (!messageField || !messageCounter) return;
    const length = messageField.value.length;
    messageCounter.textContent = `${length} / ${MESSAGE_MAX}`;
    messageCounter.classList.toggle('is-near-limit', length > MESSAGE_MAX * 0.9);
  }

  if (messageField) {
    messageField.addEventListener('input', () => {
      updateMessageCounter();
      clearFieldError(messageField);
    });
    updateMessageCounter();
  }

  // --- Inline per-field validation -------------------------------------------
  const REQUIRED_FIELDS = ['contact-name', 'contact-email', 'contact-message'];

  function fieldErrorElement(field) {
    const id = field.getAttribute('aria-describedby');
    return id ? document.getElementById(id) : null;
  }

  function isFieldValid(field) {
    const value = field.value.trim();
    if (!value) return false;
    if (field.type === 'email') return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
    if (field.id === 'contact-message') return value.length >= 10;
    return true;
  }

  function markFieldInvalid(field) {
    field.setAttribute('aria-invalid', 'true');
    field.classList.add('is-invalid');
    const error = fieldErrorElement(field);
    if (error) error.classList.add('is-visible');
  }

  function clearFieldError(field) {
    field.removeAttribute('aria-invalid');
    field.classList.remove('is-invalid');
    const error = fieldErrorElement(field);
    if (error) error.classList.remove('is-visible');
  }

  function validateField(field) {
    if (!field) return true;
    if (isFieldValid(field)) {
      clearFieldError(field);
      return true;
    }
    markFieldInvalid(field);
    return false;
  }

  REQUIRED_FIELDS.forEach((id) => {
    const field = document.getElementById(id);
    if (!field) return;
    field.addEventListener('blur', () => {
      // Do not shout at the visitor before they typed anything
      if (field.value.trim() || field.getAttribute('aria-invalid')) validateField(field);
    });
  });

  // --- Submit button state machine -------------------------------------------
  function setSubmitState(state) {
    if (!contactSubmit) return;
    contactSubmit.setAttribute('data-submit-state', state);
    contactSubmit.disabled = state === 'loading';

    if (contactSubmitLabel) {
      const labels = {
        idle: t('form.submit', 'Kirim Pesan'),
        loading: t('form.sending', 'Mengirim...'),
        success: t('form.submit', 'Kirim Pesan'),
        error: t('form.submit', 'Kirim Pesan'),
      };
      contactSubmitLabel.textContent = labels[state] || labels.idle;
    }
  }

  // Success confetti — a handful of CSS-animated particles, removed afterwards
  function burstConfetti() {
    if (!contactSubmit || prefersReducedMotion) return;
    const host = contactSubmit.parentElement || contactSubmit;
    if (!host) return;

    const colors = ['#c4794a', '#e0a274', '#f3d6bf', '#1d675d', '#ffffff'];
    for (let i = 0; i < 18; i += 1) {
      const particle = document.createElement('span');
      particle.className = 'confetti-particle';
      const angle = (Math.PI * (i / 18)) + (Math.random() * 0.4);
      const distance = 40 + Math.random() * 55;
      particle.style.setProperty('--dx', `${Math.cos(angle) * distance}px`);
      particle.style.setProperty('--dy', `${-Math.abs(Math.sin(angle)) * distance - 20}px`);
      particle.style.setProperty('--rot', `${Math.random() * 540 - 270}deg`);
      particle.style.setProperty('--delay', `${Math.random() * 90}ms`);
      particle.style.backgroundColor = colors[i % colors.length];
      host.appendChild(particle);
      window.setTimeout(() => particle.remove(), 1400);
    }
  }

  function shakeSubmitButton() {
    if (!contactSubmit || prefersReducedMotion) return;
    contactSubmit.classList.remove('is-shaking');
    // Force reflow so the animation can restart on repeated failures
    void contactSubmit.offsetWidth;
    contactSubmit.classList.add('is-shaking');
    window.setTimeout(() => contactSubmit.classList.remove('is-shaking'), 500);
  }

  function hideFormStatus() {
    if (formStatus) formStatus.classList.remove('is-visible');
  }

  function setSubmitting(isBusy) {
    setSubmitState(isBusy ? 'loading' : 'idle');
  }

  // Show a confirmation banner when FormSubmit redirects back with ?sent=1
  if (window.location.search.includes('sent=1')) {
    const successAlert = document.getElementById('form-success-alert');
    if (successAlert) {
      successAlert.classList.remove('hidden');
      successAlert.classList.add('flex');
      const contactSection = document.getElementById('contact');
      if (contactSection) {
        window.setTimeout(() => contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' }), 400);
      }
    }
    // Keep the URL clean without triggering a reload
    if (window.history.replaceState) {
      window.history.replaceState({}, '', window.location.pathname + '#contact');
    }
  }

  if (contactForm) {
    contactForm.addEventListener('submit', async (event) => {
      event.preventDefault();

      // Honeypot: a filled field means a bot submitted the form.
      const honey = contactForm.querySelector('[name="_honey"]');
      if (honey && honey.value) return;

      if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
      }

      // Inline validation before we touch the network
      const allValid = REQUIRED_FIELDS.reduce((acc, id) => validateField(document.getElementById(id)) && acc, true);
      if (!allValid) {
        const firstInvalid = contactForm.querySelector('[aria-invalid="true"]');
        if (firstInvalid) firstInvalid.focus({ preventScroll: false });
        return;
      }

      const payload = Object.fromEntries(new FormData(contactForm).entries());
      delete payload._honey;
      delete payload._next;
      payload._subject = 'Pesan Baru dari Portofolio - Rafa Gyiza Rashieka';
      payload._template = 'table';

      // Keep the raw values so the WhatsApp fallback can reuse them
      const submitted = {
        name: payload.name || '',
        email: payload.email || '',
        subject: payload.subject || '',
        message: payload.message || '',
      };

      hideWhatsAppFallback();
      setSubmitState('loading');
      setFormStatus('sending', t('form.sending', 'Mengirim pesan...'));

      // Abort the request if the endpoint hangs
      const controller = new AbortController();
      const timeoutId = window.setTimeout(() => controller.abort(), FORMSUBMIT_TIMEOUT_MS);

      try {
        const response = await fetch(FORMSUBMIT_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload),
          signal: controller.signal,
        });

        const result = await response.json().catch(() => ({}));
        const ok = response.ok && (result.success === 'true' || result.success === true);

        if (!ok) throw new Error(result.message || 'Request failed');

        contactForm.reset();
        updateMessageCounter();
        setSubmitState('success');
        setFormStatus('success', t('form.sent', 'Pesan terkirim. Terima kasih! Saya akan membalas secepatnya.'));
        burstConfetti();
        window.setTimeout(() => setSubmitState('idle'), 2500);
        window.setTimeout(hideFormStatus, 8000);
      } catch (error) {
        const reason = error && error.name === 'AbortError'
          ? { kind: 'timeout', text: t('form.fallback', 'Email belum bisa terkirim. Isi pesan Anda sudah saya siapkan di WhatsApp.') }
          : describeSubmitFailure(error && error.message);

        setSubmitState('error');
        setFormStatus('error', reason.text);
        shakeSubmitButton();
        showWhatsAppFallback(submitted);

        // Surface the raw reason in the console so the owner can diagnose it
        console.warn('[contact-form] submit failed:', reason.kind, error && error.message);
      } finally {
        window.clearTimeout(timeoutId);
        if (contactSubmit && contactSubmit.getAttribute('data-submit-state') !== 'success') {
          setSubmitState('idle');
        }
        // Release the loading state even on success-reset timers
        window.setTimeout(() => {
          if (contactSubmit && contactSubmit.getAttribute('data-submit-state') === 'loading') {
            setSubmitState('idle');
          }
        }, 0);
      }
    });
  }

  // ---------------------------------------------------------------------------
  // 7. Back To Top Button
  // ---------------------------------------------------------------------------
  const backToTopBtn = document.getElementById('back-to-top-btn');
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // ---------------------------------------------------------------------------
  // 8. Preloader (branded intro, auto-dismiss)
  // ---------------------------------------------------------------------------
  const preloader = document.getElementById('preloader');
  const heroRevealTarget = document.querySelector('[data-hero-reveal]');

  /**
   * Reveal the hero heading.
   *
   * Writes the class directly instead of relying on window.__playHeroReveal:
   * that helper is defined further down, and repeat visits used to dismiss the
   * preloader without ever calling it — leaving the <h1> stuck at opacity 0.
   */
  let heroRevealed = false;

  function revealHeroNow() {
    if (heroRevealed) return;
    heroRevealed = true;
    if (heroRevealTarget) heroRevealTarget.classList.add('is-revealed');
  }

  // Hero entrance animations stay paused until the curtain lifts, so they are
  // not spent behind the preloader. The safety net below always releases them.
  function markHeroReady() {
    document.body.classList.add('hero-ready');
  }

  function dismissPreloader() {
    if (preloader) preloader.classList.add('is-done');
    markHeroReady();
    // Kick off the hero word reveal once the intro curtain is gone
    window.setTimeout(revealHeroNow, 120);
  }

  if (preloader) {
    // Only show the intro once per browser session; repeat visits skip straight in.
    let seenBefore = false;
    try {
      seenBefore = sessionStorage.getItem('introSeen') === '1';
      sessionStorage.setItem('introSeen', '1');
    } catch (err) {
      seenBefore = false;
    }

    if (seenBefore) {
      // No intro, but the hero entrance must still play
      preloader.classList.add('is-instant', 'is-done');
      markHeroReady();
      window.setTimeout(revealHeroNow, 60);
    } else if (document.readyState === 'complete') {
      setTimeout(dismissPreloader, 250);
    } else {
      window.addEventListener('load', () => setTimeout(dismissPreloader, 250));
      // Safety net in case the load event never fires
      setTimeout(dismissPreloader, 2000);
    }
  } else {
    // No preloader in the DOM: reveal the hero right away
    markHeroReady();
    revealHeroNow();
  }

  // Absolute safety net: the heading must never stay invisible, whatever
  // happened above (blocked storage, missed load event, partial JS failure).
  window.setTimeout(() => {
    markHeroReady();
    revealHeroNow();
  }, 2600);

  // ---------------------------------------------------------------------------
  // 9. Scroll-driven chrome: sticky nav, progress bar, back-to-top ring
  // ---------------------------------------------------------------------------
  const siteHeader = document.getElementById('site-header');
  const navLinks = document.querySelectorAll('#site-header .nav-link');
  const pageSections = Array.from(document.querySelectorAll('main section[id]'));
  const scrollProgressBar = document.querySelector('#scroll-progress > span');
  const progressRing = document.querySelector('[data-progress-ring]');
  const RING_LENGTH = 2 * Math.PI * 20;

  let scrollTicking = false;

  function updateScrollUI() {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;

    if (siteHeader) {
      siteHeader.classList.toggle('is-solid', scrollY > 24);
    }

    if (scrollProgressBar) {
      scrollProgressBar.style.transform = `scaleX(${progress})`;
    }

    if (progressRing) {
      progressRing.setAttribute('stroke-dasharray', RING_LENGTH.toFixed(2));
      progressRing.setAttribute('stroke-dashoffset', (RING_LENGTH * (1 - progress)).toFixed(2));
    }

    if (backToTopBtn) {
      backToTopBtn.classList.toggle('is-shown', scrollY > 500);
    }

    // Timeline rail fills as the section is scrolled through
    const timelineRail = document.querySelector('[data-timeline-progress]');
    if (timelineRail) {
      const parent = timelineRail.parentElement;
      const rect = parent.getBoundingClientRect();
      const anchor = window.innerHeight * 0.55;
      const filled = Math.min(rect.height, Math.max(0, anchor - rect.top));
      timelineRail.style.height = `${filled}px`;

      // Light up each node once the rail has passed it
      document.querySelectorAll('.timeline-node').forEach((node) => {
        const nodeTop = node.getBoundingClientRect().top - rect.top;
        node.classList.toggle('is-lit', filled >= nodeTop);
      });
      timelineRail.classList.toggle('has-fill', filled > 4);
    }

    let currentSection = '';
    pageSections.forEach(section => {
      if (scrollY >= section.offsetTop - 160) {
        currentSection = section.id;
      }
    });

    navLinks.forEach(link => {
      link.classList.toggle('is-active', link.getAttribute('href') === '#' + currentSection);
    });

    scrollTicking = false;
  }

  function onScroll() {
    if (!scrollTicking) {
      scrollTicking = true;
      window.requestAnimationFrame(updateScrollUI);
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  updateScrollUI();

  // ---------------------------------------------------------------------------
  // 10. Scroll reveal animations
  // ---------------------------------------------------------------------------
  // Only elements that start below the fold get the reveal treatment, so nothing
  // already on screen ever flashes hidden, and content stays visible without JS.
  const revealElements = Array.from(document.querySelectorAll(
    '#about .glass-card, #skills .glass-card, #skills .marquee, ' +
    '#projects .project-card, #experience .timeline-item, ' +
    '#documentation .doc-gallery-item, #certificates #cert-grid, ' +
    '#contact .contact-col, #contact .contact-card, .section-label'
  ));

  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    let revealObserverReported = false;

    const revealObserver = new IntersectionObserver((entries) => {
      revealObserverReported = true;
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0, rootMargin: '0px 0px 120px 0px' });

    revealElements.forEach((el) => {
      if (el.getBoundingClientRect().top <= window.innerHeight) return;

      el.classList.add('reveal');

      // Stagger within the element's own container so grids and the timeline
      // cascade in order instead of using one global index.
      const siblings = el.parentElement ? Array.from(el.parentElement.children) : [];
      const position = Math.max(0, siblings.indexOf(el));
      el.style.transitionDelay = `${(position % 6) * 60}ms`;

      revealObserver.observe(el);
    });

    // Failsafe: only force everything visible when the observer never reported
    // at all (broken IntersectionObserver). A blanket timeout here used to
    // reveal every section after 6s, which killed the animation for anyone who
    // scrolled down later.
    window.setTimeout(() => {
      if (revealObserverReported) return;
      revealElements.forEach(el => el.classList.add('is-visible'));
    }, 4000);
  }

  // ---------------------------------------------------------------------------
  // 11. Count-up numbers (stats band + credential card)
  // ---------------------------------------------------------------------------
  const countEls = Array.from(document.querySelectorAll('.count-up'));

  function animateCount(el) {
    const target = parseFloat(el.getAttribute('data-count-to'));
    if (Number.isNaN(target)) return;
    const decimals = parseInt(el.getAttribute('data-count-decimals') || '0', 10);
    const pad = parseInt(el.getAttribute('data-count-pad') || '0', 10);
    const duration = 1500;
    const startTime = performance.now();

    function frame(now) {
      const p = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      let value = (target * eased).toFixed(decimals);
      if (pad > 0) {
        const parts = value.split('.');
        parts[0] = parts[0].padStart(pad, '0');
        value = parts.join('.');
      }
      el.textContent = value;
      if (p < 1) window.requestAnimationFrame(frame);
    }

    window.requestAnimationFrame(frame);
  }

  if (countEls.length && !prefersReducedMotion) {
    if ('IntersectionObserver' in window) {
      const countObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            animateCount(entry.target);
            countObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.4 });

      countEls.forEach(el => countObserver.observe(el));
    } else {
      countEls.forEach(animateCount);
    }
  }

  // ---------------------------------------------------------------------------
  // 12. Subtle 3D tilt on project cards (desktop pointers only)
  // ---------------------------------------------------------------------------
  if (finePointer && !prefersReducedMotion) {
    document.querySelectorAll('.project-card.tilt').forEach(card => {
      card.addEventListener('mousemove', (event) => {
        const rect = card.getBoundingClientRect();
        const px = (event.clientX - rect.left) / rect.width - 0.5;
        const py = (event.clientY - rect.top) / rect.height - 0.5;
        card.style.setProperty('--ry', `${(px * 5).toFixed(2)}deg`);
        card.style.setProperty('--rx', `${(-py * 5).toFixed(2)}deg`);
      });

      card.addEventListener('mouseleave', () => {
        card.style.setProperty('--ry', '0deg');
        card.style.setProperty('--rx', '0deg');
      });
    });
  }

  // ---------------------------------------------------------------------------
  // 13. Cursor spotlight + portrait parallax in the hero
  // ---------------------------------------------------------------------------
  const heroSection = document.getElementById('hero');
  const cursorGlow = document.querySelector('[data-cursor-glow]');
  const parallaxTarget = document.querySelector('[data-parallax]');

  if (heroSection && finePointer && !prefersReducedMotion) {
    heroSection.addEventListener('mousemove', (event) => {
      const rect = heroSection.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const y = ((event.clientY - rect.top) / rect.height) * 100;

      if (cursorGlow) {
        cursorGlow.style.setProperty('--mx', `${x}%`);
        cursorGlow.style.setProperty('--my', `${y}%`);
        cursorGlow.classList.add('is-on');
      }

      if (parallaxTarget) {
        const dx = (x - 50) / 50 * 8;
        const dy = (y - 50) / 50 * 8;
        parallaxTarget.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0)`;
      }
    });

    heroSection.addEventListener('mouseleave', () => {
      if (cursorGlow) cursorGlow.classList.remove('is-on');
      if (parallaxTarget) parallaxTarget.style.transform = '';
    });
  }

  // ---------------------------------------------------------------------------
  // 14. Language switch (ID / EN)
  // ---------------------------------------------------------------------------
  const langButtons = document.querySelectorAll('[data-lang-btn]');

  function syncLangButtons(lang) {
    langButtons.forEach(btn => {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-lang-btn') === lang));
    });
  }

  function setLanguage(lang) {
    if (!window.PortfolioI18n) return;
    window.PortfolioI18n.apply(lang);
    syncLangButtons(lang);
    if (contactSubmitLabel && contactSubmit && !contactSubmit.disabled) {
      contactSubmitLabel.textContent = t('form.submit', 'Kirim Pesan');
    }
    // Keep the newer widgets in sync with the active language
    if (typeof window.__refreshHeroClock === 'function') window.__refreshHeroClock();
    if (typeof window.__refreshCommandPalette === 'function') window.__refreshCommandPalette();
  }

  langButtons.forEach(btn => {
    btn.addEventListener('click', () => setLanguage(btn.getAttribute('data-lang-btn')));
  });

  syncLangButtons(window.PortfolioI18n ? window.PortfolioI18n.current : 'id');

  // ---------------------------------------------------------------------------
  // 15. Hero: masked word reveal
  // ---------------------------------------------------------------------------
  const heroReveal = document.querySelector('[data-hero-reveal]');

  /**
   * Split each reveal line into word spans inside an overflow-hidden wrapper.
   * Runs once; the sr-only sibling keeps the accessible full sentence.
   */
  function buildHeroReveal() {
    if (!heroReveal) return;
    const lines = heroReveal.querySelectorAll('[data-reveal-line]');
    let order = 0;

    lines.forEach((line) => {
      const text = line.textContent.trim();
      if (!text) return;
      line.textContent = '';

      text.split(/\s+/).forEach((word) => {
        const span = document.createElement('span');
        span.className = 'reveal-word';
        span.textContent = word;
        span.style.setProperty('--word-delay', `${140 + order * 85}ms`);
        line.appendChild(span);
        // A real space between words so the line still wraps correctly
        line.appendChild(document.createTextNode(' '));
        order += 1;
      });
    });
  }

  function playHeroReveal() {
    revealHeroNow();
  }

  buildHeroReveal();

  // If reduced motion is on, skip the animation entirely
  if (prefersReducedMotion) {
    playHeroReveal();
  }

  // Kept for compatibility with the preloader flow and any external caller
  window.__playHeroReveal = playHeroReveal;

  // ---------------------------------------------------------------------------
  // 15b. Hero: rotating current-focus line
  // ---------------------------------------------------------------------------
  const heroNowLabel = document.getElementById('hero-now-label');
  const heroNowText = document.getElementById('hero-now-text');

  // Each entry pairs a label key with the activity shown next to it.
  const heroNowItems = [
    { label: 'hero.now.testing', text: 'hero.now.1' },
    { label: 'hero.now.building', text: 'hero.now.2' },
    { label: 'hero.now.testing', text: 'hero.now.3' },
    { label: 'hero.now.building', text: 'hero.now.4' },
  ];

  const HERO_NOW_INTERVAL = 5200;
  const HERO_NOW_FADE = 260;

  let heroNowIndex = 0;
  let heroNowTimer = null;

  function renderHeroNow(index) {
    const item = heroNowItems[index % heroNowItems.length];
    if (!item) return;
    if (heroNowLabel) heroNowLabel.textContent = t(item.label, heroNowLabel.textContent);
    if (heroNowText) heroNowText.textContent = t(item.text, heroNowText.textContent);
  }

  function startHeroNow() {
    if (!heroNowText || prefersReducedMotion) return;
    window.clearInterval(heroNowTimer);

    heroNowTimer = window.setInterval(() => {
      // Pause while the tab is hidden or the hero is scrolled out of view
      if (document.hidden || window.scrollY > window.innerHeight) return;

      heroNowIndex += 1;
      heroNowText.classList.add('is-swapping');
      window.setTimeout(() => {
        renderHeroNow(heroNowIndex);
        heroNowText.classList.remove('is-swapping');
      }, HERO_NOW_FADE);
    }, HERO_NOW_INTERVAL);
  }

  renderHeroNow(0);
  startHeroNow();

  // Re-render in the new language without waiting for the next tick
  window.__refreshHeroNow = () => renderHeroNow(heroNowIndex);

  // ---------------------------------------------------------------------------
  // 16. Magnetic buttons (desktop pointers only)
  // ---------------------------------------------------------------------------
  if (finePointer && !prefersReducedMotion) {
    document.querySelectorAll('.magnetic-btn').forEach((btn) => {
      const MAX_SHIFT = 8;

      btn.addEventListener('mousemove', (event) => {
        const rect = btn.getBoundingClientRect();
        const relX = (event.clientX - rect.left) / rect.width - 0.5;
        const relY = (event.clientY - rect.top) / rect.height - 0.5;
        btn.style.setProperty('--mx', `${(relX * MAX_SHIFT * 2).toFixed(2)}px`);
        btn.style.setProperty('--my', `${(relY * MAX_SHIFT * 2).toFixed(2)}px`);
        btn.classList.add('is-magnetized');
      });

      btn.addEventListener('mouseleave', () => {
        btn.style.setProperty('--mx', '0px');
        btn.style.setProperty('--my', '0px');
        btn.classList.remove('is-magnetized');
      });
    });
  }

  // ---------------------------------------------------------------------------
  // 17. Live local time (WIB / Asia-Jakarta)
  // ---------------------------------------------------------------------------
  const heroTimeEl = document.getElementById('hero-local-time');
  const heroZoneEl = document.getElementById('hero-local-zone');

  if (heroTimeEl) {
    let clockTimer = null;

    const timeFormatter = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Jakarta',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    });

    function renderClock() {
      try {
        heroTimeEl.textContent = timeFormatter.format(new Date());
      } catch (error) {
        heroTimeEl.textContent = '--:--:--';
      }
      if (heroZoneEl) {
        const isEn = window.PortfolioI18n && window.PortfolioI18n.current === 'en';
        heroZoneEl.textContent = isEn ? 'GMT+7' : 'WIB';
      }
    }

    function startClock() {
      if (clockTimer) return;
      renderClock();
      clockTimer = window.setInterval(renderClock, 1000);
    }

    function stopClock() {
      if (!clockTimer) return;
      window.clearInterval(clockTimer);
      clockTimer = null;
    }

    startClock();

    // Pause the interval while the tab is hidden to save battery
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stopClock();
      else startClock();
    });

    // Re-render the zone label whenever the language changes
    window.__refreshHeroClock = renderClock;
  }

  // ---------------------------------------------------------------------------
  // 18. Timeline: scrub rail, light up nodes as it passes them
  // ---------------------------------------------------------------------------
  const timelineRail = document.querySelector('[data-timeline-progress]');
  const timelineNodes = Array.from(document.querySelectorAll('.timeline-node'));

  function updateTimelineNodes(filledPx) {
    if (!timelineRail || !timelineNodes.length) return;
    const railParent = timelineRail.parentElement;
    if (!railParent) return;

    const parentTop = railParent.getBoundingClientRect().top;

    timelineNodes.forEach((node) => {
      // Node offset relative to the rail container
      const nodeTop = node.getBoundingClientRect().top - parentTop;
      node.classList.toggle('is-lit', filledPx >= nodeTop);
    });

    timelineRail.classList.toggle('has-fill', filledPx > 4);
  }

  // ---------------------------------------------------------------------------
  // 19. Command palette (Ctrl/Cmd + K)
  // ---------------------------------------------------------------------------
  const cmdPalette = document.getElementById('command-palette');
  const cmdInput = document.getElementById('cmd-input');
  const cmdResults = document.getElementById('cmd-results');
  const cmdOpenBtn = document.getElementById('cmd-open-btn');

  if (cmdPalette && cmdInput && cmdResults) {
    let cmdItems = [];
    let filteredItems = [];
    let selectedIndex = 0;
    let lastFocused = null;

    const ICON = {
      section: '<svg class="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h7"></path></svg>',
      project: '<svg class="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V7z"></path></svg>',
      cert: '<svg class="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="9" r="5" stroke-width="2"></circle><path stroke-linecap="round" stroke-width="2" d="M9 13.5L8 21l4-2 4 2-1-7.5"></path></svg>',
      link: '<svg class="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>',
    };

    /**
     * Collect every searchable target: sections, project cards, certificates and
     * external links. Rebuilt on open so it always reflects the current DOM.
     */
    function buildCommandItems() {
      const items = [];
      const seen = new Set();

      // Sections from the main navigation
      document.querySelectorAll('#site-header .nav-link').forEach((link) => {
        const href = link.getAttribute('href');
        if (!href || !href.startsWith('#')) return;
        const key = `section:${href}`;
        if (seen.has(key)) return;
        seen.add(key);
        items.push({
          group: 'section',
          label: link.textContent.trim(),
          hint: href,
          icon: ICON.section,
          action: () => {
            const target = document.querySelector(href);
            if (target) target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
          },
        });
      });

      // Projects
      document.querySelectorAll('.project-card[data-project-id]').forEach((card) => {
        const title = card.querySelector('h3');
        if (!title) return;
        const stack = Array.from(card.querySelectorAll('.flex-wrap span'))
          .map((s) => s.textContent.trim())
          .filter(Boolean)
          .slice(0, 4)
          .join(' · ');
        items.push({
          group: 'project',
          label: title.textContent.trim(),
          hint: stack,
          icon: ICON.project,
          action: () => {
            card.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'center' });
            card.classList.add('is-highlighted');
            window.setTimeout(() => card.classList.remove('is-highlighted'), 1600);
          },
        });
      });

      // Certificates rendered into the certificates section
      document.querySelectorAll('#certificates h3, #certificates .cert-title').forEach((el) => {
        const text = el.textContent.trim();
        if (!text || text.length > 120) return;
        items.push({
          group: 'certificate',
          label: text,
          hint: '',
          icon: ICON.cert,
          action: () => {
            const section = document.getElementById('certificates');
            if (section) section.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
          },
        });
      });

      // External links
      [
        { label: 'GitHub', href: 'https://github.com/rafagyizarashieka' },
        { label: 'LinkedIn', href: 'https://www.linkedin.com/in/rafa-rashieka' },
        { label: 'Instagram', href: 'https://instagram.com/rafargr_' },
        { label: t('cmd.cv', 'Lihat CV'), href: 'assets/portofolio-cv/CV_ATS_RAFA%20GYIZA%20RASHIEKA.pdf' },
      ].forEach((link) => {
        items.push({
          group: 'link',
          label: link.label,
          hint: '↗',
          icon: ICON.link,
          action: () => window.open(link.href, '_blank', 'noopener'),
        });
      });

      return items;
    }

    const GROUP_LABELS = {
      section: () => t('cmd.group.section', 'Bagian'),
      project: () => t('cmd.group.project', 'Proyek'),
      certificate: () => t('cmd.group.cert', 'Sertifikat'),
      link: () => t('cmd.group.link', 'Tautan'),
    };

    /**
     * Subsequence fuzzy match with a simple relevance score.
     * Returns null when there is no match.
     */
    function fuzzyScore(query, text) {
      const q = query.toLowerCase();
      const target = text.toLowerCase();
      if (!q) return 0;

      const direct = target.indexOf(q);
      if (direct !== -1) return 1000 - direct;

      let score = 0;
      let ti = 0;
      for (let qi = 0; qi < q.length; qi += 1) {
        const found = target.indexOf(q[qi], ti);
        if (found === -1) return null;
        score += found === ti ? 12 : 4;
        ti = found + 1;
      }
      return score;
    }

    /** Wrap matched characters in <mark> without breaking the markup. */
    function highlight(text, query) {
      if (!query) return document.createTextNode(text);
      const fragment = document.createDocumentFragment();
      const q = query.toLowerCase();
      const lower = text.toLowerCase();
      const direct = lower.indexOf(q);

      if (direct !== -1) {
        fragment.appendChild(document.createTextNode(text.slice(0, direct)));
        const mark = document.createElement('mark');
        mark.textContent = text.slice(direct, direct + q.length);
        fragment.appendChild(mark);
        fragment.appendChild(document.createTextNode(text.slice(direct + q.length)));
        return fragment;
      }

      // Subsequence highlight
      let ti = 0;
      let buffer = '';
      for (let qi = 0; qi < q.length; qi += 1) {
        const found = lower.indexOf(q[qi], ti);
        if (found === -1) break;
        if (found > ti) buffer += text.slice(ti, found);
        if (buffer) {
          fragment.appendChild(document.createTextNode(buffer));
          buffer = '';
        }
        const mark = document.createElement('mark');
        mark.textContent = text[found];
        fragment.appendChild(mark);
        ti = found + 1;
      }
      if (ti < text.length) fragment.appendChild(document.createTextNode(text.slice(ti)));
      return fragment;
    }

    function renderCommandResults(query) {
      const trimmed = query.trim();
      filteredItems = cmdItems
        .map((item) => ({
          item,
          score: Math.max(fuzzyScore(trimmed, item.label) ?? -1, fuzzyScore(trimmed, item.hint || '') ?? -1),
        }))
        .filter((entry) => trimmed === '' || entry.score >= 0)
        .sort((a, b) => b.score - a.score)
        .map((entry) => entry.item)
        .slice(0, 24);

      selectedIndex = 0;
      cmdResults.innerHTML = '';

      if (!filteredItems.length) {
        const empty = document.createElement('p');
        empty.className = 'cmd-empty';
        empty.textContent = t('cmd.empty', 'Tidak ada hasil. Coba kata kunci lain.');
        cmdResults.appendChild(empty);
        cmdInput.setAttribute('aria-activedescendant', '');
        return;
      }

      let lastGroup = null;
      filteredItems.forEach((item, index) => {
        if (item.group !== lastGroup) {
          const label = document.createElement('p');
          label.className = 'cmd-group-label';
          label.textContent = GROUP_LABELS[item.group]();
          cmdResults.appendChild(label);
          lastGroup = item.group;
        }

        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'cmd-item';
        button.id = `cmd-item-${index}`;
        button.setAttribute('role', 'option');
        button.setAttribute('aria-selected', index === 0 ? 'true' : 'false');

        const icon = document.createElement('span');
        icon.className = 'cmd-item-icon';
        icon.innerHTML = item.icon;

        const label = document.createElement('span');
        label.className = 'cmd-item-label';
        label.appendChild(highlight(item.label, trimmed));

        button.appendChild(icon);
        button.appendChild(label);

        if (item.hint) {
          const hint = document.createElement('span');
          hint.className = 'cmd-item-hint';
          hint.textContent = item.hint;
          button.appendChild(hint);
        }

        button.addEventListener('click', () => runCommand(index));
        button.addEventListener('mousemove', () => setSelected(index));
        cmdResults.appendChild(button);
      });

      setSelected(0);
    }

    function setSelected(index) {
      const buttons = cmdResults.querySelectorAll('.cmd-item');
      if (!buttons.length) return;
      selectedIndex = Math.max(0, Math.min(index, buttons.length - 1));
      buttons.forEach((btn, i) => btn.setAttribute('aria-selected', i === selectedIndex ? 'true' : 'false'));
      cmdInput.setAttribute('aria-activedescendant', `cmd-item-${selectedIndex}`);

      const active = buttons[selectedIndex];
      if (active) active.scrollIntoView({ block: 'nearest' });
    }

    function runCommand(index) {
      const item = filteredItems[index];
      if (!item) return;
      closeCommandPalette();
      // Wait a frame so the palette is gone before we scroll
      window.setTimeout(() => item.action(), 60);
    }

    function openCommandPalette() {
      if (!cmdPalette.hidden) return;
      lastFocused = document.activeElement;
      cmdItems = buildCommandItems();
      cmdPalette.hidden = false;
      document.body.classList.add('has-cmd-open');
      cmdInput.value = '';
      renderCommandResults('');
      window.requestAnimationFrame(() => cmdInput.focus());
    }

    function closeCommandPalette() {
      if (cmdPalette.hidden) return;
      cmdPalette.hidden = true;
      document.body.classList.remove('has-cmd-open');
      if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
    }

    // Keyboard shortcuts
    document.addEventListener('keydown', (event) => {
      const isPaletteShortcut = (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k';
      const isSlashShortcut = event.key === '/'
        && !event.ctrlKey && !event.metaKey && !event.altKey
        && !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)
        && !document.activeElement.isContentEditable;

      if (isPaletteShortcut || isSlashShortcut) {
        event.preventDefault();
        if (cmdPalette.hidden) openCommandPalette();
        else closeCommandPalette();
        return;
      }

      if (cmdPalette.hidden) return;

      if (event.key === 'Escape') {
        event.preventDefault();
        closeCommandPalette();
      } else if (event.key === 'ArrowDown') {
        event.preventDefault();
        setSelected(selectedIndex + 1);
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        setSelected(selectedIndex - 1);
      } else if (event.key === 'Enter') {
        event.preventDefault();
        runCommand(selectedIndex);
      } else if (event.key === 'Tab') {
        // Keep focus inside the dialog
        event.preventDefault();
        cmdInput.focus();
      }
    });

    cmdInput.addEventListener('input', () => renderCommandResults(cmdInput.value));

    cmdPalette.querySelectorAll('[data-cmd-close]').forEach((el) => {
      el.addEventListener('click', closeCommandPalette);
    });

    if (cmdOpenBtn) {
      cmdOpenBtn.addEventListener('click', openCommandPalette);
    }

    // Rebuild labels when the language switches
    window.__refreshCommandPalette = () => {
      if (!cmdPalette.hidden) {
        cmdItems = buildCommandItems();
        renderCommandResults(cmdInput.value);
      }
    };
  }

  // ---------------------------------------------------------------------------
  // 20. Wire up everything declared above
  // ---------------------------------------------------------------------------
  updateTimelineNodes(0);
});


