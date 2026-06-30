// ===== Translations =====
const translations = {
    ar: {
        home: 'الرئيسية',
        about: 'من نحن',
        services: 'الخدمات',
        portfolio: 'أعمالنا',
        pricing: 'الأسعار',
        contact: 'تواصل معنا',
        hero_badge: 'حلول رقمية متكاملة',
        hero_title_1: 'أنظمة ERP',
        hero_title_2: 'ومواقع إلكترونية',
        hero_title_3: 'احترافية',
        hero_desc: 'نصنع لك أنظمة إدارة متكاملة ومواقع إلكترونية متطورة بأحدث التقنيات. من عيادات الأسنان إلى المتاجر الإلكترونية، نحول أفكارك إلى واقع رقمي.',
        btn_start: 'ابدأ مشروعك',
        btn_works: 'شاهد أعمالنا',
        stat_projects: 'مشروع منجز',
        stat_clients: 'عميل سعيد',
        stat_support: 'دعم فني',
        about_tag: 'من نحن',
        about_title: 'نحول أفكارك إلى واقع رقمي',
        services_tag: 'خدماتنا',
        services_title: 'حلول رقمية شاملة',
        services_desc: 'نقدم مجموعة متكاملة من الخدمات الرقمية المصممة خصيصًا لتنمية أعمالك',
        service_erp_title: 'أنظمة ERP متكاملة',
        service_erp_desc: 'أنظمة إدارة موارد المؤسسات مخصصة لمجالك. عيادات، متاجر، مدارس، مصانع، وغيرها. بناءً على Odoo أو من الصفر.',
        feature_erp_1: 'إدارة المرضى والمواعيد',
        feature_erp_2: 'المخزون والمشتريات',
        feature_erp_3: 'التقارير المالية',
        feature_erp_4: 'لوحة تحكم تفاعلية',
        service_web_title: 'تطوير المواقع الإلكترونية',
        service_web_desc: 'مواقع إلكترونية حديثة، سريعة، ومتجاوبة. من الصفحات التعريفية إلى المتاجر الإلكترونية المتكاملة.',
        feature_web_1: 'تصميم عصري ومتجاوب',
        feature_web_2: 'تحسين محركات البحث SEO',
        feature_web_3: 'دفع إلكتروني متكامل',
        feature_web_4: 'لوحة تحكم سهلة',
        service_mobile_title: 'تطبيقات الجوال',
        service_mobile_desc: 'تطبيقات Android و iOS مخصصة لعملك. واجهات سلسة وأداء عالي.',
        feature_mobile_1: 'تصميم native',
        feature_mobile_2: 'إشعارات فورية',
        feature_mobile_3: 'مزامنة مع الـ ERP',
        feature_mobile_4: 'دعم كامل',
        btn_order: 'اطلب الآن',
        portfolio_tag: 'أعمالنا',
        portfolio_title: 'نماذج من مشاريعنا',
        portfolio_desc: 'استعرض بعض المشاريع التي قمنا بتنفيذها لعملائنا',
        project_dental_title: 'نظام عيادة الأسنان',
        project_dental_desc: 'نظام إدارة متكامل لعيادات الأسنان يشمل إدارة المرضى، المواعيد، المشتريات، والتقارير المالية مع لوحة تحكم تفاعلية.',
        project_ecommerce_title: 'متجر إلكتروني متكامل',
        project_ecommerce_desc: 'متجر إلكتروني حديث مع سلة مشتريات، بوابة دفع، إدارة مخزون، ولوحة تحكم للتاجر.',
        project_landing_title: 'موقع تعريفي احترافي',
        project_landing_desc: 'موقع تعريفي بتصميم عصري وأنيميشنات سلسة، محسن لمحركات البحث ومتجاوب مع جميع الأجهزة.',
        pricing_tag: 'الأسعار',
        pricing_title: 'باقات مناسبة للجميع',
        pricing_desc: 'اختر الباقة التي تناسب احتياجاتك وابدأ مشروعك اليوم',
        plan_basic: 'الباقة الأساسية',
        plan_pro: 'الباقة الاحترافية',
        plan_enterprise: 'باقة المؤسسات',
        period: '/مشروع',
        popular: 'الأكثر طلباً',
        most_popular: 'الأكثر شعبية',
        plan_basic_1: 'موقع تعريفي 5 صفحات',
        plan_basic_2: 'تصميم متجاوب',
        plan_basic_3: 'SEO أساسي',
        plan_basic_4: 'دعم فني 3 أشهر',
        plan_basic_5: 'لوحة تحكم',
        plan_basic_6: 'نظام ERP',
        plan_pro_1: 'موقع/متجر متكامل',
        plan_pro_2: 'لوحة تحكم مخصصة',
        plan_pro_3: 'بوابة دفع إلكتروني',
        plan_pro_4: 'SEO متقدم',
        plan_pro_5: 'دعم فني 6 أشهر',
        plan_pro_6: 'نظام ERP متكامل',
        plan_ent_1: 'نظام ERP متكامل',
        plan_ent_2: 'موقع إلكتروني مرتبط',
        plan_ent_3: 'تطبيق جوال',
        plan_ent_4: 'استضافة سحابية سنة',
        plan_ent_5: 'دعم فني 12 شهر',
        plan_ent_6: 'تدريب وتسليم كامل',
        btn_select: 'اختر الباقة',
        contact_tag: 'تواصل معنا',
        contact_title: 'لنبدأ مشروعك اليوم',
        contact_desc: 'أخبرنا بفكرتك وسنقوم بتحويلها إلى واقع رقمي بأحدث التقنيات وأفضل الأسعار.',
        email: 'البريد الإلكتروني',
        phone: 'الهاتف',
        address: 'العنوان',
        availability: 'التوفر',
        availability_val: 'طوال أيام الأسبوع',
        form_name: 'الاسم الكامل',
        form_email: 'البريد الإلكتروني',
        form_service: 'نوع الخدمة',
        form_select: 'اختر الخدمة...',
        form_erp: 'نظام ERP مخصص',
        form_web: 'موقع إلكتروني',
        form_mobile: 'تطبيق جوال',
        form_full: 'حل متكامل',
        form_budget: 'الميزانية المتوقعة',
        form_select_budget: 'اختر الميزانية...',
        form_message: 'تفاصيل المشروع',
        form_submit: 'إرسال الطلب',
        footer_desc: 'نحول أفكارك إلى واقع رقمي بأحدث التقنيات وأفضل المعايير. حلول ERP متكاملة ومواقع إلكترونية احترافية ومتابعة تقنية مستمرة.',
        footer_services: 'الخدمات',
        footer_company: 'الشركة',
        copyright: '© 2026 AB POWER. جميع الحقوق محفوظة.'
    },
    en: {
        home: 'Home',
        about: 'About Us',
        services: 'Services',
        portfolio: 'Portfolio',
        pricing: 'Pricing',
        contact: 'Contact',
        hero_badge: 'Integrated Digital Solutions',
        hero_title_1: 'ERP Systems',
        hero_title_2: '& Professional',
        hero_title_3: 'Websites',
        hero_desc: 'We build integrated management systems and advanced websites with the latest technologies. From dental clinics to e-commerce stores, we turn your ideas into digital reality.',
        btn_start: 'Start Your Project',
        btn_works: 'View Our Work',
        stat_projects: 'Projects Done',
        stat_clients: 'Happy Clients',
        stat_support: 'Support',
        about_tag: 'About Us',
        about_title: 'We Turn Your Ideas Into Digital Reality',
        services_tag: 'Our Services',
        services_title: 'Comprehensive Digital Solutions',
        services_desc: 'We offer a complete suite of digital services designed specifically to grow your business',
        service_erp_title: 'Integrated ERP Systems',
        service_erp_desc: 'Custom enterprise resource planning systems for your industry. Clinics, stores, schools, factories, and more. Built on Odoo or from scratch.',
        feature_erp_1: 'Patient & Appointment Management',
        feature_erp_2: 'Inventory & Purchases',
        feature_erp_3: 'Financial Reports',
        feature_erp_4: 'Interactive Dashboard',
        service_web_title: 'Web Development',
        service_web_desc: 'Modern, fast, and responsive websites. From landing pages to fully integrated e-commerce stores.',
        feature_web_1: 'Modern Responsive Design',
        feature_web_2: 'Advanced SEO',
        feature_web_3: 'Integrated Payment Gateway',
        feature_web_4: 'Easy Admin Panel',
        service_mobile_title: 'Mobile Applications',
        service_mobile_desc: 'Custom Android and iOS apps for your business. Smooth interfaces and high performance.',
        feature_mobile_1: 'Native Design',
        feature_mobile_2: 'Instant Notifications',
        feature_mobile_3: 'ERP Sync',
        feature_mobile_4: 'Full Support',
        btn_order: 'Order Now',
        portfolio_tag: 'Our Work',
        portfolio_title: 'Featured Projects',
        portfolio_desc: 'Browse some of the projects we have delivered for our clients',
        project_dental_title: 'Dental Clinic System',
        project_dental_desc: 'Integrated management system for dental clinics including patient management, appointments, purchases, and financial reports with an interactive dashboard.',
        project_ecommerce_title: 'E-Commerce Store',
        project_ecommerce_desc: 'Modern e-commerce store with shopping cart, payment gateway, inventory management, and merchant dashboard.',
        project_landing_title: 'Professional Landing Page',
        project_landing_desc: 'Landing page with modern design and smooth animations, optimized for search engines and responsive on all devices.',
        pricing_tag: 'Pricing',
        pricing_title: 'Packages for Everyone',
        pricing_desc: 'Choose the package that fits your needs and start your project today',
        plan_basic: 'Basic Package',
        plan_pro: 'Pro Package',
        plan_enterprise: 'Enterprise Package',
        period: '/project',
        popular: 'Popular',
        most_popular: 'Most Popular',
        plan_basic_1: '5-page Landing Website',
        plan_basic_2: 'Responsive Design',
        plan_basic_3: 'Basic SEO',
        plan_basic_4: '3 Months Support',
        plan_basic_5: 'Admin Panel',
        plan_basic_6: 'ERP System',
        plan_pro_1: 'Full Website/Store',
        plan_pro_2: 'Custom Admin Panel',
        plan_pro_3: 'Payment Gateway',
        plan_pro_4: 'Advanced SEO',
        plan_pro_5: '6 Months Support',
        plan_pro_6: 'Integrated ERP',
        plan_ent_1: 'Full ERP System',
        plan_ent_2: 'Linked Website',
        plan_ent_3: 'Mobile App',
        plan_ent_4: '1 Year Cloud Hosting',
        plan_ent_5: '12 Months Support',
        plan_ent_6: 'Training & Handover',
        btn_select: 'Select Package',
        contact_tag: 'Contact Us',
        contact_title: "Let's Start Your Project",
        contact_desc: 'Tell us your idea and we will turn it into a digital reality with the latest technologies and best prices.',
        email: 'Email',
        phone: 'Phone',
        address: 'Address',
        availability: 'Availability',
        availability_val: 'All Week',
        form_name: 'Full Name',
        form_email: 'Email Address',
        form_service: 'Service Type',
        form_select: 'Select Service...',
        form_erp: 'Custom ERP System',
        form_web: 'Website',
        form_mobile: 'Mobile App',
        form_full: 'Full Solution',
        form_budget: 'Expected Budget',
        form_select_budget: 'Select Budget...',
        form_message: 'Project Details',
        form_submit: 'Send Request',
        footer_desc: 'We turn your ideas into digital reality with the latest technologies and best standards. Integrated ERP solutions and professional websites with continuous technical support.',
        footer_services: 'Services',
        footer_company: 'Company',
        copyright: '© 2026 AB POWER. All rights reserved.'
    }
};

// ===== State =====
let currentLang = 'ar';

// ===== DOM Elements =====
const loader = document.getElementById('loader');
const navbar = document.getElementById('navbar');
const mobileToggle = document.getElementById('mobileToggle');
const navLinks = document.getElementById('navLinks');
const langBtn = document.getElementById('langBtn');
const contactForm = document.getElementById('contactForm');
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toastMessage');

// ===== Loader =====
window.addEventListener('load', () => {
    setTimeout(() => {
        loader.classList.add('hidden');
    }, 800);
});

// ===== Navbar Scroll =====
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // Active section highlighting
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.scrollY + 100;

    sections.forEach(section => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');

        if (scrollPos >= top && scrollPos < top + height) {
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === '#' + id) {
                    link.classList.add('active');
                }
            });
        }
    });
});

// ===== Mobile Menu =====
mobileToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    const icon = mobileToggle.querySelector('i');
    if (navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

// Close mobile menu on link click
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        mobileToggle.querySelector('i').classList.remove('fa-times');
        mobileToggle.querySelector('i').classList.add('fa-bars');
    });
});

// ===== Language Switcher =====
langBtn.addEventListener('click', () => {
    currentLang = currentLang === 'ar' ? 'en' : 'ar';
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    langBtn.querySelector('span').textContent = currentLang === 'ar' ? 'EN' : 'AR';
    updateTranslations();
});

function updateTranslations() {
    const t = translations[currentLang];
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (t[key]) {
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                el.placeholder = t[key];
            } else {
                el.textContent = t[key];
            }
        }
    });
}

// ===== Contact Form =====
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Show toast
    toastMessage.textContent = currentLang === 'ar' ? 'تم إرسال طلبك بنجاح! سنتواصل معك قريباً.' : 'Your request has been sent successfully! We will contact you soon.';
    toast.classList.add('show');

    // Reset form
    contactForm.reset();

    // Hide toast after 4 seconds
    setTimeout(() => {
        toast.classList.remove('show');
    }, 4000);
});

// ===== Smooth Scroll for Anchor Links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offset = 80;
            const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ===== Intersection Observer for Animations =====
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('aos-animate');
        }
    });
}, observerOptions);

document.querySelectorAll('[data-aos]').forEach(el => {
    observer.observe(el);
});

// ===== Counter Animation for Stats =====
function animateCounter(el, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            el.textContent = target > 100 ? '+' + target : target + '%';
            clearInterval(timer);
        } else {
            el.textContent = Math.floor(start);
        }
    }, 16);
}

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumbers = entry.target.querySelectorAll('.stat-number');
            statNumbers.forEach(stat => {
                const text = stat.textContent;
                const num = parseInt(text.replace(/[^0-9]/g, ''));
                if (!isNaN(num)) {
                    stat.textContent = '0';
                    animateCounter(stat, num);
                }
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) {
    statsObserver.observe(heroStats);
}

// ===== Parallax Effect for Orbs =====
window.addEventListener('mousemove', (e) => {
    const orbs = document.querySelectorAll('.gradient-orb');
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;

    orbs.forEach((orb, index) => {
        const speed = (index + 1) * 20;
        const xOffset = (x - 0.5) * speed;
        const yOffset = (y - 0.5) * speed;
        orb.style.transform = `translate(${xOffset}px, ${yOffset}px)`;
    });
});


// ===== Portfolio Gallery =====
document.querySelectorAll('.portfolio-gallery').forEach(gallery => {
    const images = gallery.querySelectorAll('.gallery-img');
    const thumbs = gallery.querySelectorAll('.thumb');
    const prevBtn = gallery.querySelector('.gallery-prev');
    const nextBtn = gallery.querySelector('.gallery-next');
    const currentSpan = gallery.querySelector('.gallery-counter .current');
    let currentIndex = 0;
    const total = images.length;

    function showImage(index) {
        images.forEach((img, i) => {
            img.classList.toggle('active', i === index);
        });
        thumbs.forEach((thumb, i) => {
            thumb.classList.toggle('active', i === index);
        });
        if (currentSpan) currentSpan.textContent = index + 1;
        currentIndex = index;
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            const newIndex = (currentIndex + 1) % total;
            showImage(newIndex);
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            const newIndex = (currentIndex - 1 + total) % total;
            showImage(newIndex);
        });
    }

    thumbs.forEach((thumb, index) => {
        thumb.addEventListener('click', () => showImage(index));
    });

    // Auto-slide every 4 seconds
    setInterval(() => {
        const newIndex = (currentIndex + 1) % total;
        showImage(newIndex);
    }, 4000);
});

console.log('🚀 AB POWER - Website Loaded');
