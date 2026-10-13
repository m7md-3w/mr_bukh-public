import React, { useState, useEffect } from 'react';

type Language = 'en' | 'ar';
type Theme = 'light' | 'dark';
type Tab = 'home' | 'visit' | 'services' | 'about' | 'faq' | 'legal' | 'contact';

interface LocationItem {
  id: string;
  nameEn: string;
  nameAr: string;
  addressEn: string;
  addressAr: string;
  phone: string;
  mapUrl: string;
  logoSvg: string;
}

interface ServiceItem {
  id: string;
  titleEn: string;
  titleAr: string;
  descEn: string;
  descAr: string;
  price: string;
  imageUrl: string;
}

const translations = {
  en: {
    home: 'Home',
    visitUs: 'Visit Us',
    services: 'Services',
    aboutUs: 'About Us',
    faq: 'FAQs',
    legal: 'Legal & Privacy',
    contactUs: 'Contact Us',
    copyright: '© 2026 Enterprise Template. All rights reserved.',
    welcomeTitle: 'Professional & Reliable Solutions',
    welcomeSubtitle: 'Discover our premium offerings, explore our physical branches, and connect with our expert team.',
    exploreServices: 'Explore Services',
    findBranches: 'Find Branches',
    ourPartners: 'Our Trusted Partners & Supporters',
    mainOffice: 'Main Corporate Headquarters',
    callUs: 'Call Us',
    getDirections: 'Get Directions',
    priceTag: 'Starting at',
    missionTitle: 'Our Mission & Vision',
    missionText: 'To deliver unparalleled quality and professional services tailored to regional and global standards, ensuring customer satisfaction and sustainable growth.',
    serviceAreas: 'Service Coverage Areas',
    backToHome: 'Back to Home',
    name: 'Full Name',
    email: 'Email Address',
    message: 'Your Message',
    send: 'Send Message',
    messageSent: 'Thank you! Your message has been saved locally.',
  },
  ar: {
    home: 'الرئيسية',
    visitUs: 'زورونا',
    services: 'خدماتنا',
    aboutUs: 'من نحن',
    faq: 'الأسئلة الشائعة',
    legal: 'الشروط والأحكام',
    contactUs: 'اتصل بنا',
    copyright: '© 2026 قالب المؤسسة. جميع الحقوق محفوظة.',
    welcomeTitle: 'حلول مهنية وموثوقة',
    welcomeSubtitle: 'اكتشف عروضنا المميزة، واستكشف فروعنا الفعلية، وتواصل مع فريقنا الخبير.',
    exploreServices: 'استكشف الخدمات',
    findBranches: 'ابحث عن الفروع',
    ourPartners: 'شركاؤنا وداعمونا الموثوقون',
    mainOffice: 'المقر الرئيسي للشركات',
    callUs: 'اتصل بنا',
    getDirections: 'الحصول على الاتجاهات',
    priceTag: 'تبدأ من',
    missionTitle: 'مهمتنا ورؤيتنا',
    missionText: 'تقديم جودة لا مثيل لها وخدمات احترافية مصممة خصيصاً وفقاً للمعايير الإقليمية والعالمية، مما يضمن رضا العملاء والنمو المستدام.',
    serviceAreas: 'مناطق تغطية الخدمة',
    backToHome: 'العودة للرئيسية',
    name: 'الاسم الكامل',
    email: 'البريد الإلكتروني',
    message: 'رسالتك',
    send: 'إرسال الرسالة',
    messageSent: 'شكراً لك! تم حفظ رسالتك محلياً بنجاح.',
  }
};

const localLocations: LocationItem[] = [
  {
    id: 'loc-1',
    nameEn: 'Main Downtown Branch',
    nameAr: 'فرع وسط المدينة الرئيسي',
    addressEn: '100 King Fahd Road, Riyadh, Saudi Arabia',
    addressAr: '100 طريق الملك فهد، الرياض، المملكة العربية السعودية',
    phone: '+966 11 234 5678',
    mapUrl: 'https://maps.google.com',
    logoSvg: '🏢'
  },
  {
    id: 'loc-2',
    nameEn: 'Northern Business Hub',
    nameAr: 'مركز الأعمال الشمالي',
    addressEn: '45 Olaya District, Riyadh, Saudi Arabia',
    addressAr: '45 حي العليا، الرياض، المملكة العربية السعودية',
    phone: '+966 11 876 5432',
    mapUrl: 'https://maps.google.com',
    logoSvg: '🏛️'
  }
];

const localServices: ServiceItem[] = [
  {
    id: 'serv-1',
    titleEn: 'Strategic Business Consulting',
    titleAr: 'استشارات الأعمال الإستراتيجية',
    descEn: 'Comprehensive guidance on corporate structuring, market entry, and operational efficiency.',
    descAr: 'إرشادات شاملة حول هيكلة الشركات، ودخول السوق، والكفاءة التشغيلية.',
    price: '$1,200 / session',
    imageUrl: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'serv-2',
    titleEn: 'Digital Transformation Audit',
    titleAr: 'تدقيق التحول الرقمي',
    descEn: 'Evaluate your legacy workflows and transition seamlessly into modern cloud architectures.',
    descAr: 'تقييم سير العمل القديم والانتقال بسلاسة إلى بنيات السحابة الحديثة.',
    price: '$2,500 / project',
    imageUrl: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'serv-3',
    titleEn: 'Enterprise Security Compliance',
    titleAr: 'امتثال أمن المؤسسات',
    descEn: 'Rigorous security reviews and policy enforcement to safeguard critical assets.',
    descAr: 'مراجعات أمنية صارمة وتطبيق السياسات لحماية الأصول الحيوية.',
    price: '$3,100 / audit',
    imageUrl: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=600&q=80'
  }
];

const partnersList = [
  { name: 'Global Tech Corp', logo: '🌐' },
  { name: 'Apex Solutions', logo: '⚡' },
  { name: 'Vanguard Systems', logo: '🛡️' },
  { name: 'Zenith Ventures', logo: '🚀' }
];

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    return (localStorage.getItem('app_lang') as Language) || 'en';
  });
  
  const [theme, setTheme] = useState<Theme>(() => {
    return (localStorage.getItem('app_theme') as Theme) || 'light';
  });

  const [currentTab, setCurrentTab] = useState<Tab>('home');
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('app_lang', lang);
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    localStorage.setItem('app_theme', theme);
  }, [theme]);

  const t = translations[lang];

  const renderNavbar = () => (
    <header className={`sticky top-0 z-40 backdrop-blur-md border-b transition-colors duration-200 ${
      theme === 'dark' ? 'bg-gray-900/90 border-gray-800 text-gray-100' : 'bg-white/90 border-gray-200 text-gray-800'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Logo and Brand */}
        <div className="flex items-center space-x-3 rtl:space-x-reverse cursor-pointer" onClick={() => setCurrentTab('home')}>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold text-xl shadow-md">
            E
          </div>
          <span className="font-bold text-lg tracking-tight">EnterpriseCorp</span>
        </div>

        {/* Desktop Nav Items */}
        <nav className="hidden md:flex items-center space-x-6 rtl:space-x-reverse font-medium">
          <button onClick={() => setCurrentTab('home')} className={`transition-colors hover:text-blue-600 ${currentTab === 'home' ? 'text-blue-600 font-semibold' : ''}`}>{t.home}</button>
          <button onClick={() => setCurrentTab('visit')} className={`transition-colors hover:text-blue-600 ${currentTab === 'visit' ? 'text-blue-600 font-semibold' : ''}`}>{t.visitUs}</button>
          <button onClick={() => setCurrentTab('services')} className={`transition-colors hover:text-blue-600 ${currentTab === 'services' ? 'text-blue-600 font-semibold' : ''}`}>{t.services}</button>
          <button onClick={() => setCurrentTab('about')} className={`transition-colors hover:text-blue-600 ${currentTab === 'about' ? 'text-blue-600 font-semibold' : ''}`}>{t.aboutUs}</button>
        </nav>

        {/* Controls: Language, Theme & Mobile Menu Button */}
        <div className="flex items-center space-x-3 rtl:space-x-reverse">
          {/* Language Toggle */}
          <button 
            onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${
              theme === 'dark' ? 'border-gray-700 hover:bg-gray-800 text-gray-200' : 'border-gray-300 hover:bg-gray-100 text-gray-700'
            }`}
          >
            {lang === 'en' ? 'العربية' : 'English'}
          </button>

          {/* Theme Toggle */}
          <button 
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
            className={`p-2 rounded-lg border transition-all ${
              theme === 'dark' ? 'border-gray-700 hover:bg-gray-800 text-yellow-400' : 'border-gray-300 hover:bg-gray-100 text-gray-600'
            }`}
            aria-label="Toggle Theme"
          >
            {theme === 'light' ? '🌙' : '☀️'}
          </button>

          {/* Mobile Hamburger Button */}
          <button 
            onClick={() => setIsDrawerOpen(true)}
            className="md:hidden p-2 rounded-lg border border-gray-300 dark:border-gray-700"
            aria-label="Open Drawer"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
            </svg>
          </button>
        </div>
      </div>
    </header>
  );

  const renderDrawer = () => {
    if (!isDrawerOpen) return null;
    return (
      <div className="fixed inset-0 z-50 flex">
        {/* Backdrop */}
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsDrawerOpen(false)}></div>

        {/* Drawer Panel */}
        <div className={`relative w-72 max-w-full h-full shadow-2xl flex flex-col z-10 transition-transform ${
          theme === 'dark' ? 'bg-gray-900 text-gray-100' : 'bg-white text-gray-800'
        }`}>
          <div className="p-4 flex items-center justify-between border-b dark:border-gray-800">
            <span className="font-bold text-lg">Menu</span>
            <button 
              onClick={() => setIsDrawerOpen(false)}
              className="p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-800"
            >
              ✕
            </button>
          </div>
          <div className="flex-1 p-4 space-y-3 flex flex-col">
            <button 
              onClick={() => { setCurrentTab('home'); setIsDrawerOpen(false); }}
              className={`w-full text-left rtl:text-right px-4 py-3 rounded-xl font-medium transition-colors ${currentTab === 'home' ? 'bg-blue-600 text-white' : 'hover:bg-gray-100 dark:hover:bg-gray-800'}`}
            >
              {t.home}
            </button>
            <button 
              onClick={() => { setCurrentTab('visit'); setIsDrawerOpen(false); }}
              className={`w-full text-left rtl:text-right px-4 py-3 rounded-xl font-medium transition-colors ${currentTab === 'visit' ? 'bg-blue-600 text-white' : 'hover:bg-gray-100 dark:hover:bg-gray-800'}`}
            >
              {t.visitUs}
            </button>
            <button 
              onClick={() => { setCurrentTab('services'); setIsDrawerOpen(false); }}
              className={`w-full text-left rtl:text-right px-4 py-3 rounded-xl font-medium transition-colors ${currentTab === 'services' ? 'bg-blue-600 text-white' : 'hover:bg-gray-100 dark:hover:bg-gray-800'}`}
            >
              {t.services}
            </button>
            <button 
              onClick={() => { setCurrentTab('about'); setIsDrawerOpen(false); }}
              className={`w-full text-left rtl:text-right px-4 py-3 rounded-xl font-medium transition-colors ${currentTab === 'about' ? 'bg-blue-600 text-white' : 'hover:bg-gray-100 dark:hover:bg-gray-800'}`}
            >
              {t.aboutUs}
            </button>
            <button 
              onClick={() => { setCurrentTab('faq'); setIsDrawerOpen(false); }}
              className={`w-full text-left rtl:text-right px-4 py-3 rounded-xl font-medium transition-colors ${currentTab === 'faq' ? 'bg-blue-600 text-white' : 'hover:bg-gray-100 dark:hover:bg-gray-800'}`}
            >
              {t.faq}
            </button>
          </div>
          <div className="p-4 border-t dark:border-gray-800 text-xs text-center opacity-70">
            {t.copyright}
          </div>
        </div>
      </div>
    );
  };

  const renderHomeView = () => (
    <div className="space-y-12 py-8">
      {/* Hero Section */}
      <div className={`rounded-3xl p-8 sm:p-12 border shadow-lg transition-all ${
        theme === 'dark' ? 'bg-gray-800/60 border-gray-700' : 'bg-white/80 border-gray-200'
      }`}>
        <div className="max-w-3xl space-y-6">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300">
            Enterprise Grade Template
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
            {t.welcomeTitle}
          </h1>
          <p className="text-lg opacity-80 leading-relaxed">
            {t.welcomeSubtitle}
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <button 
              onClick={() => setCurrentTab('services')}
              className="px-6 py-3 rounded-xl font-semibold bg-blue-600 hover:bg-blue-700 text-white shadow-lg transition-transform hover:-translate-y-0.5"
            >
              {t.exploreServices}
            </button>
            <button 
              onClick={() => setCurrentTab('visit')}
              className={`px-6 py-3 rounded-xl font-semibold border transition-all ${
                theme === 'dark' ? 'border-gray-600 hover:bg-gray-700 text-white' : 'border-gray-300 hover:bg-gray-100 text-gray-800'
              }`}
            >
              {t.findBranches}
            </button>
          </div>
        </div>
      </div>

      {/* Partners / Supporters Section */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-center">{t.ourPartners}</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {partnersList.map((partner, idx) => (
            <div key={idx} className={`p-6 rounded-2xl border text-center flex flex-col items-center justify-center space-y-2 shadow-sm ${
              theme === 'dark' ? 'bg-gray-800/40 border-gray-700' : 'bg-white/60 border-gray-200'
            }`}>
              <span className="text-3xl">{partner.logo}</span>
              <span className="font-semibold text-sm">{partner.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderVisitView = () => (
    <div className="space-y-8 py-8">
      <div>
        <h1 className="text-3xl font-extrabold">{t.visitUs}</h1>
        <p className="opacity-80 mt-2">Explore our branch locations, contact numbers, and get instant directions.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {localLocations.map((loc) => (
          <div key={loc.id} className={`rounded-2xl p-6 border shadow-md flex flex-col justify-between space-y-4 ${
            theme === 'dark' ? 'bg-gray-800/60 border-gray-700' : 'bg-white/80 border-gray-200'
          }`}>
            <div className="flex items-start space-x-4 rtl:space-x-reverse">
              <div className="text-4xl p-3 rounded-xl bg-blue-50 dark:bg-blue-900/40">{loc.logoSvg}</div>
              <div className="space-y-1">
                <h3 className="text-xl font-bold">{lang === 'ar' ? loc.nameAr : loc.nameEn}</h3>
                <p className="text-sm opacity-70">{lang === 'ar' ? loc.addressAr : loc.addressEn}</p>
              </div>
            </div>

            <div className="pt-4 border-t dark:border-gray-700 flex flex-wrap items-center justify-between gap-4">
              <a href={`tel:${loc.phone}`} className="text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline">
                📞 {loc.phone}
              </a>
              <a 
                href={loc.mapUrl} 
                target="_blank" 
                rel="noreferrer"
                className="px-4 py-2 rounded-xl text-xs font-bold bg-blue-600 text-white hover:bg-blue-700 transition-colors"
              >
                {t.getDirections} ↗
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderServicesView = () => (
    <div className="space-y-8 py-8">
      <div>
        <h1 className="text-3xl font-extrabold">{t.services}</h1>
        <p className="opacity-80 mt-2">Browse our high-tier offerings and packages designed for peak business efficiency.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {localServices.map((service) => (
          <div key={service.id} className={`rounded-2xl border overflow-hidden shadow-md flex flex-col ${
            theme === 'dark' ? 'bg-gray-800/60 border-gray-700' : 'bg-white/80 border-gray-200'
          }`}>
            <img src={service.imageUrl} alt={service.titleEn} className="w-full h-48 object-cover" />
            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <h3 className="text-xl font-bold">{lang === 'ar' ? service.titleAr : service.titleEn}</h3>
                <p className="text-sm opacity-75">{lang === 'ar' ? service.descAr : service.descEn}</p>
              </div>
              <div className="pt-4 border-t dark:border-gray-700 flex items-center justify-between">
                <span className="text-xs font-semibold opacity-70">{t.priceTag}</span>
                <span className="text-lg font-bold text-blue-600 dark:text-blue-400">{service.price}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderAboutView = () => (
    <div className="space-y-8 py-8">
      <div className={`rounded-3xl p-8 sm:p-12 border shadow-lg space-y-6 ${
        theme === 'dark' ? 'bg-gray-800/60 border-gray-700' : 'bg-white/80 border-gray-200'
      }`}>
        <h1 className="text-3xl font-extrabold">{t.aboutUs}</h1>
        <p className="text-lg opacity-80 leading-relaxed">
          {t.missionText}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className={`rounded-2xl p-6 border shadow-sm space-y-4 ${
          theme === 'dark' ? 'bg-gray-800/60 border-gray-700' : 'bg-white/80 border-gray-200'
        }`}>
          <h3 className="text-xl font-bold">{t.serviceAreas}</h3>
          <ul className="list-disc list-inside space-y-2 opacity-80 text-sm">
            <li>Riyadh Central Region</li>
            <li>Jeddah & Western Province</li>
            <li>Dammam & Eastern Province</li>
            <li>Global Remote Consulting</li>
          </ul>
        </div>

        <div className={`rounded-2xl p-6 border shadow-sm space-y-4 ${
          theme === 'dark' ? 'bg-gray-800/60 border-gray-700' : 'bg-white/80 border-gray-200'
        }`}>
          <h3 className="text-xl font-bold">{t.mainOffice}</h3>
          <p className="text-sm opacity-80 leading-relaxed">
            100 King Fahd Road, Business Tower, Suite 402<br />
            Riyadh, Saudi Arabia<br />
            Email: contact@enterprise.template
          </p>
        </div>
      </div>
    </div>
  );

  const renderFaqView = () => (
    <div className="space-y-6 py-8 max-w-3xl mx-auto">
      <h1 className="text-3xl font-extrabold">{t.faq}</h1>
      <div className="space-y-4">
        <div className={`p-6 rounded-2xl border ${theme === 'dark' ? 'bg-gray-800/60 border-gray-700' : 'bg-white/80 border-gray-200'}`}>
          <h3 className="font-bold mb-2">How can I book a service consultation?</h3>
          <p className="text-sm opacity-80">Services shown are for display. You can visit our branches or reach out directly through our contact button.</p>
        </div>
        <div className={`p-6 rounded-2xl border ${theme === 'dark' ? 'bg-gray-800/60 border-gray-700' : 'bg-white/80 border-gray-200'}`}>
          <h3 className="font-bold mb-2">Are my preferences stored securely?</h3>
          <p className="text-sm opacity-80">Yes, your theme, language, and form inputs are safely retained in your local browser storage.</p>
        </div>
      </div>
    </div>
  );

  const renderLegalView = () => (
    <div className="space-y-6 py-8 max-w-3xl mx-auto">
      <h1 className="text-3xl font-extrabold">{t.legal}</h1>
      <div className={`p-6 rounded-2xl border space-y-4 text-sm opacity-80 leading-relaxed ${theme === 'dark' ? 'bg-gray-800/60 border-gray-700' : 'bg-white/80 border-gray-200'}`}>
        <p>All content included on this template is for structural and demonstration purposes. Users may adapt this codebase for production applications.</p>
        <p>Compliance with regional data protection acts is fully supported via local client-side state handling.</p>
      </div>
    </div>
  );

  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMsg, setContactMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    localStorage.setItem('last_contact', JSON.stringify({ name: contactName, email: contactEmail, date: new Date().toISOString() }));
  };

  const renderContactView = () => (
    <div className="space-y-6 py-8 max-w-xl mx-auto">
      <h1 className="text-3xl font-extrabold">{t.contactUs}</h1>
      {submitted ? (
        <div className="p-6 rounded-2xl bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-200 border border-green-300">
          {t.messageSent}
        </div>
      ) : (
        <form onSubmit={handleContactSubmit} className={`p-8 rounded-2xl border shadow-md space-y-4 ${
          theme === 'dark' ? 'bg-gray-800/60 border-gray-700' : 'bg-white/80 border-gray-200'
        }`}>
          <div>
            <label className="block text-xs font-semibold uppercase mb-1">{t.name}</label>
            <input 
              type="text" 
              required 
              value={contactName}
              onChange={(e) => setContactName(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border dark:bg-gray-900 dark:border-gray-700" 
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase mb-1">{t.email}</label>
            <input 
              type="email" 
              required 
              value={contactEmail}
              onChange={(e) => setContactEmail(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border dark:bg-gray-900 dark:border-gray-700" 
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase mb-1">{t.message}</label>
            <textarea 
              rows={4} 
              required 
              value={contactMsg}
              onChange={(e) => setContactMsg(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border dark:bg-gray-900 dark:border-gray-700"
            ></textarea>
          </div>
          <button type="submit" className="w-full py-3 rounded-xl font-bold bg-blue-600 hover:bg-blue-700 text-white shadow-lg transition-transform hover:-translate-y-0.5">
            {t.send}
          </button>
        </form>
      )}
    </div>
  );

  const renderFooter = () => (
    <footer className={`border-t mt-16 py-12 transition-colors duration-200 ${
      theme === 'dark' ? 'bg-gray-900/90 border-gray-800 text-gray-400' : 'bg-gray-50 border-gray-200 text-gray-600'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center space-x-3 rtl:space-x-reverse">
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold text-sm">
            E
          </div>
          <span className="font-bold text-sm">{t.copyright}</span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 text-sm font-medium">
          <button onClick={() => setCurrentTab('faq')} className="hover:text-blue-600">{t.faq}</button>
          <button onClick={() => setCurrentTab('legal')} className="hover:text-blue-600">{t.legal}</button>
          <button onClick={() => setCurrentTab('contact')} className="hover:text-blue-600">{t.contactUs}</button>
        </div>
      </div>
    </footer>
  );

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-200 ${
      theme === 'dark' ? 'bg-gray-950 text-gray-100' : 'bg-slate-50 text-gray-800'
    }`} style={{
      backgroundImage: theme === 'dark' 
        ? 'radial-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px)' 
        : 'radial-gradient(rgba(0, 0, 0, 0.05) 1px, transparent 1px)',
      backgroundSize: '24px 24px'
    }}>
      {renderNavbar()}
      {renderDrawer()}

      {/* Main Content Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
        {currentTab === 'home' && renderHomeView()}
        {currentTab === 'visit' && renderVisitView()}
        {currentTab === 'services' && renderServicesView()}
        {currentTab === 'about' && renderAboutView()}
        {currentTab === 'faq' && renderFaqView()}
        {currentTab === 'legal' && renderLegalView()}
        {currentTab === 'contact' && renderContactView()}
      </main>

      {/* Floating Contact Button */}
      <button 
        onClick={() => setCurrentTab('contact')}
        className="fixed bottom-6 right-6 z-40 bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-full shadow-2xl flex items-center justify-center hover:scale-105 transition-all group"
        aria-label="Contact Us"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"></path>
        </svg>
      </button>

      {renderFooter()}
    </div>
  );
}