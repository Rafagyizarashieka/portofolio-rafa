/**
 * ==========================================================================
 * I18N.JS — Bilingual content (Bahasa Indonesia / English)
 * Rafa Gyiza Rashieka Portfolio
 *
 * Indonesian text lives in the markup; this file adds the English layer and
 * can switch back to Indonesian without a page reload.
 * ==========================================================================
 */
(function () {
  'use strict';

  const dict = {
    id: {
      'nav.about': 'Tentang',
      'nav.aboutFull': 'Tentang Saya',
      'nav.skills': 'Keahlian',
      'nav.projects': 'Proyek',
      'nav.experience': 'Pengalaman',
      'nav.docs': 'Dokumentasi',
      'nav.certs': 'Sertifikasi',
      'nav.contact': 'Kontak',
      'nav.contactCta': 'Hubungi Saya',
      'nav.language': 'Bahasa',

      'hero.badge': 'Siap Berkontribusi di Dunia Profesional',
      'hero.lead': 'Merangkai logika sistem, menjaga kualitas aplikasi agar bebas dari bug, dan membangun solusi web yang ramah pengguna. Lulusan',
      'hero.degree': 'S1 Rekayasa Perangkat Lunak • UPI',
      'hero.withGpa': 'dengan',
      'hero.gpaLabel': 'IPK',
      'hero.leadTail': '— siap berkontribusi di dunia profesional.',
      'hero.downloadCv': 'Download CV',
      'hero.whatsapp': 'WhatsApp',
      'hero.discuss': 'Mari Berdiskusi',

      'stats.projects': 'Proyek Digital',
      'stats.experience': 'Pengalaman',
      'stats.certs': 'Sertifikasi',
      'stats.gpa': 'Indeks Prestasi',

      'about.label': 'Tentang Saya • Get to Know Me',
      'about.title': 'Rafa Gyiza Rashieka — Merangkai Logika, Menjaga Kualitas, & Menciptakan Solusi',
      'about.p1': 'Halo lagi! Saya <strong class="text-neutral-900 dark:text-neutral-100 font-semibold">Rafa Gyiza Rashieka</strong>. Perjalanan saya di dunia teknologi bermula dari rasa penasaran yang mendalam: <span class="italic text-neutral-800 dark:text-neutral-200">bagaimana sebuah sistem perangkat lunak dapat dirancang seringkas mungkin, berjalan andal tanpa hambatan, dan benar-benar mempermudah hidup penggunanya?</span>',
      'about.p2': 'Sebagai lulusan baru <strong class="text-neutral-900 dark:text-neutral-100 font-semibold">S1 Rekayasa Perangkat Lunak dari Universitas Pendidikan Indonesia (IPK 3.76)</strong>, saya mendedikasikan ketertarikan saya pada dua spektrum utama: <span class="text-copper-700 dark:text-copper-400 font-medium">Software Quality Assurance (QA Testing)</span> untuk memastikan setiap fungsionalitas berjalan presisi dengan standar <span class="italic">zero-bug</span>, serta <span class="text-copper-700 dark:text-copper-400 font-medium">Full-Stack Web Development</span> dalam mewujudkan arsitektur web yang responsif, intuitif, dan berorientasi pada kebutuhan pengguna.',
      'about.p3': 'Karier akademik saya diperkaya dengan implementasi langsung di lapangan. Saya pernah merasakan dinamika kerja industri melalui program magang di <strong class="text-neutral-900 dark:text-neutral-100 font-semibold">PT PLN (Persero) UP2D Jawa Barat</strong> dan <strong class="text-neutral-900 dark:text-neutral-100 font-semibold">PT Masagi Energi Hijau</strong>, mengasah ketajaman analisis alur sistem sebagai <span class="text-copper-700 dark:text-copper-400 font-medium">System Designer</span> dalam riset platform inovasi edukasi kesehatan <strong class="text-neutral-900 dark:text-neutral-100 font-semibold">(Edu Health)</strong>, hingga memimpin dinamika legislatif kampus sebagai <span class="text-copper-700 dark:text-copper-400 font-medium">Wakil Presiden DPM UPI Kampus di Cibiru</span>.',
      'about.p4': 'Bagi saya, setiap kode dan rancangan arsitektur adalah ruang bertumbuh. Dengan perpaduan kejelian teknis, kepemimpinan yang adaptif, dan semangat belajar tinggi, saya sangat antusias dan siap menantang diri untuk berkontribusi secara nyata di industri teknologi profesional!',
      'about.card1.tag': 'Akademik',
      'about.card1.title': 'S1 RPL UPI (IPK 3.76)',
      'about.card1.desc': 'Lulusan Rekayasa Perangkat Lunak dengan predikat Pujian (Cumlaude), memadukan fondasi algoritma dan rekayasa sistem.',
      'about.card2.tag': 'Magang Industri',
      'about.card2.title': 'PLN & Masagi Energi',
      'about.card2.desc': 'Terjun langsung dalam operasional korporasi di PT PLN UP2D Jabar dan efisiensi sistem PT Masagi Energi Hijau.',
      'about.card3.tag': 'Riset & Inovasi',
      'about.card3.title': 'System Designer',
      'about.card3.desc': 'Merancang kebutuhan arsitektur dan alur interaksi pengguna pada platform riset edukasi kesehatan Edu Health.',
      'about.card4.tag': 'Kepemimpinan',
      'about.card4.title': 'Wapres DPM UPI',
      'about.card4.desc': 'Memimpin parlemen mahasiswa tingkat kampus, mengelola komunikasi publik, diplomasi, dan supervisi lintas divisi.',

      'skills.label': 'Keahlian & Tools',
      'skills.title': 'Kompetensi & Ekosistem Teknologi',
      'skills.lead': 'Kombinasi keahlian teknis (Hard Skills), keterampilan kolaboratif (Soft Skills), dan perangkat modern yang saya gunakan untuk mewujudkan solusi berkualitas.',
      'skills.hard.sub': 'Analisis, Rekayasa & Pengujian',
      'skills.soft.sub': 'Interpersonal & Kepemimpinan',
      'skills.tools.title': 'Tools & Ekosistem',
      'skills.tools.sub': 'Software & Perangkat Kerja',
      'skills.badge.dataScience': 'Sains Data & Python',
      'skills.badge.communication': 'Komunikasi Publik & Kreatif',
      'skills.badge.systemDesign': 'System Design & Project Management',

      'projects.label': 'Featured Projects • Proyek Pilihan',
      'projects.title': 'Karya, Inovasi, & Kontribusi Nyata',
      'projects.lead': 'Kumpulan proyek pilihan yang mencakup otomatisasi skripsi, kecerdasan buatan (NLP), web enterprise, game edukasi AR, serta platform profil organisasi.',

      'exp.label': 'Pengalaman & Rekam Jejak • Experience',
      'exp.title': 'Perjalanan Profesional, Riset, & Kepemimpinan',
      'exp.lead': 'Rekam jejak komprehensif yang memadukan dedikasi dalam riset teknologi, pengalaman magang industri, kepemimpinan legislatif kampus, serta kontribusi pengabdian masyarakat.',
      'exp.tab.all': 'Semua (12)',
      'exp.tab.professional': 'Karier & Riset (3)',
      'exp.tab.organization': 'Organisasi & Kepemimpinan (5)',
      'exp.tab.committee': 'Kepanitiaan & Pengabdian (4)',

      'docs.label': 'Dokumentasi Kegiatan • Documentation Gallery',
      'docs.title': 'Rekam Jejak & Dokumentasi Visual Kegiatan',
      'docs.lead': 'Koleksi dokumentasi visual kegiatan riset dosen UPI, operasional magang industri di PT PLN UP2D, kepemimpinan legislatif kampus, musyawarah mahasiswa, hingga pengabdian masyarakat.',

      'certs.label': 'Sertifikasi & Prestasi • Certifications & Awards',
      'certs.title': 'Sertifikasi Profesional & Rekognisi Prestasi',
      'certs.leadA': 'Koleksi lengkap',
      'certs.leadB': 'sertifikasi kompetensi terverifikasi, lisensi teknis, serta apresiasi kepemimpinan dan penghargaan kegiatan akademik yang telah diraih.',

      'contact.label': 'Mari Terhubung',
      'contact.titleA': 'Mari Bangun Sesuatu',
      'contact.titleB': 'yang Luar Biasa Bersama',
      'contact.lead': 'Apakah Anda seorang rekruter yang mencari <strong class="font-semibold text-white">QA Tester</strong> berorientasi detail, <strong class="font-semibold text-white">Full-Stack Developer</strong> untuk memperkuat arsitektur web modern, atau sekadar ingin bertukar ide? Pintu diskusi saya selalu terbuka.',
      'contact.emailLabel': 'Email',
      'contact.sendEmail': 'Kirim Email',
      'contact.copy': 'Salin',
      'contact.copied': 'Tersalin!',
      'contact.chatNow': 'Chat Sekarang',
      'contact.locationLabel': 'Domisili',
      'contact.location': 'Bandung, Jawa Barat — Indonesia',
      'contact.locationNote': 'Terbuka untuk peluang on-site, hybrid, maupun remote.',
      'contact.statusLabel': 'Status',
      'contact.status': 'Terbuka untuk posisi penuh waktu',

      'form.title': 'Kirim Pesan Langsung',
      'form.lead': 'Isi formulir di bawah ini untuk mengirimkan pesan, tawaran kerja, atau undangan diskusi teknis.',
      'form.success': 'Terima kasih! Pesan Anda sudah terkirim. Saya akan membalas secepatnya melalui email.',
      'form.name': 'Nama Lengkap',
      'form.namePlaceholder': 'Nama lengkap Anda',
      'form.email': 'Alamat Email',
      'form.emailPlaceholder': 'anda@perusahaan.com',
      'form.topic': 'Tujuan Pesan / Peluang',
      'form.opt1': 'Peluang Kerja • QA Tester & Automation',
      'form.opt2': 'Peluang Kerja • Full-Stack Developer',
      'form.opt3': 'Kolaborasi Proyek • Software Development',
      'form.opt4': 'Sapaan & Diskusi Santai',
      'form.message': 'Isi Pesan',
      'form.messagePlaceholder': 'Tuliskan pesan atau detail peluang yang ingin didiskusikan...',
      'form.submit': 'Kirim Pesan',
      'form.sending': 'Mengirim pesan...',
      'form.sent': 'Pesan terkirim. Terima kasih! Saya akan membalas secepatnya.',
      'form.error': 'Pesan gagal terkirim. Silakan coba lagi atau hubungi saya lewat WhatsApp.',
      'form.orDirect': 'Atau langsung hubungi via',

      'cert.credential': 'Kredensial',
      'cert.viewPdf': 'Lihat PDF',
      'cert.verified': 'Terverifikasi',
      'cert.less': 'Tampilkan Lebih Sedikit',
      'cert.all': 'Lihat Semua Sertifikat',

      'footer.tagline': 'QA Tester & Full-Stack Developer. Merangkai logika, menjaga kualitas, dan menciptakan solusi digital yang presisi dan teruji.',
      'footer.nav': 'Navigasi',
      'footer.expertise': 'Keahlian',
      'footer.contact': 'Kontak',
      'footer.rights': '© 2026 Rafa Gyiza Rashieka. Seluruh hak cipta dilindungi.',

      'a11y.skip': 'Lompat ke konten utama',
      'a11y.esc': 'ESC untuk menutup',
      'a11y.theme': 'Ganti mode terang / gelap',
      'a11y.menu': 'Buka menu navigasi',
      'a11y.closePhoto': 'Tutup pratinjau foto',
      'a11y.closeCert': 'Tutup pratinjau sertifikat',
      'a11y.wa': 'Chat WhatsApp dengan Rafa',
      'a11y.email': 'Kirim email ke Rafa',
      'a11y.top': 'Kembali ke atas',
      'meta.title': 'Rafa Gyiza Rashieka | QA Tester & Full-Stack Developer',
      'meta.description': 'Portofolio Rafa Gyiza Rashieka — S1 Software Engineering Graduate (UPI, IPK 3.76), QA Tester & Full-Stack Developer. Spesialis pengujian perangkat lunak, otomatisasi, dan pengembangan web.',
      'docs.itemTitle': 'Dokumentasi Kegiatan',
    },

    en: {
      'nav.about': 'About',
      'nav.aboutFull': 'About Me',
      'nav.skills': 'Skills',
      'nav.projects': 'Projects',
      'nav.experience': 'Experience',
      'nav.docs': 'Documentation',
      'nav.certs': 'Certifications',
      'nav.contact': 'Contact',
      'nav.contactCta': 'Get in Touch',
      'nav.language': 'Language',

      'hero.badge': 'Ready to Contribute in the Professional World',
      'hero.lead': 'Connecting system logic, keeping applications free of bugs, and building user-friendly web solutions. A graduate of',
      'hero.degree': 'Software Engineering • UPI',
      'hero.withGpa': 'with a',
      'hero.gpaLabel': 'GPA',
      'hero.leadTail': '— ready to contribute in the professional world.',
      'hero.downloadCv': 'Download CV',
      'hero.whatsapp': 'WhatsApp',
      'hero.discuss': "Let's Talk",

      'stats.projects': 'Digital Projects',
      'stats.experience': 'Experiences',
      'stats.certs': 'Certifications',
      'stats.gpa': 'Grade Point Average',

      'about.label': 'About Me • Get to Know Me',
      'about.title': 'Rafa Gyiza Rashieka — Engineering Logic, Safeguarding Quality, & Creating Solutions',
      'about.p1': 'Hello again! I am <strong class="text-neutral-900 dark:text-neutral-100 font-semibold">Rafa Gyiza Rashieka</strong>. My journey in technology started with a deep curiosity: <span class="italic text-neutral-800 dark:text-neutral-200">how can a software system be designed as concisely as possible, run reliably without friction, and truly make its users\u2019 lives easier?</span>',
      'about.p2': 'As a recent <strong class="text-neutral-900 dark:text-neutral-100 font-semibold">Software Engineering graduate from Universitas Pendidikan Indonesia (GPA 3.76)</strong>, I dedicate my interest to two main areas: <span class="text-copper-700 dark:text-copper-400 font-medium">Software Quality Assurance (QA Testing)</span>, making sure every feature behaves precisely to a <span class="italic">zero-bug</span> standard, and <span class="text-copper-700 dark:text-copper-400 font-medium">Full-Stack Web Development</span>, building web architectures that are responsive, intuitive, and user-centred.',
      'about.p3': 'My academic journey was enriched by hands-on experience in the field. I have worked through internships at <strong class="text-neutral-900 dark:text-neutral-100 font-semibold">PT PLN (Persero) UP2D Jawa Barat</strong> and <strong class="text-neutral-900 dark:text-neutral-100 font-semibold">PT Masagi Energi Hijau</strong>, sharpening my system analysis as a <span class="text-copper-700 dark:text-copper-400 font-medium">System Designer</span> on the Edu Health research platform, and led campus legislative dynamics as <span class="text-copper-700 dark:text-copper-400 font-medium">Vice President of DPM UPI Cibiru Campus</span>.',
      'about.p4': 'To me, every line of code and every architecture decision is room to grow. Combining technical rigour, adaptive leadership, and a strong learning mindset, I am eager and ready to challenge myself and contribute meaningfully to the professional technology industry.',
      'about.card1.tag': 'Academics',
      'about.card1.title': 'B.Eng. Software Engineering (GPA 3.76)',
      'about.card1.desc': 'Software Engineering graduate with honours (Cumlaude), combining a foundation in algorithms and systems engineering.',
      'about.card2.tag': 'Industry Internship',
      'about.card2.title': 'PLN & Masagi Energi',
      'about.card2.desc': 'Hands-on corporate operations at PT PLN UP2D Jabar and system efficiency work at PT Masagi Energi Hijau.',
      'about.card3.tag': 'Research & Innovation',
      'about.card3.title': 'System Designer',
      'about.card3.desc': 'Designed architecture requirements and user interaction flows for the Edu Health education research platform.',
      'about.card4.tag': 'Leadership',
      'about.card4.title': 'Vice President, DPM UPI',
      'about.card4.desc': 'Led the campus student parliament, managing public communication, diplomacy, and cross-division supervision.',

      'skills.label': 'Skills & Tools',
      'skills.title': 'Competencies & Technology Ecosystem',
      'skills.lead': 'A combination of technical skills (Hard Skills), collaborative abilities (Soft Skills), and the modern tools I use to deliver quality solutions.',
      'skills.hard.sub': 'Analysis, Engineering & Testing',
      'skills.soft.sub': 'Interpersonal & Leadership',
      'skills.tools.title': 'Tools & Ecosystem',
      'skills.tools.sub': 'Software & Work Tools',
      'skills.badge.dataScience': 'Data Science & Python',
      'skills.badge.communication': 'Public Communication & Creativity',
      'skills.badge.systemDesign': 'System Design & Project Management',

      'projects.label': 'Featured Projects • Selected Work',
      'projects.title': 'Work, Innovation, & Real Contribution',
      'projects.lead': 'A selection of projects spanning thesis automation, artificial intelligence (NLP), enterprise web, AR educational games, and organisation profile platforms.',

      'exp.label': 'Experience & Track Record',
      'exp.title': 'Professional, Research, & Leadership Journey',
      'exp.lead': 'A comprehensive track record combining dedication to technology research, industry internship experience, campus legislative leadership, and community service contributions.',
      'exp.tab.all': 'All (12)',
      'exp.tab.professional': 'Career & Research (3)',
      'exp.tab.organization': 'Organisation & Leadership (5)',
      'exp.tab.committee': 'Committee & Service (4)',

      'docs.label': 'Documentation Gallery',
      'docs.title': 'Track Record & Visual Documentation',
      'docs.lead': 'A visual documentation collection covering UPI lecturer research, industry internship operations at PT PLN UP2D, campus legislative leadership, student assemblies, and community service.',

      'certs.label': 'Certifications & Awards',
      'certs.title': 'Professional Certifications & Award Recognition',
      'certs.leadA': 'A complete collection of',
      'certs.leadB': 'verified competency certifications, technical licences, and leadership appreciation and academic activity awards.',

      'contact.label': "Let's Connect",
      'contact.titleA': "Let's Build Something",
      'contact.titleB': 'Extraordinary Together',
      'contact.lead': 'Are you a recruiter looking for a detail-oriented <strong class="font-semibold text-white">QA Tester</strong>, a <strong class="font-semibold text-white">Full-Stack Developer</strong> to strengthen a modern web architecture, or simply someone to exchange ideas with? My door is always open.',
      'contact.emailLabel': 'Email',
      'contact.sendEmail': 'Send Email',
      'contact.copy': 'Copy',
      'contact.copied': 'Copied!',
      'contact.chatNow': 'Chat Now',
      'contact.locationLabel': 'Location',
      'contact.location': 'Bandung, West Java — Indonesia',
      'contact.locationNote': 'Open to on-site, hybrid, and remote opportunities.',
      'contact.statusLabel': 'Status',
      'contact.status': 'Open to full-time positions',

      'form.title': 'Send a Message',
      'form.lead': 'Fill in the form below to send a message, job offer, or invitation for a technical discussion.',
      'form.success': 'Thank you! Your message has been sent. I will reply by email as soon as possible.',
      'form.name': 'Full Name',
      'form.namePlaceholder': 'Your full name',
      'form.email': 'Email Address',
      'form.emailPlaceholder': 'you@company.com',
      'form.topic': 'Message Topic / Opportunity',
      'form.opt1': 'Job Opportunity • QA Tester & Automation',
      'form.opt2': 'Job Opportunity • Full-Stack Developer',
      'form.opt3': 'Project Collaboration • Software Development',
      'form.opt4': 'Greeting & Casual Chat',
      'form.message': 'Message',
      'form.messagePlaceholder': 'Write your message or the details of the opportunity you would like to discuss...',
      'form.submit': 'Send Message',
      'form.sending': 'Sending message...',
      'form.sent': 'Message sent. Thank you! I will reply as soon as possible.',
      'form.error': 'The message could not be sent. Please try again or reach me on WhatsApp.',
      'form.orDirect': 'Or reach me directly via',

      'cert.credential': 'Credential',
      'cert.viewPdf': 'View PDF',
      'cert.verified': 'Verified',
      'cert.less': 'Show Less',
      'cert.all': 'View All Certificates',

      'footer.tagline': 'QA Tester & Full-Stack Developer. Engineering logic, safeguarding quality, and creating digital solutions that are precise and well tested.',
      'footer.nav': 'Navigation',
      'footer.expertise': 'Expertise',
      'footer.contact': 'Contact',
      'footer.rights': '© 2026 Rafa Gyiza Rashieka. All rights reserved.',

      'a11y.skip': 'Skip to main content',
      'a11y.esc': 'ESC to close',
      'a11y.theme': 'Toggle light / dark mode',
      'a11y.menu': 'Open navigation menu',
      'a11y.closePhoto': 'Close photo preview',
      'a11y.closeCert': 'Close certificate preview',
      'a11y.wa': 'Chat with Rafa on WhatsApp',
      'a11y.email': 'Send an email to Rafa',
      'a11y.top': 'Back to top',
      'meta.title': 'Rafa Gyiza Rashieka | QA Tester & Full-Stack Developer',
      'meta.description': 'Rafa Gyiza Rashieka\u2019s portfolio — Software Engineering graduate (UPI, GPA 3.76), QA Tester & Full-Stack Developer. Specialising in software testing, automation, and web development.',
      'docs.itemTitle': 'Activity Documentation',
    },
  };

  const projects = {
    en: [
      {
        category: 'Thesis • Extension',
        title: 'Live Chat Scraper (Thesis Extension Project)',
        role: 'Role: Developer / Full-Stack',
        desc: 'An automation system that scrapes live chat data from streaming platforms in real time for digital data collection and analysis.',
        tags: ['Browser Extension', 'Real-time Scraping', 'Automation Tool', 'Data Collection'],
      },
      {
        category: 'Thesis • AI & NLP',
        title: 'Abusive Comment Detection (Thesis Extension Project)',
        role: 'Role: Machine Learning / Backend Developer',
        desc: 'A classification and detection system for abusive or toxic comments using Natural Language Processing (NLP) to automate text content moderation.',
        tags: ['Machine Learning', 'NLP (Natural Language)', 'Python', 'Text Classification'],
      },
      {
        category: 'Company Profile & Sales',
        title: 'Web Profile for PT Masagi Energi Hijau',
        role: 'Role: Web Developer Intern',
        desc: 'A company profile website for PT Masagi Energi Hijau featuring the company profile, an online sales platform (coconut & machinery), waste management, and an integrated research journal upload feature.',
        tags: ['HTML5 & CSS3', 'JavaScript', 'PHP', 'E-Commerce System'],
      },
      {
        category: 'Interactive Media',
        title: 'SineFlix Film Profile Website',
        role: 'Role: Full-Stack Developer',
        desc: 'An interactive film profile website with a movie catalogue, trailer playback, rating system, and user review comment section.',
        tags: ['JavaScript', 'Full-Stack Web', 'Tailwind CSS', 'Movie API'],
      },
      {
        category: 'AR Game & Edu',
        title: 'Digestify — AR Educational Game',
        role: 'Role: Content Developer, PR & Tester',
        desc: 'An Augmented Reality (AR) educational game that helps primary school children learn about the human digestive system interactively.',
        tags: ['Augmented Reality (AR)', 'Unity', 'QA Testing', 'Content Strategy'],
      },
      {
        category: 'Humanitarian & Non-Profit',
        title: 'Web Profile for KSR (Volunteer Corps)',
        role: 'Role: Full-Stack Developer and Testing',
        desc: 'A dynamic web profile for KSR focused on the organisation\u2019s mission, news updates, donation management, and first-aid emergency procedure guidance.',
        tags: ['Full-Stack Web', 'Software Testing', 'Donation Management', 'First Aid SOP'],
      },
      {
        category: 'Enterprise Web App',
        title: 'Centralised Vehicle and Equipment Data Management — PLN UP2D Jabar',
        role: 'Role: Developer / System Management',
        desc: 'A centralised web application that digitises and simplifies vehicle and operational equipment data management at PLN.',
        tags: ['PHP', 'MySQL', 'Enterprise System', 'Data Management'],
      },
    ],
  };

  const experience = {
    en: [
      {
        title: 'System Designer & Project Administrator',
        date: 'March 2026 – September 2026',
        org: 'UPI Lecturer Research (Edu Health)',
        tag: 'System Research & Development',
        bullets: [
          'Designed application flows, system logic architecture, and comprehensive technical documentation for the Edu Health platform (puberty and mental health education media for upper-primary students).',
          'Managed research administrative requirements, scheduled functional testing of the interactive learning web app, and coordinated the UPI lecturer research team.',
        ],
      },
      {
        title: 'Maintenance System Intern',
        date: 'August 2025 – December 2025',
        org: 'PT PLN (Persero) UP2D West Java',
        tag: 'Industry Internship',
        bullets: [
          'Developed a professional company profile website to strengthen the company\u2019s digital presence and operational transparency.',
          'Supported system reliability monitoring and maintenance to keep daily operations of substation equipment and inventory running smoothly.',
          'Prepared systematic technical documentation to support system maintenance workflows.',
        ],
      },
      {
        title: 'Vice President / Secretary',
        date: 'March 2025 – January 2026',
        org: 'Student Representative Council (DPM) UPI Cibiru Campus',
        tag: 'Campus Legislative Leadership',
        bullets: [
          'Led and managed daily administrative and operational duties within the highest regional-level campus legislative body.',
          'Coordinated internal communication across commissions, chaired strategic leadership meetings, and supervised student programme delivery for effectiveness and accountability.',
        ],
      },
      {
        title: 'Web Developer Intern',
        date: 'February 2025 – June 2025',
        org: 'PT Masagi Energi Hijau',
        tag: 'Industry Internship',
        bullets: [
          'Designed and developed a comprehensive, modern, and user-friendly company profile website.',
          'Managed an integrated online sales platform for coconut products and agro-industrial machinery (e-commerce).',
          'Handled waste management processes and integrated a structured research journal upload feature.',
        ],
      },
      {
        title: 'Secretary, Student Representative Council (DPM)',
        date: 'March 2025 – October 2025',
        org: 'UPI Cibiru Campus',
        tag: 'Institutional Administration',
        bullets: [
          'Took full responsibility for administrative duties, official correspondence, and daily operations within the council.',
          'Managed internal institutional communication and coordinated regular student representative council meetings effectively.',
        ],
      },
      {
        title: 'Project Manager',
        date: 'August 2024 – November 2024',
        org: 'Legislative Fair 2024',
        tag: 'Committee & Event Management',
        bullets: [
          'Led planning, cross-division team coordination, and execution of the large-scale Legislative Fair 2024 seminar.',
          'Helped students understand the legislative process in depth by presenting speakers from the Bandung City Government.',
        ],
      },
      {
        title: 'Head, Legislative Body of HIMARPL',
        date: 'March 2024 – December 2025',
        org: 'Software Engineering Student Association (HIMARPL)',
        tag: 'Association Legislative Body',
        bullets: [
          'Developed internal regulations, drafted organisational legal policy, and led student initiatives under HIMARPL.',
        ],
      },
      {
        title: 'Speaker',
        date: 'October 2024',
        org: 'RPL 2024 Student Orientation — Mokaku',
        tag: 'Speaker & Education',
        bullets: [
          'Delivered a public lecture on parliamentary sessions, meeting procedure dynamics, and the university legislative process to new Software Engineering students.',
        ],
      },
      {
        title: 'Mentor',
        date: '2024',
        org: 'MABIMRPL (Software Engineering Student Orientation)',
        tag: 'Mentorship & Coaching',
        bullets: [
          'Acted as a mentor for new Software Engineering students, guiding and supporting their academic, cultural, and organisational adaptation.',
        ],
      },
      {
        title: 'Supervisor',
        date: '2024',
        org: 'Community Service Programme (PkM)',
        tag: 'Community Service',
        bullets: [
          'Took part in community service as a supervisor, ensuring the smooth, safe, and orderly running of all institutional service programmes.',
        ],
      },
      {
        title: 'Staff, Student Representative Council Commission',
        date: 'April 2024 – January 2025',
        org: 'Student Representative Council (DPM) UPI Cibiru Campus',
        tag: 'DPM Oversight Commission',
        bullets: [
          'Oversaw the execution of Student Executive Board (BEM) work programmes and ensured transparency and accountability of institutional activities.',
        ],
      },
      {
        title: 'Staff, HIMARPL Commission',
        date: 'March 2023 – December 2023',
        org: 'Software Engineering Student Association (HIMARPL)',
        tag: 'Association Oversight Commission',
        bullets: [
          'Monitored the work programmes of the association\u2019s executive board and supported effective, on-target programme implementation.',
        ],
      },
    ],
  };

  const certTabLabels = {
    id: { All: 'All', Awards: 'Awards', IBM: 'IBM', Coursera: 'Coursera', Pelatihan: 'Pelatihan', TOEFL: 'TOEFL' },
    en: { All: 'All', Awards: 'Awards', IBM: 'IBM', Coursera: 'Coursera', Pelatihan: 'Training', TOEFL: 'TOEFL' },
  };

  let current = 'id';

  function t(key, fallback) {
    const value = dict[current] && dict[current][key];
    if (value !== undefined) return value;
    return fallback !== undefined ? fallback : key;
  }

  function applyStaticText() {
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const value = dict[current][key];
      if (value !== undefined) el.textContent = value;
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      const value = dict[current][key];
      if (value !== undefined) el.innerHTML = value;
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      const value = dict[current][key];
      if (value !== undefined) el.setAttribute('placeholder', value);
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      const value = dict[current][key];
      if (value !== undefined) el.setAttribute('aria-label', value);
    });
  }

  const snapshots = { projects: [], experience: [] };

  function captureSnapshots() {
    document.querySelectorAll('#projects .project-card').forEach((card) => {
      const category = card.querySelector('span.rounded-full');
      const title = card.querySelector('h3');
      const role = card.querySelector('div.inline-flex.items-start');
      const desc = card.querySelector('p.text-xs');
      const tags = card.querySelectorAll('div.flex.flex-wrap > span');

      snapshots.projects.push({
        category: category ? category.textContent.trim() : '',
        title: title ? title.textContent.trim() : '',
        role: role ? role.textContent.replace(/\s+/g, ' ').trim() : '',
        desc: desc ? desc.textContent.replace(/\s+/g, ' ').trim() : '',
        tags: Array.from(tags).map(el => el.textContent.trim()),
      });
    });

    document.querySelectorAll('#experience .timeline-item').forEach((item) => {
      const title = item.querySelector('h3');
      if (!title) return;
      const header = title.parentElement;
      const dateEl = header ? header.querySelector('span.rounded-full') : null;
      const metaRow = header ? header.nextElementSibling : null;
      const orgEl = metaRow ? metaRow.querySelector('div span') : null;
      const tagEl = metaRow ? metaRow.querySelector('span[class*="bg-copper-50"]') : null;
      const bullets = item.querySelectorAll('ul > li > span:last-child');

      snapshots.experience.push({
        title: title.textContent.trim(),
        date: dateEl ? dateEl.textContent.trim() : '',
        org: orgEl ? orgEl.textContent.replace(/\s+/g, ' ').trim() : '',
        tag: tagEl ? tagEl.textContent.trim() : '',
        bullets: Array.from(bullets).map(el => el.textContent.replace(/\s+/g, ' ').trim()),
      });
    });
  }

  function applyProjects() {
    const cards = document.querySelectorAll('#projects .project-card');
    if (!cards.length) return;

    cards.forEach((card, index) => {
      const data = current === 'en' ? (projects.en || [])[index] : snapshots.projects[index];
      if (!data) return;

      const category = card.querySelector('span.rounded-full');
      if (category) category.textContent = data.category;

      const title = card.querySelector('h3');
      if (title) title.textContent = data.title;

      const role = card.querySelector('div.inline-flex.items-start');
      if (role) {
        role.innerHTML = `<span class="mt-[0.4rem] w-1.5 h-1.5 shrink-0 rounded-full bg-copper-500"></span>${data.role}`;
      }

      const desc = card.querySelector('p.text-xs');
      if (desc) desc.textContent = data.desc;

      const tagEls = card.querySelectorAll('div.flex.flex-wrap > span');
      const tags = data.tags || [];
      tagEls.forEach((el, i) => {
        if (tags[i]) el.textContent = tags[i];
      });
    });
  }

  function applyExperience() {
    const items = document.querySelectorAll('#experience .timeline-item');
    if (!items.length) return;

    items.forEach((item, index) => {
      const data = current === 'en' ? (experience.en || [])[index] : snapshots.experience[index];
      if (!data) return;

      const title = item.querySelector('h3');
      if (!title) return;

      title.textContent = data.title;

      const header = title.parentElement;
      const dateEl = header ? header.querySelector('span.rounded-full') : null;
      if (dateEl) dateEl.textContent = data.date;

      const metaRow = header ? header.nextElementSibling : null;
      if (metaRow) {
        const orgEl = metaRow.querySelector('div span');
        if (orgEl) orgEl.textContent = data.org;

        const tagEl = metaRow.querySelector('span[class*="bg-copper-50"]');
        if (tagEl) tagEl.textContent = data.tag;
      }

      const bullets = item.querySelectorAll('ul > li > span:last-child');
      bullets.forEach((el, i) => {
        if (data.bullets[i]) el.textContent = data.bullets[i];
      });
    });
  }

  function applyDocsTitles() {
    const label = dict[current]['docs.itemTitle'];
    document.querySelectorAll('#documentation .doc-gallery-item').forEach((item, index) => {
      item.setAttribute('data-lightbox-title', `${label} ${index + 1}`);
    });
  }

  function applyCertTabs() {
    const labels = certTabLabels[current];
    document.querySelectorAll('.cert-tab-btn').forEach((btn) => {
      const filter = btn.getAttribute('data-cert-filter');
      if (labels[filter]) btn.textContent = labels[filter];
    });
  }

  function applyMeta() {
    document.title = dict[current]['meta.title'];
    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute('content', dict[current]['meta.description']);
  }

  function applyWhatsApp() {
    const message = current === 'en'
      ? 'Hi Rafa, I came across your portfolio and would like to talk.'
      : 'Halo Rafa, saya melihat portofolio Anda dan ingin berdiskusi.';
    const url = `https://wa.me/6289650272508?text=${encodeURIComponent(message)}`;
    document.querySelectorAll('a[href*="wa.me/6289650272508"]').forEach((a) => {
      a.setAttribute('href', url);
    });
  }

  function apply(lang) {
    if (lang !== 'en' && lang !== 'id') lang = 'id';
    current = lang;

    document.documentElement.setAttribute('lang', lang);
    try { localStorage.setItem('lang', lang); } catch (err) { /* storage blocked */ }

    applyStaticText();
    applyProjects();
    applyExperience();
    applyDocsTitles();
    applyCertTabs();
    applyWhatsApp();
    applyMeta();

    if (typeof window.__rerenderCerts === 'function') window.__rerenderCerts();
  }

  function initialLanguage() {
    try {
      const saved = localStorage.getItem('lang');
      if (saved === 'en' || saved === 'id') return saved;
    } catch (err) { /* storage blocked */ }

    const browserLang = (navigator.language || 'id').toLowerCase();
    return browserLang.startsWith('id') ? 'id' : 'en';
  }

  captureSnapshots();

  window.PortfolioI18n = {
    apply,
    t,
    get current() { return current; },
    dict,
  };

  // Apply immediately so there is no flash of the wrong language.
  apply(initialLanguage());
})();
