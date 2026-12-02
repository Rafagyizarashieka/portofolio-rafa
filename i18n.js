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
      'hero.viewCv': 'Lihat CV',
      'hero.whatsapp': 'WhatsApp',
      'hero.discuss': 'Mari Berdiskusi',
      'hero.now.testing': 'Sedang menguji',
      'hero.now.building': 'Sedang membangun',
      'hero.now.1': 'test case untuk alur registrasi pengguna',
      'hero.now.2': 'antarmuka web dengan Laravel dan Tailwind',
      'hero.now.3': 'endpoint REST API dengan Postman',
      'hero.now.4': 'skrip otomasi dengan Selenium',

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
      'projects.caseStudy': 'Studi Kasus',
      'projects.filter.all': 'Semua',
      'projects.filter.thesis': 'Skripsi & Riset',
      'projects.filter.web': 'Web & Enterprise',
      'projects.filter.game': 'Game & Edukasi',

      'projectModal.challenge': 'Tantangan',
      'projectModal.approach': 'Pendekatan',
      'projectModal.result': 'Hasil',
      'projectModal.viewDoc': 'Lihat Dokumen',
      'projectModal.watchDemo': 'Tonton Demo',
      'projectModal.seeGallery': 'Lihat di Dokumentasi',
      'projectModal.discuss': 'Diskusikan Proyek Ini',

      'exp.label': 'Pengalaman & Rekam Jejak • Experience',
      'exp.title': 'Perjalanan Profesional, Riset, & Kepemimpinan',
      'exp.lead': 'Rekam jejak komprehensif yang memadukan dedikasi dalam riset teknologi, pengalaman magang industri, kepemimpinan legislatif kampus, serta kontribusi pengabdian masyarakat.',
      'exp.tab.all': 'Semua (12)',
      'exp.tab.professional': 'Karier & Riset (3)',
      'exp.tab.organization': 'Organisasi & Kepemimpinan (5)',
      'exp.tab.committee': 'Kepanitiaan & Pengabdian (4)',

      'docs.label': 'Dokumentasi & Proyek • Documentation Gallery',
      'docs.title': 'Rekam Jejak & Dokumentasi Visual',
      'docs.lead': 'Koleksi dokumentasi visual kegiatan riset dosen UPI, operasional magang industri di PT PLN UP2D, kepemimpinan legislatif kampus, musyawarah mahasiswa, hingga pengabdian masyarakat — lengkap dengan tangkapan layar proyek yang telah dikerjakan.',
      'docs.tab.all': 'Semua',
      'docs.tab.activity': 'Kegiatan',
      'docs.tab.project': 'Proyek',
      'docs.showAll': 'Lihat Semua Dokumentasi',
      'docs.showLess': 'Tampilkan Lebih Sedikit',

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
      'form.errName': 'Mohon isi nama lengkap Anda.',
      'form.errEmail': 'Masukkan alamat email yang valid.',
      'form.errMessage': 'Tuliskan pesan Anda (minimal 10 karakter).',
      'form.waSend': 'Kirim lewat WhatsApp',
      'form.fallback': 'Email belum bisa terkirim. Isi pesan Anda sudah saya siapkan di WhatsApp — tinggal tekan kirim.',
      'form.notActivated': 'Layanan email sedang disiapkan. Silakan gunakan WhatsApp di bawah ini, pesan Anda tidak akan hilang.',
      'cmd.placeholder': 'Cari halaman, proyek, atau sertifikat...',
      'cmd.empty': 'Tidak ada hasil. Coba kata kunci lain.',
      'cmd.navigate': 'navigasi',
      'cmd.open': 'buka',
      'cmd.close': 'tutup',
      'cmd.cv': 'Lihat CV',
      'cmd.group.section': 'Bagian',
      'cmd.group.project': 'Proyek',
      'cmd.group.cert': 'Sertifikat',
      'cmd.group.link': 'Tautan',
      'hero.available': 'Tersedia untuk peluang baru',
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
      'a11y.closeProject': 'Tutup studi kasus proyek',
      'a11y.prevPhoto': 'Foto sebelumnya',
      'a11y.nextPhoto': 'Foto berikutnya',
      'a11y.wa': 'Chat WhatsApp dengan Rafa',
      'a11y.email': 'Kirim email ke Rafa',
      'a11y.top': 'Kembali ke atas',
      'a11y.search': 'Buka pencarian cepat',
      'a11y.localTime': 'Waktu lokal Bandung',
      'a11y.motion': 'Jeda animasi latar',
      'a11y.motionOff': 'Animasi latar dijeda. Klik untuk mengaktifkan.',
      'a11y.motionOn': 'Animasi latar aktif. Klik untuk menjeda.',
      'meta.title': 'Rafa Gyiza Rashieka | QA Tester & Full-Stack Developer',
      'meta.description': 'Portofolio Rafa Gyiza Rashieka — S1 Software Engineering Graduate (UPI, IPK 3.76), QA Tester & Full-Stack Developer. Spesialis pengujian perangkat lunak, otomatisasi, dan pengembangan web.',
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
      'hero.viewCv': 'View CV',
      'hero.whatsapp': 'WhatsApp',
      'hero.discuss': "Let's Talk",
      'hero.now.testing': 'Testing',
      'hero.now.building': 'Building',
      'hero.now.1': 'test cases for the user sign-up flow',
      'hero.now.2': 'web interfaces with Laravel and Tailwind',
      'hero.now.3': 'REST API endpoints with Postman',
      'hero.now.4': 'automation scripts with Selenium',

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
      'projects.caseStudy': 'Case Study',
      'projects.filter.all': 'All',
      'projects.filter.thesis': 'Thesis & Research',
      'projects.filter.web': 'Web & Enterprise',
      'projects.filter.game': 'Game & Education',

      'projectModal.challenge': 'Challenge',
      'projectModal.approach': 'Approach',
      'projectModal.result': 'Result',
      'projectModal.viewDoc': 'View Document',
      'projectModal.watchDemo': 'Watch Demo',
      'projectModal.seeGallery': 'View in Documentation',
      'projectModal.discuss': 'Discuss This Project',

      'exp.label': 'Experience & Track Record',
      'exp.title': 'Professional, Research, & Leadership Journey',
      'exp.lead': 'A comprehensive track record combining dedication to technology research, industry internship experience, campus legislative leadership, and community service contributions.',
      'exp.tab.all': 'All (12)',
      'exp.tab.professional': 'Career & Research (3)',
      'exp.tab.organization': 'Organisation & Leadership (5)',
      'exp.tab.committee': 'Committee & Service (4)',

      'docs.label': 'Documentation & Projects',
      'docs.title': 'Track Record & Visual Documentation',
      'docs.lead': 'A visual documentation collection covering UPI lecturer research, industry internship operations at PT PLN UP2D, campus legislative leadership, student assemblies, and community service — plus screenshots of the projects I have built.',
      'docs.tab.all': 'All',
      'docs.tab.activity': 'Activities',
      'docs.tab.project': 'Projects',
      'docs.showAll': 'View All Documentation',
      'docs.showLess': 'Show Less',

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
      'form.errName': 'Please enter your full name.',
      'form.errEmail': 'Please enter a valid email address.',
      'form.errMessage': 'Please write your message (at least 10 characters).',
      'form.waSend': 'Send via WhatsApp',
      'form.fallback': 'Email delivery is unavailable right now. Your message is ready in WhatsApp — just hit send.',
      'form.notActivated': 'The email service is still being set up. Please use WhatsApp below, your message will not be lost.',
      'cmd.placeholder': 'Search pages, projects, or certificates...',
      'cmd.empty': 'No results. Try another keyword.',
      'cmd.navigate': 'navigate',
      'cmd.open': 'open',
      'cmd.close': 'close',
      'cmd.cv': 'View CV',
      'cmd.group.section': 'Sections',
      'cmd.group.project': 'Projects',
      'cmd.group.cert': 'Certificates',
      'cmd.group.link': 'Links',
      'hero.available': 'Available for new opportunities',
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
      'a11y.closeProject': 'Close project case study',
      'a11y.prevPhoto': 'Previous photo',
      'a11y.nextPhoto': 'Next photo',
      'a11y.wa': 'Chat with Rafa on WhatsApp',
      'a11y.email': 'Send an email to Rafa',
      'a11y.top': 'Back to top',
      'a11y.search': 'Open quick search',
      'a11y.localTime': 'Bandung local time',
      'a11y.motion': 'Pause background animation',
      'a11y.motionOff': 'Background animation paused. Click to enable.',
      'a11y.motionOn': 'Background animation running. Click to pause.',
      'meta.title': 'Rafa Gyiza Rashieka | QA Tester & Full-Stack Developer',
      'meta.description': 'Rafa Gyiza Rashieka\u2019s portfolio — Software Engineering graduate (UPI, GPA 3.76), QA Tester & Full-Stack Developer. Specialising in software testing, automation, and web development.',
    },
  };

  // ---------------------------------------------------------------------------
  // Project case-study copy, keyed by the card's data-project-id.
  // ---------------------------------------------------------------------------
  const projectDetails = {
    'live-chat-scraper': {
      id: {
        category: 'Skripsi • Extension',
        role: 'Developer / Full-Stack',
        summary: 'Sistem otomatisasi untuk mengambil data live chat dari platform streaming secara real-time, guna pengumpulan dan analisis data digital.',
        challenge: 'Live chat bergerak cepat dan terus bertambah, sementara data harus direkam tanpa mengganggu performa halaman streaming.',
        approach: 'Ekstensi browser memantau aliran chat, mencatat pesan beserta metadatanya, lalu meneruskannya ke panel monitoring untuk diolah.',
        result: 'Panel ekstensi menampilkan total pesan dan durasi sesi secara langsung, dengan kontrol untuk memulai scraping penuh maupun parsial.',
        tags: ['Browser Extension', 'Real-time Scraping', 'Automation Tool', 'Data Collection'],
      },
      en: {
        category: 'Thesis • Extension',
        role: 'Developer / Full-Stack',
        summary: 'An automation system that captures live chat data from streaming platforms in real time for digital data collection and analysis.',
        challenge: 'Live chat moves fast and keeps growing, while the data has to be captured without slowing down the streaming page itself.',
        approach: 'A browser extension watches the chat stream, records messages with their metadata, and forwards them to a monitoring panel for processing.',
        result: 'The extension panel shows total messages and session duration live, with controls to start either a full or partial scrape.',
        tags: ['Browser Extension', 'Real-time Scraping', 'Automation Tool', 'Data Collection'],
      },
    },
    'abusive-comment-detection': {
      id: {
        category: 'Skripsi • AI & NLP',
        role: 'Machine Learning / Backend Developer',
        summary: 'Sistem klasifikasi dan deteksi komentar abusif/toksik dengan pendekatan Natural Language Processing (NLP) untuk otomatisasi moderasi konten teks.',
        challenge: 'Volume komentar yang tinggi membuat moderasi manual lambat dan tidak konsisten, terutama pada percakapan langsung.',
        approach: 'Pipeline NLP melakukan praproses teks, lalu model klasifikasi menandai komentar yang terindikasi abusif sebelum disajikan di dashboard.',
        result: 'Komentar terklasifikasi tampil pada dashboard pemantauan real-time sehingga moderator dapat menindaklanjuti lebih cepat.',
        tags: ['Machine Learning', 'NLP (Natural Language)', 'Python', 'Text Classification'],
      },
      en: {
        category: 'Thesis • AI & NLP',
        role: 'Machine Learning / Backend Developer',
        summary: 'A classification and detection system for abusive or toxic comments using Natural Language Processing (NLP) to automate text content moderation.',
        challenge: 'High comment volume makes manual moderation slow and inconsistent, especially in live conversations.',
        approach: 'An NLP pipeline preprocesses the text, then a classification model flags comments that look abusive before they reach the dashboard.',
        result: 'Classified comments appear on a real-time monitoring dashboard so moderators can act on them faster.',
        tags: ['Machine Learning', 'NLP (Natural Language)', 'Python', 'Text Classification'],
      },
    },
    'masagi-energi-hijau': {
      id: {
        category: 'Company Profile & Sales',
        role: 'Web Developer Intern',
        summary: 'Website company profile PT Masagi Energi Hijau yang memuat profil perusahaan, penjualan online (kelapa & mesin), manajemen limbah, serta unggah jurnal riset.',
        challenge: 'Informasi perusahaan, katalog produk, program limbah, dan publikasi riset tersebar dan belum punya satu kanal digital yang utuh.',
        approach: 'Membangun situs terpadu dengan halaman profil, modul e-commerce untuk kelapa dan mesin, bagian manajemen limbah, serta fitur unggah jurnal.',
        result: 'Seluruh informasi dan kanal penjualan perusahaan terpusat dalam satu situs yang dapat diperbarui sendiri oleh tim.',
        tags: ['HTML5 & CSS3', 'JavaScript', 'PHP', 'E-Commerce System'],
      },
      en: {
        category: 'Company Profile & Sales',
        role: 'Web Developer Intern',
        summary: 'A company profile website for PT Masagi Energi Hijau covering the company profile, online sales (coconut & machinery), waste management, and research journal uploads.',
        challenge: 'Company information, the product catalogue, the waste programme, and research publications were scattered with no single digital home.',
        approach: 'Built one integrated site with a profile section, an e-commerce module for coconut and machinery, a waste-management section, and a journal upload feature.',
        result: 'All company information and sales channels now live in a single site the team can update on its own.',
        tags: ['HTML5 & CSS3', 'JavaScript', 'PHP', 'E-Commerce System'],
      },
    },
    'sineflix': {
      id: {
        category: 'Interactive Media',
        role: 'Full-Stack Developer',
        summary: 'Website profil film interaktif dengan katalog film, pemutaran trailer, sistem rating, dan kolom ulasan pengguna.',
        challenge: 'Katalog film perlu terasa hidup dan mudah dijelajahi tanpa membuat halaman berat saat memuat banyak poster dan trailer.',
        approach: 'Membangun antarmuka katalog dengan pemuatan bertahap, pemutar trailer, serta penyimpanan rating dan ulasan pengguna.',
        result: 'Pengunjung dapat menelusuri katalog, menonton trailer, dan meninggalkan rating maupun ulasan dalam satu alur.',
        tags: ['JavaScript', 'Full-Stack Web', 'Tailwind CSS', 'Movie API'],
      },
      en: {
        category: 'Interactive Media',
        role: 'Full-Stack Developer',
        summary: 'An interactive film profile website with a movie catalogue, trailer playback, a rating system, and user reviews.',
        challenge: 'The catalogue had to feel alive and easy to browse without becoming heavy when loading many posters and trailers.',
        approach: 'Built a catalogue interface with incremental loading, a trailer player, and storage for user ratings and reviews.',
        result: 'Visitors can browse the catalogue, watch trailers, and leave ratings and reviews in a single flow.',
        tags: ['JavaScript', 'Full-Stack Web', 'Tailwind CSS', 'Movie API'],
      },
    },
    'digestify': {
      id: {
        category: 'AR Game & Edu',
        role: 'Content Developer, PR & Tester',
        summary: 'Game edukasi berbasis Augmented Reality (AR) untuk membantu siswa sekolah dasar mempelajari sistem pencernaan manusia secara interaktif.',
        challenge: 'Materi sistem pencernaan mudah terasa abstrak bagi siswa SD, sehingga dibutuhkan media yang bisa dilihat dan dimainkan langsung.',
        approach: 'Mengemas materi menjadi alur permainan AR, menyusun konten edukasi, lalu menguji fungsionalitas dan alur belajar bersama tim.',
        result: 'Siswa dapat mengenal organ pencernaan lewat objek AR dan permainan, dengan konten yang sudah melalui pengujian internal.',
        tags: ['Augmented Reality (AR)', 'Unity', 'QA Testing', 'Content Strategy'],
      },
      en: {
        category: 'AR Game & Edu',
        role: 'Content Developer, PR & Tester',
        summary: 'An Augmented Reality (AR) educational game that helps primary school children learn the human digestive system interactively.',
        challenge: 'Digestive-system material is abstract for primary students, so it needed a medium they could see and play with directly.',
        approach: 'Turned the material into an AR gameplay flow, wrote the educational content, then tested functionality and the learning flow with the team.',
        result: 'Students explore digestive organs through AR objects and gameplay, with content that passed internal testing.',
        tags: ['Augmented Reality (AR)', 'Unity', 'QA Testing', 'Content Strategy'],
      },
    },
    'ksr-profile': {
      id: {
        category: 'Humanitarian & Non-Profit',
        role: 'Full-Stack Developer and Testing',
        summary: 'Profil web dinamis untuk KSR yang berfokus pada misi organisasi, pembaruan berita, manajemen donasi, serta panduan prosedur darurat pertolongan pertama.',
        challenge: 'Organisasi relawan butuh kanal informasi yang cepat diperbarui dan aman untuk menerima donasi, sekaligus mudah dipakai pengurus non-teknis.',
        approach: 'Membangun profil web dinamis dengan modul berita, alur donasi, dan halaman SOP pertolongan pertama, lalu menguji alur utamanya.',
        result: 'Pengurus dapat memperbarui berita dan informasi donasi sendiri, sementara pengunjung mendapat panduan pertolongan pertama yang ringkas.',
        tags: ['Full-Stack Web', 'Software Testing', 'Donation Management', 'First Aid SOP'],
      },
      en: {
        category: 'Humanitarian & Non-Profit',
        role: 'Full-Stack Developer and Testing',
        summary: 'A dynamic web profile for KSR covering the organisation\u2019s mission, news updates, donation management, and first-aid emergency guidance.',
        challenge: 'A volunteer organisation needs an information channel that is quick to update and safe for donations, yet easy for non-technical officers to run.',
        approach: 'Built a dynamic profile with a news module, a donation flow, and a first-aid SOP page, then tested the main user journeys.',
        result: 'Officers can update news and donation information themselves, while visitors get concise first-aid guidance.',
        tags: ['Full-Stack Web', 'Software Testing', 'Donation Management', 'First Aid SOP'],
      },
    },
    'pln-up2d': {
      id: {
        category: 'Enterprise Web App',
        role: 'Developer / System Management',
        summary: 'Aplikasi web terpusat untuk mendigitalisasi dan menyederhanakan manajemen data kendaraan serta peralatan operasional PLN.',
        challenge: 'Pencatatan kendaraan dan peralatan masih tersebar, sehingga sulit ditelusuri dan rawan data ganda.',
        approach: 'Membangun basis data terpusat dengan antarmuka CRUD, pencarian, dan pengelompokan aset berdasarkan unit operasional.',
        result: 'Data kendaraan dan peralatan tercatat pada satu sistem, memudahkan penelusuran dan pembaruan oleh tim operasional.',
        tags: ['PHP', 'MySQL', 'Enterprise System', 'Data Management'],
      },
      en: {
        category: 'Enterprise Web App',
        role: 'Developer / System Management',
        summary: 'A centralised web application that digitises and simplifies vehicle and operational equipment data management at PLN.',
        challenge: 'Vehicle and equipment records were scattered, hard to trace, and prone to duplication.',
        approach: 'Built a central database with a CRUD interface, search, and asset grouping by operational unit.',
        result: 'Vehicle and equipment data now lives in one system, making it easier for the operations team to trace and update records.',
        tags: ['PHP', 'MySQL', 'Enterprise System', 'Data Management'],
      },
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

  // ---------------------------------------------------------------------------
  // Contact number — one place to change it.
  // `waMeHost` uses the international format without "+" (required by wa.me).
  // ---------------------------------------------------------------------------
  const WA_ME_HOST = 'wa.me/6281336096291';
  const PHONE_DISPLAY = '+62 813-3609-6291';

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

  // The documentation gallery is rendered by script.js from its own data array,
  // so switching language re-renders it instead of patching titles one by one.
  function applyDocsGallery() {
    if (typeof window.__renderDocs === 'function') window.__renderDocs();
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
    // Single source of truth for the WhatsApp number (international format, no "+").
    // Selector stays generic so changing the number above is enough.
    const url = `https://${WA_ME_HOST}?text=${encodeURIComponent(message)}`;
    document.querySelectorAll('a[href*="wa.me/"]').forEach((a) => {
      a.setAttribute('href', url);
    });

    // Keep the visible phone label in sync with the link target
    document.querySelectorAll('[data-phone-label]').forEach((el) => {
      el.textContent = PHONE_DISPLAY;
    });

    // Expose the number so other scripts (contact fallback) reuse the same value
    window.__PORTFOLIO_WA_NUMBER = WA_ME_HOST.replace('wa.me/', '');
  }

  function apply(lang) {
    if (lang !== 'en' && lang !== 'id') lang = 'id';
    current = lang;

    document.documentElement.setAttribute('lang', lang);
    try { localStorage.setItem('lang', lang); } catch (err) { /* storage blocked */ }

    applyStaticText();
    applyProjects();
    applyExperience();
    applyDocsGallery();
    applyCertTabs();
    applyWhatsApp();
    applyMeta();

    if (typeof window.__rerenderCerts === 'function') window.__rerenderCerts();
    if (typeof window.__refreshProjectModal === 'function') window.__refreshProjectModal();
    if (typeof window.__refreshHeroNow === 'function') window.__refreshHeroNow();
    if (typeof window.__refreshMotionUi === 'function') window.__refreshMotionUi();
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
    getProjectDetail(id) {
      const entry = projectDetails[id];
      if (!entry) return null;
      return entry[current] || entry.id;
    },
  };

  // Apply immediately so there is no flash of the wrong language.
  apply(initialLanguage());
})();
