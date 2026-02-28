const WHATSAPP_NUMBER = "XXXXXXXXXX";

const i18n = {
  ar: {
    dir: "rtl",
    loading: "تهيئة التجربة الفاخرة...",
    nav_services: "الخدمات",
    nav_why: "لماذا نحن",
    nav_portfolio: "أعمالنا",
    nav_testimonials: "الآراء",
    nav_contact: "تواصل",
    menu_title: "القائمة",
    menu_close: "إغلاق",
    hero_kicker: "PREMIUM DIGITAL AGENCY",
    hero_title: "واجهة رقمية تليق بعلامتك الفاخرة",
    hero_sub: "نصمم تجارب VIP ترفع قيمة علامتك وتحوّل الزائر إلى عميل مستعد للاستثمار.",
    cta_order: "اطلب الآن",
    cta_whatsapp: "تواصل عبر واتساب",
    products_kicker: "TOP DIGITAL PRODUCTS",
    products_title: "منصات مطلوبة يومياً",
    products_sub: "اشتراكات رقمية أصلية بتسليم سريع ودعم احترافي.",
    product_streaming: "بث ترفيهي فاخر",
    product_music: "موسيقى بلا حدود",
    product_video: "فيديو بدون إعلانات",
    product_family: "ترفيه عائلي",
    product_movies: "أفلام ومسلسلات",
    product_arabic: "محتوى عربي VIP",
    product_live: "قنوات مباشرة",
    product_design: "أدوات تصميم احترافية",
    product_series: "إنتاجات حصرية",
    product_anime: "أنمي بلا حدود",
    product_ai: "إنتاجية بالذكاء الاصطناعي",
    product_gaming: "تجربة ألعاب مميزة",
    services_kicker: "OUR SERVICES",
    services_title: "باقات رقمية بمستوى تنفيذي",
    basic_title: "Basic",
    basic_desc: "حزمة انطلاق احترافية لهوية قوية وحضور رقمي أنيق.",
    basic_li1: "Landing Page فاخرة",
    basic_li2: "هوية بصرية أساسية",
    basic_li3: "دعم 14 يوم",
    premium_title: "Premium",
    premium_desc: "حل متكامل يجمع التصميم الراقي مع تجربة مستخدم عالية التحويل.",
    premium_li1: "موقع متعدد الأقسام",
    premium_li2: "أنيميشنات فاخرة",
    premium_li3: "SEO + تحسين الأداء",
    elite_title: "Elite",
    elite_desc: "تجربة وكالة عالمية كاملة لعلامات تبحث عن الهيمنة الرقمية.",
    elite_li1: "استراتيجية + تصميم + تطوير",
    elite_li2: "لوحة تحكم وتقارير",
    elite_li3: "إدارة مستمرة VIP",
    choose_package: "اختيار الباقة",
    most_requested: "الأكثر طلباً",
    why_kicker: "WHY CHOOSE US",
    why_title: "الأداء، الرقي، والنتائج",
    why1_title: "تصميم فاخر مخصص",
    why1_desc: "كل عنصر مصمم خصيصاً ليعكس قوة علامتك بعيداً عن القوالب الجاهزة.",
    why2_title: "سرعة وتجربة سلسة",
    why2_desc: "واجهة سريعة جداً مع حركة ناعمة تحفظ فخامة التجربة.",
    why3_title: "تموضع Premium",
    why3_desc: "نرفع القيمة النفسية لخدماتك ليصبح السعر انعكاساً منطقيًا للهيبة.",
    stat1: "مشروع فاخر",
    stat2: "رضا العملاء %",
    stat3: "شركاء دوليون",
    portfolio_kicker: "PORTFOLIO",
    portfolio_title: "لمحات من أعمالنا",
    portfolio_desc: "تجربة سينمائية بعناصر تفاعلية عالية الجودة.",
    testimonials_kicker: "TESTIMONIALS",
    testimonials_title: "ماذا يقول عملاؤنا",
    testi1: "\"النتيجة كانت أفخم بكثير من توقعاتنا. العملاء أصبحوا يتعاملون معنا كعلامة Premium حقيقية.\"",
    testi2: "\"هوية قوية وتجربة مستخدم انسيابية رفعت الطلبات خلال أول شهر بشكل واضح.\"",
    testi3: "\"تفاصيل راقية، تنظيم ممتاز، والتزام تنفيذي بمستوى عالمي.\"",
    contact_kicker: "CONTACT",
    contact_title: "لنصنع حضورك الرقمي الفاخر",
    contact_sub: "اختر الباقة المناسبة ثم تواصل مباشرة عبر واتساب برسالة جاهزة.",
    contact_cta: "ابدأ عبر واتساب"
  },
  fr: {
    dir: "ltr",
    loading: "Préparation de votre expérience premium...",
    nav_services: "Services",
    nav_why: "Pourquoi nous",
    nav_portfolio: "Portfolio",
    nav_testimonials: "Avis",
    nav_contact: "Contact",
    menu_title: "Menu",
    menu_close: "Fermer",
    hero_kicker: "PREMIUM DIGITAL AGENCY",
    hero_title: "Une vitrine digitale digne de votre marque de luxe",
    hero_sub: "Nous créons des expériences VIP qui renforcent votre valeur perçue et convertissent vos visiteurs en clients premium.",
    cta_order: "Commander maintenant",
    cta_whatsapp: "Contacter via WhatsApp",
    products_kicker: "TOP DIGITAL PRODUCTS",
    products_title: "Plateformes les plus demandées",
    products_sub: "Abonnements digitaux authentiques avec livraison rapide et support premium.",
    product_streaming: "Streaming premium",
    product_music: "Musique illimitée",
    product_video: "Vidéo sans pub",
    product_family: "Divertissement familial",
    product_movies: "Films et séries",
    product_arabic: "Contenu arabe VIP",
    product_live: "Chaînes en direct",
    product_design: "Design professionnel",
    product_series: "Productions exclusives",
    product_anime: "Anime en illimité",
    product_ai: "Productivité IA",
    product_gaming: "Gaming premium",
    services_kicker: "OUR SERVICES",
    services_title: "Offres digitales de niveau exécutif",
    basic_title: "Basic",
    basic_desc: "Pack de lancement professionnel pour une présence élégante.",
    basic_li1: "Landing page luxe",
    basic_li2: "Identité visuelle essentielle",
    basic_li3: "Support 14 jours",
    premium_title: "Premium",
    premium_desc: "Solution complète combinant design haut de gamme et UX orientée conversion.",
    premium_li1: "Site multi-sections",
    premium_li2: "Animations premium",
    premium_li3: "SEO + performance",
    elite_title: "Elite",
    elite_desc: "Expérience d'agence internationale pour les marques ambitieuses.",
    elite_li1: "Stratégie + design + développement",
    elite_li2: "Dashboard et reporting",
    elite_li3: "Gestion continue VIP",
    choose_package: "Choisir cette offre",
    most_requested: "Le plus demandé",
    why_kicker: "WHY CHOOSE US",
    why_title: "Performance, prestige et résultats",
    why1_title: "Design sur mesure",
    why1_desc: "Chaque détail est conçu pour valoriser votre image de marque.",
    why2_title: "Rapidité et fluidité",
    why2_desc: "Une interface rapide avec des animations raffinées et non intrusives.",
    why3_title: "Positionnement Premium",
    why3_desc: "Nous renforçons la valeur psychologique de votre offre.",
    stat1: "projets premium",
    stat2: "satisfaction client %",
    stat3: "partenaires internationaux",
    portfolio_kicker: "PORTFOLIO",
    portfolio_title: "Aperçu de nos réalisations",
    portfolio_desc: "Une expérience cinématique avec interactions haut de gamme.",
    testimonials_kicker: "TESTIMONIALS",
    testimonials_title: "Ils parlent de nous",
    testi1: "\"Le résultat est au-dessus de nos attentes. Notre image de marque est montée en gamme immédiatement.\"",
    testi2: "\"Une identité visuelle puissante et un parcours utilisateur qui convertit.\"",
    testi3: "\"Exécution rigoureuse, détails premium, vraie qualité d'agence internationale.\"",
    contact_kicker: "CONTACT",
    contact_title: "Construisons votre présence digitale de luxe",
    contact_sub: "Choisissez une offre puis contactez-nous sur WhatsApp avec un message pré-rempli.",
    contact_cta: "Démarrer sur WhatsApp"
  }
};

let currentLang = "ar";
let selectedPackage = "Premium";

const els = {
  body: document.body,
  loading: document.getElementById("loadingScreen"),
  year: document.getElementById("year"),
  langButtons: document.querySelectorAll(".lang-btn"),
  i18nNodes: document.querySelectorAll("[data-i18n]"),
  menuToggle: document.getElementById("menuToggle"),
  menuClose: document.getElementById("menuClose"),
  mobileMenu: document.getElementById("mobileMenu"),
  menuBackdrop: document.getElementById("menuBackdrop"),
  mobileMenuLinks: document.querySelectorAll(".mobile-menu-links a"),
  heroWhatsapp: document.getElementById("heroWhatsapp"),
  contactWhatsapp: document.getElementById("contactWhatsapp"),
  revealNodes: document.querySelectorAll(".reveal-up"),
  counters: document.querySelectorAll(".counter"),
  chooseButtons: document.querySelectorAll(".choose-service"),
  slider: document.getElementById("testimonialSlider"),
  hero: document.getElementById("hero")
};

function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = i18n[lang].dir;

  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.dataset.i18n;
    if (i18n[lang][key]) {
      node.textContent = i18n[lang][key];
    }
  });

  els.langButtons.forEach((btn) => btn.classList.toggle("active", btn.dataset.lang === lang));
  updateWhatsAppLinks();
}

function updateWhatsAppLinks() {
  const packLabel = currentLang === "fr" ? `offre ${selectedPackage}` : `باقة ${selectedPackage}`;
  const text = currentLang === "fr"
    ? `Bonjour, je souhaite commander la ${packLabel}.`
    : `مرحباً، أرغب في طلب ${packLabel}.`;

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  els.heroWhatsapp.href = url;
  els.contactWhatsapp.href = url;
}

function setupLanguageSwitcher() {
  els.langButtons.forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });
}

function setupMobileMenu() {
  if (!els.menuToggle || !els.mobileMenu || !els.menuBackdrop || !els.menuClose) return;

  const openMenu = () => {
    els.mobileMenu.classList.add("open");
    els.menuBackdrop.classList.add("open");
    els.menuToggle.classList.add("active");
    els.menuToggle.setAttribute("aria-expanded", "true");
    els.mobileMenu.setAttribute("aria-hidden", "false");
    els.menuBackdrop.setAttribute("aria-hidden", "false");
    document.body.classList.add("menu-open");
  };

  const closeMenu = () => {
    els.mobileMenu.classList.remove("open");
    els.menuBackdrop.classList.remove("open");
    els.menuToggle.classList.remove("active");
    els.menuToggle.setAttribute("aria-expanded", "false");
    els.mobileMenu.setAttribute("aria-hidden", "true");
    els.menuBackdrop.setAttribute("aria-hidden", "true");
    document.body.classList.remove("menu-open");
  };

  els.menuToggle.addEventListener("click", () => {
    if (els.mobileMenu.classList.contains("open")) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  els.menuClose.addEventListener("click", closeMenu);
  els.menuBackdrop.addEventListener("click", closeMenu);
  els.mobileMenuLinks.forEach((link) => link.addEventListener("click", closeMenu));

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && els.mobileMenu.classList.contains("open")) {
      closeMenu();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 980) {
      closeMenu();
    }
  });

  closeMenu();
}

function setupServiceSelection() {
  els.chooseButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedPackage = btn.dataset.package;
      updateWhatsAppLinks();
      document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
    });
  });
}

function setupRevealAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.16 });

  els.revealNodes.forEach((el) => observer.observe(el));
}

function animateCounters() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const el = entry.target;
      const target = Number(el.dataset.target || 0);
      const duration = 1300;
      const start = performance.now();

      function tick(now) {
        const progress = Math.min((now - start) / duration, 1);
        const value = Math.floor(progress * target);
        el.textContent = String(value);
        if (progress < 1) requestAnimationFrame(tick);
      }

      requestAnimationFrame(tick);
      observer.unobserve(el);
    });
  }, { threshold: 0.55 });

  els.counters.forEach((counter) => observer.observe(counter));
}

function setupTestimonials() {
  if (!els.slider) return;

  const slides = els.slider.querySelectorAll(".testimonial");
  let index = 0;

  setInterval(() => {
    slides[index].classList.remove("active");
    index = (index + 1) % slides.length;
    slides[index].classList.add("active");
  }, 3800);
}

function setupParallax() {
  const orb = document.querySelector(".hero-orb");
  if (!orb) return;

  window.addEventListener("scroll", () => {
    const y = Math.min(window.scrollY * 0.14, 42);
    orb.style.transform = `translate3d(0, ${y}px, 0)`;
  }, { passive: true });
}

function setupParticles() {
  const canvas = document.getElementById("particlesCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let width = 0;
  let height = 0;
  let particles = [];

  const createParticle = () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: Math.random() * 1.8 + 0.6,
    vx: (Math.random() - 0.5) * 0.22,
    vy: (Math.random() - 0.5) * 0.22,
    alpha: Math.random() * 0.7 + 0.2
  });

  function resize() {
    width = canvas.width = canvas.offsetWidth;
    height = canvas.height = canvas.offsetHeight;
    particles = Array.from({ length: Math.max(40, Math.floor(width / 26)) }, createParticle);
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);

    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;

      ctx.beginPath();
      ctx.fillStyle = `rgba(243, 199, 119, ${p.alpha})`;
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    });

    requestAnimationFrame(draw);
  }

  resize();
  draw();
  window.addEventListener("resize", resize);
}

function setupLoadingScreen() {
  els.body.classList.add("loading");
  setTimeout(() => {
    els.loading.classList.add("hidden");
    els.body.classList.remove("loading");
  }, 1200);
}

function setupProductSlider() {
  const track = document.querySelector(".product-track");
  if (!track) return;
  if (!track.dataset.originalHtml) {
    track.dataset.originalHtml = track.innerHTML;
  }

  const applyMode = () => {
    const original = track.dataset.originalHtml || "";
    if (window.innerWidth <= 768) {
      track.innerHTML = original;
    } else {
      track.innerHTML = original + original;
    }
    applyLanguage(currentLang);
  };

  applyMode();
  window.addEventListener("resize", applyMode);
}

function init() {
  setupLoadingScreen();
  setupProductSlider();
  setupLanguageSwitcher();
  setupMobileMenu();
  setupServiceSelection();
  setupRevealAnimations();
  animateCounters();
  setupTestimonials();
  setupParallax();
  setupParticles();
  updateWhatsAppLinks();
  els.year.textContent = new Date().getFullYear();
  applyLanguage("ar");
}

init();
