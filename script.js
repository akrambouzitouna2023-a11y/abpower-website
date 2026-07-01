// ============================================
// AB POWER - Digital Solutions
// Main JavaScript File
// ============================================

// Translations
const translations = {
    ar: {
        home: 'الرئيسية',
        about: 'من نحن',
        services: 'الخدمات',
        portfolio: 'أعمالنا',
        pricing: 'الأسعار',
        contact: 'تواصل معنا',
        hero_title: 'أنظمة ERP ومواقع إلكترونية احترافية',
        hero_desc: 'نحول أفكارك إلى واقع رقمي متكامل. حلول مخصصة للشركات والأفراد مع متابعة تقنية مستمرة.',
        start_project: 'ابدأ مشروعك',
        view_work: 'شاهد أعمالنا',
        projects_done: 'مشروع منجز',
        happy_clients: 'عميل سعيد',
        years_exp: 'سنوات خبرة',
        about_title: 'من نحن',
        about_subtitle: 'تعرف على فريق AB POWER وقصة نجاحنا',
        about_desc1: 'متخرج من جامعة الأخوة منتوري بماجستير بتقدير جيد، بالإضافة إلى شهادة ليسانس في مجال تطوير المواقع الإلكترونية والتطبيقات. حالياً طالب في مجال الذكاء الاصطناعي.',
        about_desc2: 'متحدث للغة الإنجليزية والفرنسية والعربية. أسست شركة AB POWER لإنتاج المواقع الإلكترونية والأنظمة والتطبيقات في سنة 2020 بالمساعدة من بعض الأصدقاء.',
        about_desc3: 'أسكن في الجزائر في مدينة قسنطينة في بلدية ابن باديس. نقدم لكم أفضل تجربة قبل الشراء منا وبعد الشراء مع المتابعة التقنية المتواصلة.',
        master_degree: 'ماجستير + ليسانس',
        ai_student: 'طالب ذكاء اصطناعي',
        established: 'تأسست 2020',
        location: 'قسنطينة، الجزائر',
        services_title: 'خدماتنا',
        services_subtitle: 'حلول رقمية متكاملة لتطوير أعمالك',
        erp_title: 'أنظمة ERP',
        erp_desc: 'أنظمة إدارة موارد المؤسسات المخصصة باستخدام Odoo. حلول متكاملة للمحاسبة، المخزون، المبيعات، والموارد البشرية.',
        erp_f1: 'تخصيص كامل حسب احتياجاتك',
        erp_f2: 'ربط جميع أقسام الشركة',
        erp_f3: 'تقارير وتحليلات فورية',
        erp_f4: 'دعم فني وصيانة',
        web_title: 'تطوير المواقع',
        web_desc: 'مواقع إلكترونية احترافية متجاوبة مع جميع الأجهزة. تصاميم عصرية مع تجربة مستخدم ممتازة.',
        web_f1: 'تصميم عصري وجذاب',
        web_f2: 'متجاوب مع الجوال والتابلت',
        web_f3: 'تحسين محركات البحث SEO',
        web_f4: 'أداء عالي وسرعة تحميل',
        mobile_title: 'تطبيقات الجوال',
        mobile_desc: 'تطبيقات أندرويد و iOS احترافية. واجهات سهلة الاستخدام مع أداء عالي واستقرار.',
        mobile_f1: 'Android & iOS',
        mobile_f2: 'واجهة سهلة الاستخدام',
        mobile_f3: 'إشعارات فورية',
        mobile_f4: 'ربط مع APIs',
        portfolio_title: 'أعمالنا',
        portfolio_subtitle: 'نماذج من مشاريعنا المنجزة',
        project1_title: 'نظام عيادة الأسنان',
        project1_desc: 'نظام ERP متكامل لإدارة عيادات الأسنان مع إدارة المرضى والمواعيد والمشتريات والتقارير.',
        project2_title: 'متجر إلكتروني',
        project2_desc: 'متجر إلكتروني كامل مع نظام دفع، سلة مشتريات، ولوحة تحكم للإدارة.',
        project3_title: 'موقع تعريفي',
        project3_desc: 'موقع تعريفي احترافي لشركة مع تصميم عصري ومتجاوب مع جميع الأجهزة.',
        pricing_title: 'باقات الأسعار',
        pricing_subtitle: 'اختر الباقة التي تناسب احتياجاتك',
        basic_title: 'Basic',
        pro_title: 'Professional',
        enterprise_title: 'Enterprise',
        per_project: '/ مشروع',
        order_now: 'اطلب الآن',
        basic_f1: 'موقع إلكتروني ثابت',
        basic_f2: '5 صفحات',
        basic_f3: 'تصميم متجاوب',
        basic_f4: 'SEO أساسي',
        basic_f5: 'لوحة تحكم',
        basic_f6: 'دعم فني',
        pro_f1: 'موقع ديناميكي',
        pro_f2: '10+ صفحات',
        pro_f3: 'لوحة تحكم',
        pro_f4: 'SEO متقدم',
        pro_f5: 'دعم فني 3 أشهر',
        pro_f6: 'تطبيق جوال',
        ent_f1: 'نظام ERP كامل',
        ent_f2: 'موقع + تطبيق',
        ent_f3: 'تخصيص كامل',
        ent_f4: 'دعم فني سنة',
        ent_f5: 'تدريب فريق',
        ent_f6: 'استضافة سحابية',
        contact_title: 'تواصل معنا',
        contact_subtitle: 'نحن هنا لمساعدتك في تحقيق أفكارك',
        contact_info: 'معلومات التواصل',
        contact_desc: 'لا تتردد في التواصل معنا لأي استفسار أو طلب خدمة. نرد على جميع الرسائل في أسرع وقت.',
        phone: 'الهاتف',
        email: 'البريد الإلكتروني',
        address: 'العنوان',
        working_hours: 'ساعات العمل',
        form_name: 'الاسم الكامل',
        form_email: 'البريد الإلكتروني',
        form_service: 'نوع الخدمة',
        form_message: 'رسالتك',
        send_message: 'إرسال الرسالة',
        footer_desc: 'حلول رقمية متكاملة لتطوير أعمالك. نقدم أنظمة ERP، مواقع إلكترونية، وتطبيقات جوال بأعلى معايير الجودة.',
        quick_links: 'روابط سريعة',
        rights: 'جميع الحقوق محفوظة.'
    },
    en: {
        home: 'Home',
        about: 'About',
        services: 'Services',
        portfolio: 'Portfolio',
        pricing: 'Pricing',
        contact: 'Contact',
        hero_title: 'ERP Systems & Professional Websites',
        hero_desc: 'We turn your ideas into complete digital reality. Custom solutions for businesses and individuals with continuous technical support.',
        start_project: 'Start Your Project',
        view_work: 'View Our Work',
        projects_done: 'Projects Done',
        happy_clients: 'Happy Clients',
        years_exp: 'Years Experience',
        about_title: 'About Us',
        about_subtitle: 'Meet the AB POWER team and our success story',
        about_desc1: 'Graduated from University of Brothers Mentouri with a Master's degree with Good rating, plus a Bachelor's degree in Web Development and Applications. Currently studying Artificial Intelligence.',
        about_desc2: 'Speaker of English, French, and Arabic. Founded AB POWER for producing websites, systems, and applications in 2020 with the help of some friends.',
        about_desc3: 'Based in Constantine, Algeria - Ibn Badis municipality. We offer you the best experience before and after purchase with continuous technical support.',
        master_degree: 'Master + Bachelor',
        ai_student: 'AI Student',
        established: 'Established 2020',
        location: 'Constantine, Algeria',
        services_title: 'Our Services',
        services_subtitle: 'Complete digital solutions to grow your business',
        erp_title: 'ERP Systems',
        erp_desc: 'Custom Enterprise Resource Planning systems using Odoo. Complete solutions for accounting, inventory, sales, and HR.',
        erp_f1: 'Full customization',
        erp_f2: 'Connect all departments',
        erp_f3: 'Real-time reports & analytics',
        erp_f4: 'Technical support & maintenance',
        web_title: 'Web Development',
        web_desc: 'Professional responsive websites for all devices. Modern designs with excellent user experience.',
        web_f1: 'Modern & attractive design',
        web_f2: 'Mobile & tablet responsive',
        web_f3: 'Search engine optimization',
        web_f4: 'High performance & speed',
        mobile_title: 'Mobile Apps',
        mobile_desc: 'Professional Android & iOS applications. Easy-to-use interfaces with high performance and stability.',
        mobile_f1: 'Android & iOS',
        mobile_f2: 'User-friendly interface',
        mobile_f3: 'Instant notifications',
        mobile_f4: 'API integration',
        portfolio_title: 'Our Work',
        portfolio_subtitle: 'Samples of our completed projects',
        project1_title: 'Dental Clinic System',
        project1_desc: 'Complete ERP system for dental clinics with patient management, appointments, purchases, and reports.',
        project2_title: 'E-Commerce Store',
        project2_desc: 'Complete online store with payment system, shopping cart, and admin dashboard.',
        project3_title: 'Corporate Website',
        project3_desc: 'Professional corporate website with modern design responsive to all devices.',
        pricing_title: 'Pricing Plans',
        pricing_subtitle: 'Choose the plan that fits your needs',
        basic_title: 'Basic',
        pro_title: 'Professional',
        enterprise_title: 'Enterprise',
        per_project: '/ project',
        order_now: 'Order Now',
        basic_f1: 'Static Website',
        basic_f2: '5 Pages',
        basic_f3: 'Responsive Design',
        basic_f4: 'Basic SEO',
        basic_f5: 'Admin Dashboard',
        basic_f6: 'Technical Support',
        pro_f1: 'Dynamic Website',
        pro_f2: '10+ Pages',
        pro_f3: 'Admin Dashboard',
        pro_f4: 'Advanced SEO',
        pro_f5: '3 Months Support',
        pro_f6: 'Mobile App',
        ent_f1: 'Full ERP System',
        ent_f2: 'Website + App',
        ent_f3: 'Full Customization',
        ent_f4: '1 Year Support',
        ent_f5: 'Team Training',
        ent_f6: 'Cloud Hosting',
        contact_title: 'Contact Us',
        contact_subtitle: 'We are here to help you achieve your ideas',
        contact_info: 'Contact Information',
        contact_desc: 'Feel free to contact us for any inquiry or service request. We respond to all messages as soon as possible.',
        phone: 'Phone',
        email: 'Email',
        address: 'Address',
        working_hours: 'Working Hours',
        form_name: 'Full Name',
        form_email: 'Email Address',
        form_service: 'Service Type',
        form_message: 'Your Message',
        send_message: 'Send Message',
        footer_desc: 'Complete digital solutions to grow your business. We offer ERP systems, websites, and mobile apps with the highest quality standards.',
        quick_links: 'Quick Links',
        rights: 'All rights reserved.'
    }
};

// Current language
let currentLang = 'ar';

// DOM Elements
const loader = document.getElementById('loader');
const navbar = document.getElementById('navbar');
const langBtn = document.getElementById('langBtn');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.getElementById('navLinks');
const contactForm = document.getElementById('contactForm');
const toast = document.getElementById('toast');

// Gallery elements
const galleryImages = [
    'assets/dental-01-list.png',
    'assets/dental-02-form1.png',
    'assets/dental-03-form2.png',
    'assets/dental-04-form3.png',
    'assets/dental-05-form4.png',
    'assets/dental-06-purchases.png',
    'assets/dental-07-profit.png',
    'assets/dental-08-calendar.png',
    'assets/dental-09-prothese.png'
];
let currentGalleryIndex = 0;
const galleryImage = document.getElementById('galleryImage');
const galleryCounter = document.getElementById('galleryCounter');
const galleryThumbnails = document.querySelectorAll('.gallery-thumb');
const galleryPrev = document.getElementById('galleryPrev');
const galleryNext = document.getElementById('galleryNext');

// ============================================
// LOADER
// ============================================
function hideLoader() {
    if (loader) {
        loader.classList.add('hidden');
    }
}

// Hide loader when page loads
window.addEventListener('load', () => {
    setTimeout(hideLoader, 500);
});

// Fallback: hide loader after 2 seconds max (in case images fail)
setTimeout(hideLoader, 2000);

// Also hide on DOM ready as backup
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(hideLoader, 1500);
});

// ============================================
// NAVBAR SCROLL EFFECT
// ============================================
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ============================================
// MOBILE MENU
// ============================================
mobileMenuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// ============================================
// LANGUAGE SWITCHER
// ============================================
langBtn.addEventListener('click', () => {
    currentLang = currentLang === 'ar' ? 'en' : 'ar';
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    langBtn.textContent = currentLang === 'ar' ? 'EN' : 'AR';

    // Update all translatable elements
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[currentLang][key]) {
            el.textContent = translations[currentLang][key];
        }
    });

    // Update select options
    const serviceSelect = document.getElementById('service');
    if (serviceSelect) {
        const options = serviceSelect.querySelectorAll('option');
        const optionTexts = currentLang === 'ar' 
            ? ['نظام ERP', 'موقع إلكتروني', 'تطبيق جوال', 'أخرى']
            : ['ERP System', 'Website', 'Mobile App', 'Other'];
        options.forEach((opt, i) => {
            if (optionTexts[i]) opt.textContent = optionTexts[i];
        });
    }
});

// ============================================
// GALLERY
// ============================================
function updateGallery(index) {
    currentGalleryIndex = index;
    galleryImage.src = galleryImages[index];
    galleryCounter.textContent = `${index + 1} / ${galleryImages.length}`;

    galleryThumbnails.forEach((thumb, i) => {
        thumb.classList.toggle('active', i === index);
    });
}

if (galleryPrev) {
    galleryPrev.addEventListener('click', () => {
        const newIndex = currentGalleryIndex === 0 ? galleryImages.length - 1 : currentGalleryIndex - 1;
        updateGallery(newIndex);
    });
}

if (galleryNext) {
    galleryNext.addEventListener('click', () => {
        const newIndex = currentGalleryIndex === galleryImages.length - 1 ? 0 : currentGalleryIndex + 1;
        updateGallery(newIndex);
    });
}

galleryThumbnails.forEach(thumb => {
    thumb.addEventListener('click', () => {
        const index = parseInt(thumb.getAttribute('data-index'));
        updateGallery(index);
    });
});

// Auto slide gallery
setInterval(() => {
    const newIndex = currentGalleryIndex === galleryImages.length - 1 ? 0 : currentGalleryIndex + 1;
    updateGallery(newIndex);
}, 5000);

// ============================================
// CONTACT FORM
// ============================================
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Show toast
        toast.textContent = currentLang === 'ar' ? 'تم الإرسال بنجاح!' : 'Sent successfully!';
        toast.classList.add('show');

        // Reset form
        contactForm.reset();

        // Hide toast after 3 seconds
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    });
}

// ============================================
// SCROLL ANIMATIONS (Fade In)
// ============================================
const fadeElements = document.querySelectorAll('.fade-in');

const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

fadeElements.forEach(el => fadeObserver.observe(el));

// ============================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ============================================
// ACTIVE NAV LINK ON SCROLL
// ============================================
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-links a[href^="#"]');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href') === '#' + current) {
            item.classList.add('active');
        }
    });
});

console.log('AB POWER website loaded successfully! 🚀');
