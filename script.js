/**
 * ==========================================================================
 * SCRIPT.JS - Interactive Functions (Theme Toggle, Navigation, Filter & Modal)
 * Rafa Gyiza Rashieka Portfolio
 * ==========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  // Translation helper (falls back to the Indonesian text baked into the markup)
  const t = (key, fallback) => (window.PortfolioI18n ? window.PortfolioI18n.t(key, fallback) : fallback);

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

  // ===== COMPLETE CERTIFICATE DATA (51 entries from assets/Sertifikat/) =====
  const certData = [
    // ── Penghargaan / Awards ──
    { title: "Penghargaan Prestasi & Kompetisi", titleEn: "Achievement & Competition Award", issuer: "Universitas Pendidikan Indonesia", date: "2024", file: "assets/Sertifikat/award/award.jpeg", type: "image", category: "Awards" },
    { title: "Foto Dokumentasi Penghargaan Award", titleEn: "Award Documentation Photo", issuer: "Universitas Pendidikan Indonesia", date: "2024", file: "assets/Sertifikat/foto award.jpeg", type: "image", category: "Awards" },
    { title: "Kompetisi Pemrograman (Kompetegram)", titleEn: "Programming Competition (Kompetegram)", issuer: "Kompetegram Indonesia", date: "2024", file: "assets/Sertifikat/kompetegram.jpeg", type: "image", category: "Awards" },

    // ── Organisasi & Kepemimpinan ──
    { title: "Ketua Pelaksana Legislative Fair 2024", titleEn: "Chairperson, Legislative Fair 2024", issuer: "DPM UPI Kampus di Cibiru", date: "November 2024", file: "assets/Sertifikat/Ketuplak.jpg", type: "image", category: "Pelatihan" },
    { title: "Kepala Badan Legislatif (Baleg) HIMARPL", titleEn: "Head of Legislative Body (Baleg), HIMARPL", issuer: "HIMARPL UPI", date: "Periode 2024–2025", file: "assets/Sertifikat/Baleg.jpg", type: "image", category: "Pelatihan" },
    { title: "Staf Komisi Dewan Perwakilan Mahasiswa", titleEn: "Staff, Student Representative Council Commission", issuer: "DPM UPI Kampus di Cibiru", date: "2024", file: "assets/Sertifikat/Staff Komisi DPM.jpg", type: "image", category: "Pelatihan" },
    { title: "Staf Komisi DPM (Dokumentasi)", titleEn: "Staff, DPM Commission (Documentation)", issuer: "DPM UPI Kampus di Cibiru", date: "2024", file: "assets/Sertifikat/Staf Komisi (7).png", type: "image", category: "Pelatihan" },
    { title: "Panitia Musyawarah Mahasiswa (MUMAS)", titleEn: "Committee, Student General Assembly (MUMAS)", issuer: "KM UPI Kampus di Cibiru", date: "2024", file: "assets/Sertifikat/SertifMumas.jpg", type: "image", category: "Pelatihan" },
    { title: "Sertifikat Pengurus Organisasi", titleEn: "Organisation Board Certificate", issuer: "UPI Kampus di Cibiru", date: "2024", file: "assets/Sertifikat/Sertifikat Pengurus - Rafa Gyiza Rashieka.pdf", type: "pdf", category: "Pelatihan" },
    { title: "Sertifikat Panitia Kegiatan", titleEn: "Event Committee Certificate", issuer: "UPI Kampus di Cibiru", date: "2024", file: "assets/Sertifikat/Sertifikat - Panitia #Rafa Gyza.pdf", type: "pdf", category: "Pelatihan" },
    { title: "Sertifikat Pemateri Kegiatan", titleEn: "Event Speaker Certificate", issuer: "UPI Kampus di Cibiru", date: "2024", file: "assets/Sertifikat/Sertifikat - Pemateri #Rafa Gyiza.pdf", type: "pdf", category: "Pelatihan" },
    { title: "Sertifikat Panitia (King)", titleEn: "Committee Certificate (King)", issuer: "UPI Kampus di Cibiru", date: "2024", file: "assets/Sertifikat/Sertifikat Panitia - #King Rafa.pdf", type: "pdf", category: "Pelatihan" },
    { title: "Steering Committee", issuer: "UPI Kampus di Cibiru", date: "2024", file: "assets/Sertifikat/Steering Committee_Rafa Gyiza Rashieka.pdf", type: "pdf", category: "Pelatihan" },
    { title: "Pelatihan & Publikasi Media Informasi", titleEn: "Information Media Training & Publication", issuer: "Redaksi Media Kabar Biru", date: "2024", file: "assets/Sertifikat/Sertif Kabar biru.jpg", type: "image", category: "Pelatihan" },
    { title: "Cybersecurity Fundamentals Webinar", issuer: "Cybersecurity Tech Forum", date: "2024", file: "assets/Sertifikat/Webinar CyberSecurity.jpg", type: "image", category: "Pelatihan" },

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
        ? `<img src="${cert.file}" alt="${certTitleOf(cert)}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy">`
        : `<div class="w-full h-full flex flex-col items-center justify-center gap-2 p-4 group-hover:scale-105 transition-transform duration-500">
             ${svgPdf}
             <span class="text-[10px] font-semibold text-neutral-400 dark:text-neutral-500 uppercase tracking-wider">PDF</span>
           </div>`;

      // Build the action button: images open modal, PDFs open in new tab
      const actionBtn = isImage
        ? `<button type="button" class="cert-modal-trigger inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-neutral-100 hover:bg-neutral-200 dark:bg-neutral-800 dark:hover:bg-neutral-700 text-neutral-800 dark:text-neutral-200 border border-neutral-200/80 dark:border-neutral-700/60 transition-all duration-200" data-img="${cert.file}" data-title="${certTitleOf(cert)}" data-issuer="${cert.issuer}" data-date="${certDateOf(cert)}"><span>${t('cert.credential', 'Kredensial')}</span>${svgExternal}</button>`
        : `<a href="${cert.file}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-neutral-100 hover:bg-neutral-200 dark:bg-neutral-800 dark:hover:bg-neutral-700 text-neutral-800 dark:text-neutral-200 border border-neutral-200/80 dark:border-neutral-700/60 transition-all duration-200"><span>${t('cert.viewPdf', 'Lihat PDF')}</span>${svgExternal}</a>`;

      const card = document.createElement('div');
      card.className = 'cert-card group flex flex-col justify-between overflow-hidden rounded-2xl bg-white/70 dark:bg-neutral-900/60 border border-neutral-200/80 dark:border-neutral-800 hover:border-copper-500/50 dark:hover:border-copper-500/50 shadow-sm transition-all duration-300';
      card.style.animationDelay = `${(idx % 8) * 35}ms`;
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
      if (certModalImg) certModalImg.src = '';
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
  // 5. Universal Visual Documentation Lightbox Logic (Projects & Experience)
  // ---------------------------------------------------------------------------
  const lightboxModal = document.getElementById('lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxClose = document.getElementById('lightbox-close');

  function openLightbox(src, title) {
    if (!lightboxModal || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxImg.alt = title || 'Visual Documentation Preview';
    if (lightboxTitle) {
      lightboxTitle.textContent = title || '';
    }
    lightboxModal.classList.remove('hidden');
    // Trigger CSS animation
    requestAnimationFrame(() => {
      lightboxModal.classList.add('active');
    });
    document.body.classList.add('overflow-hidden');
  }

  function closeLightbox() {
    if (!lightboxModal) return;
    lightboxModal.classList.remove('active');
    setTimeout(() => {
      lightboxModal.classList.add('hidden');
      if (lightboxImg) lightboxImg.src = '';
      document.body.classList.remove('overflow-hidden');
    }, 200);
  }

  // Attach click listener to all elements with class .lightbox-trigger
  function attachLightboxTriggers() {
    const triggers = document.querySelectorAll('.lightbox-trigger');
    triggers.forEach(trigger => {
      trigger.addEventListener('click', (e) => {
        e.preventDefault();
        const src = trigger.getAttribute('data-lightbox-src') || (trigger.querySelector('img') ? trigger.querySelector('img').src : '');
        const title = trigger.getAttribute('data-lightbox-title') || (trigger.querySelector('img') ? trigger.querySelector('img').alt : '');
        if (src) {
          openLightbox(src, title);
        }
      });
    });
  }

  attachLightboxTriggers();

  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }

  if (lightboxModal) {
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal || e.target.classList.contains('lightbox-backdrop')) {
        closeLightbox();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !lightboxModal.classList.contains('hidden')) {
        closeLightbox();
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

  function hideFormStatus() {
    if (formStatus) formStatus.classList.remove('is-visible');
  }

  function setSubmitting(isBusy) {
    if (!contactSubmit) return;
    contactSubmit.disabled = isBusy;
    contactSubmit.classList.toggle('opacity-70', isBusy);
    if (contactSubmitLabel) {
      contactSubmitLabel.textContent = isBusy ? t('form.sending', 'Mengirim...') : t('form.submit', 'Kirim Pesan');
    }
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

      const payload = Object.fromEntries(new FormData(contactForm).entries());
      delete payload._honey;
      delete payload._next;
      payload._subject = 'Pesan Baru dari Portofolio - Rafa Gyiza Rashieka';
      payload._template = 'table';

      setSubmitting(true);
      setFormStatus('sending', t('form.sending', 'Mengirim pesan...'));

      try {
        const response = await fetch('https://formsubmit.co/ajax/rafarashieka@gmail.com', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload),
        });

        const result = await response.json().catch(() => ({}));
        const ok = response.ok && (result.success === 'true' || result.success === true);

        if (!ok) throw new Error(result.message || 'Request failed');

        contactForm.reset();
        setFormStatus('success', t('form.sent', 'Pesan terkirim. Terima kasih! Saya akan membalas secepatnya.'));
        window.setTimeout(hideFormStatus, 8000);
      } catch (error) {
        setFormStatus('error', t('form.error', 'Pesan gagal terkirim. Silakan coba lagi atau hubungi saya lewat WhatsApp.'));
      } finally {
        setSubmitting(false);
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

  function dismissPreloader() {
    if (preloader) preloader.classList.add('is-done');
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
      preloader.classList.add('is-instant', 'is-done');
    } else if (document.readyState === 'complete') {
      setTimeout(dismissPreloader, 250);
    } else {
      window.addEventListener('load', () => setTimeout(dismissPreloader, 250));
      // Safety net in case the load event never fires
      setTimeout(dismissPreloader, 2000);
    }
  }

  // ---------------------------------------------------------------------------
  // 9. Scroll-driven chrome: sticky nav, progress bar, back-to-top ring
  // ---------------------------------------------------------------------------
  const siteHeader = document.getElementById('site-header');
  const navLinks = document.querySelectorAll('#site-header .nav-link');
  const pageSections = Array.from(document.querySelectorAll('main section[id]'));
  const scrollProgressBar = document.querySelector('#scroll-progress > span');
  const progressRing = document.querySelector('[data-progress-ring]');
  const RING_LENGTH = 2 * Math.PI * 20;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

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
    '#about .glass-card, #skills .glass-card, #skills .marquee, #projects .project-card, #documentation .doc-gallery-item, .section-label'
  ));

  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0, rootMargin: '0px 0px 120px 0px' });

    revealElements.forEach((el, index) => {
      if (el.getBoundingClientRect().top > window.innerHeight) {
        el.classList.add('reveal');
        el.style.transitionDelay = `${(index % 4) * 70}ms`;
        revealObserver.observe(el);
      }
    });

    // Failsafe: nothing stays invisible, whatever happens to the observer
    window.setTimeout(() => {
      revealElements.forEach(el => el.classList.add('is-visible'));
    }, 6000);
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
  }

  langButtons.forEach(btn => {
    btn.addEventListener('click', () => setLanguage(btn.getAttribute('data-lang-btn')));
  });

  syncLangButtons(window.PortfolioI18n ? window.PortfolioI18n.current : 'id');
});
