<script setup lang="ts">
import { ref, watch } from 'vue';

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
    copyright: '.© 2026 جميع الحقوق محفوظة',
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

// Reactive State
const lang = ref<Language>((localStorage.getItem('app_lang') as Language) || 'en');
const theme = ref<Theme>((localStorage.getItem('app_theme') as Theme) || 'light');
const currentTab = ref<Tab>('home');
const isDrawerOpen = ref(false);
const logoPath = './assets/logo.png'

// Form State
const contactName = ref('');
const contactEmail = ref('');
const contactMsg = ref('');
const submitted = ref(false);

// Watchers for side-effects
watch(lang, (newLang) => {
  localStorage.setItem('app_lang', newLang);
  document.documentElement.dir = newLang === 'ar' ? 'rtl' : 'ltr';
  document.documentElement.lang = newLang;
}, { immediate: true });

watch(theme, (newTheme) => {
  localStorage.setItem('app_theme', newTheme);
});

const handleContactSubmit = (e: Event) => {
  e.preventDefault();
  submitted.value = true;
  localStorage.setItem('last_contact', JSON.stringify({ name: contactName.value, email: contactEmail.value, date: new Date().toISOString() }));
};
</script>

<template>
  <div class="min-h-screen flex flex-col transition-colors duration-200 bg-[var(--bg)] text-[var(--text)]" :style="{
    backgroundImage: theme === 'dark' 
      ? 'radial-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px)' 
      : 'radial-gradient(rgba(0, 0, 0, 0.05) 1px, transparent 1px)',
    backgroundSize: '24px 24px'
  }">
    
    <!-- Navbar -->
    <header dir="ltr" class="sticky top-0 z-40 backdrop-blur-md border-b transition-colors duration-200 bg-[var(--bg)]/90 border-[var(--border)] text-[var(--text)]">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        <!-- Logo and Brand -->
        <div class="flex items-center space-x-3 cursor-pointer" @click="currentTab = 'home'">
          <div class="w-10 h-10 rounded-xl flex items-center justify-center shadow-md">
            <!-- <div class="w-10 h-10 rounded-xl bg-[var(--accent)] flex items-center justify-center shadow-md overflow-hidden"> -->
            <img :src="logoPath" alt="Logo" class="w-10 h-10 object-contain" />
          </div>
          <span class="font-bold text-lg tracking-tight text-(--text-h)">Mister Bukhari</span>
        </div>

        <!-- Desktop Nav Items -->
        <nav    class  = "hidden md:flex items-center gap-8 font-medium">
        <button @click = "currentTab = 'visit'"    :class = "{ 'text-[var(--accent)] text-lg font-semibold': currentTab === 'visit'    }" class = "transition-colors hover:text-[var(--accent)]">{{ translations[lang].visitUs }}</button>
        <button @click = "currentTab = 'home'"     :class = "{ 'text-[var(--accent)] text-lg font-semibold': currentTab === 'home'     }" class = "transition-colors hover:text-[var(--accent)]">{{ translations[lang].home }}</button>
        <button @click = "currentTab = 'services'" :class = "{ 'text-[var(--accent)] text-lg font-semibold': currentTab === 'services' }" class = "transition-colors hover:text-[var(--accent)]">{{ translations[lang].services }}</button>
        </nav>

        <!-- Controls -->
        <div class="flex items-center space-x-3">
          <button 
            @click="lang = lang === 'en' ? 'ar' : 'en'"
            class="px-3 py-1.5 rounded-lg text-xs font-bold border border-[var(--border)] hover:bg-[var(--accent-bg)] text-[var(--text)] transition-all"
          >
            {{ lang === 'en' ? 'العربية' : 'English' }}
          </button>

          <button 
            @click="theme = theme === 'light' ? 'dark' : 'light'"
            class="p-2 rounded-lg border border-[var(--border)] hover:bg-[var(--accent-bg)] text-[var(--text)] transition-all"
            aria-label="Toggle Theme"
          >
            {{ theme === 'light' ? '🌙' : '☀️' }}
          </button>

          <button 
            @click="isDrawerOpen = true"
            class="md:hidden p-2 rounded-lg border border-[var(--border)] text-[var(--text)]"
            aria-label="Open Drawer"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
            </svg>
          </button>
        </div>
      </div>
    </header>

    <!-- Mobile Drawer -->
    <div v-if="isDrawerOpen" dir="rtl" class="fixed inset-0 z-50 flex">
      <div class="fixed inset-0 bg-black/50 backdrop-blur-sm" @click="isDrawerOpen = false"></div>
      <div class="relative w-72 max-w-full h-full shadow-2xl flex flex-col z-10 transition-transform bg-[var(--bg)] text-[var(--text)]">
        <div class="p-4 flex items-center justify-between border-b border-[var(--border)]">
          <span class="font-bold text-lg text-[var(--text-h)]">Menu</span>          
          <button 
            @click="theme = theme === 'light' ? 'dark' : 'light'"
            class="p-2 rounded-lg border border-[var(--border)] hover:bg-[var(--accent-bg)] text-[var(--text)] transition-all"
            aria-label="Toggle Theme"
          >
            {{ theme === 'light' ? '🌙' : '☀️' }}
          </button>
          <button 
            @click="lang = lang === 'en' ? 'ar' : 'en'"
            class="px-4 py-2 rounded-lg text-xs font-bold border border-[var(--border)] hover:bg-[var(--accent-bg)] text-[var(--text)] transition-all"
          >
            {{ lang === 'en' ? 'العربية' : 'English' }}
          </button>
          <button @click="isDrawerOpen = false" class="p-2 rounded-lg hover:bg-[var(--accent-bg)] text-[var(--text)]">✕</button>
        </div>
        <div class="flex-1 p-4 space-y-3 flex flex-col">
          <button @click="currentTab = 'home'; isDrawerOpen = false" :class="currentTab === 'home' ? 'bg-[var(--accent)] text-white' : 'hover:bg-[var(--accent-bg)]'" class="w-full text-left rtl:text-right px-4 py-3 rounded-xl font-medium transition-colors">{{ translations[lang].home }}</button>
          <button @click="currentTab = 'visit'; isDrawerOpen = false" :class="currentTab === 'visit' ? 'bg-[var(--accent)] text-white' : 'hover:bg-[var(--accent-bg)]'" class="w-full text-left rtl:text-right px-4 py-3 rounded-xl font-medium transition-colors">{{ translations[lang].visitUs }}</button>
          <button @click="currentTab = 'services'; isDrawerOpen = false" :class="currentTab === 'services' ? 'bg-[var(--accent)] text-white' : 'hover:bg-[var(--accent-bg)]'" class="w-full text-left rtl:text-right px-4 py-3 rounded-xl font-medium transition-colors">{{ translations[lang].services }}</button>
          
          <!-- <span role="separator" class="text-[var(--border)] select-none" aria-hidden="true">•</span> -->
          <span role="separator" class="w-full h-px bg-[var(--border)] select-none" aria-hidden="true"></span>
          
          <button @click="currentTab = 'about'; isDrawerOpen = false" :class="currentTab === 'about' ? 'bg-[var(--accent)] text-white' : 'hover:bg-[var(--accent-bg)]'" class="w-full text-left rtl:text-right px-4 py-3 rounded-xl font-medium transition-colors">{{ translations[lang].aboutUs }}</button>
          <button @click="currentTab = 'faq'; isDrawerOpen = false" :class="currentTab === 'faq' ? 'bg-[var(--accent)] text-white' : 'hover:bg-[var(--accent-bg)]'" class="w-full text-left rtl:text-right px-4 py-3 rounded-xl font-medium transition-colors">{{ translations[lang].faq }}</button>
        </div>
        <div class="p-4 border-t border-[var(--border)] text-xs text-center opacity-70">
          {{ translations[lang].copyright }}
        </div>
      </div>
    </div>

    <!-- Main Content Views -->
    <main class="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
      
      <!-- Home View -->
      <div v-if="currentTab === 'home'" class="space-y-12 py-8">
        <div class="rounded-3xl p-8 sm:p-12 border shadow-lg transition-all bg-[var(--bg)] border-[var(--border)]">
          <div class="max-w-3xl space-y-6">
            <span class="inline-block px-4 py-1.5 rounded-full text-xs font-semibold bg-[var(--accent-bg)] text-[var(--accent)]">
              Enterprise Grade Template
            </span>
            <h1 class="text-4xl sm:text-5xl font-extrabold tracking-tight text-[var(--text-h)]">
              {{ translations[lang].welcomeTitle }}
            </h1>
            <p class="text-lg opacity-80 leading-relaxed">
              {{ translations[lang].welcomeSubtitle }}
            </p>
            <div class="flex flex-wrap gap-4 pt-4">
              <button @click="currentTab = 'services'" class="px-6 py-3 rounded-xl font-semibold bg-[var(--accent)] hover:opacity-90 text-white shadow-lg transition-transform hover:-translate-y-0.5">
                {{ translations[lang].exploreServices }}
              </button>
              <button @click="currentTab = 'visit'" class="px-6 py-3 rounded-xl font-semibold border border-[var(--border)] hover:bg-[var(--accent-bg)] transition-all text-[var(--text)]">
                {{ translations[lang].findBranches }}
              </button>
            </div>
          </div>
        </div>

        <div class="space-y-6">
          <h2 class="text-2xl font-bold text-center text-[var(--text-h)]">{{ translations[lang].ourPartners }}</h2>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div v-for="(partner, idx) in partnersList" :key="idx" class="p-6 rounded-2xl border text-center flex flex-col items-center justify-center space-y-2 shadow-sm bg-[var(--bg)] border-[var(--border)]">
              <span class="text-3xl">{{ partner.logo }}</span>
              <span class="font-semibold text-sm text-[var(--text-h)]">{{ partner.name }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Visit View -->
      <div v-if="currentTab === 'visit'" class="space-y-8 py-8">
        <div>
          <h1 class="text-3xl font-extrabold text-[var(--text-h)]">{{ translations[lang].visitUs }}</h1>
          <p class="opacity-80 mt-2">Explore our branch locations, contact numbers, and get instant directions.</p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div v-for="loc in localLocations" :key="loc.id" class="rounded-2xl p-6 border shadow-md flex flex-col justify-between space-y-4 bg-[var(--bg)] border-[var(--border)]">
            <div class="flex items-start space-x-4">
              <div class="text-4xl p-3 rounded-xl bg-[var(--accent-bg)]">{{ loc.logoSvg }}</div>
              <div class="space-y-1">
                <h3 class="text-xl font-bold text-[var(--text-h)]">{{ lang === 'ar' ? loc.nameAr : loc.nameEn }}</h3>
                <p class="text-sm opacity-70">{{ lang === 'ar' ? loc.addressAr : loc.addressEn }}</p>
              </div>
            </div>
            <div class="pt-4 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-4">
              <a :href="`tel:${loc.phone}`" class="text-sm font-semibold text-[var(--accent)] hover:underline">📞 {{ loc.phone }}</a>
              <a :href="loc.mapUrl" target="_blank" rel="noreferrer" class="px-4 py-2 rounded-xl text-xs font-bold bg-[var(--accent)] text-white hover:opacity-90 transition-colors">
                {{ translations[lang].getDirections }} ↗
              </a>
            </div>
          </div>
        </div>
      </div>

      <!-- Services View -->
      <div v-if="currentTab === 'services'" class="space-y-8 py-8">
        <div>
          <h1 class="text-3xl font-extrabold text-[var(--text-h)]">{{ translations[lang].services }}</h1>
          <p class="opacity-80 mt-2">Browse our high-tier offerings and packages designed for peak business efficiency.</p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div v-for="service in localServices" :key="service.id" class="rounded-2xl border overflow-hidden shadow-md flex flex-col bg-[var(--bg)] border-[var(--border)]">
            <img :src="service.imageUrl" :alt="service.titleEn" class="w-full h-48 object-cover" />
            <div class="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div class="space-y-2">
                <h3 class="text-xl font-bold text-[var(--text-h)]">{{ lang === 'ar' ? service.titleAr : service.titleEn }}</h3>
                <p class="text-sm opacity-75">{{ lang === 'ar' ? service.descAr : service.descEn }}</p>
              </div>
              <div class="pt-4 border-t border-[var(--border)] flex items-center justify-between">
                <span class="text-xs font-semibold opacity-70">{{ translations[lang].priceTag }}</span>
                <span class="text-lg font-bold text-[var(--accent)]">{{ service.price }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- About View -->
      <div v-if="currentTab === 'about'" class="space-y-8 py-8">
        <div class="rounded-3xl p-8 sm:p-12 border shadow-lg space-y-6 bg-[var(--bg)] border-[var(--border)]">
          <h1 class="text-3xl font-extrabold text-[var(--text-h)]">{{ translations[lang].aboutUs }}</h1>
          <p class="text-lg opacity-80 leading-relaxed">{{ translations[lang].missionText }}</p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="rounded-2xl p-6 border shadow-sm space-y-4 bg-[var(--bg)] border-[var(--border)]">
            <h3 class="text-xl font-bold text-[var(--text-h)]">{{ translations[lang].serviceAreas }}</h3>
            <ul class="list-disc list-inside space-y-2 opacity-80 text-sm">
              <li>Riyadh Central Region</li>
              <li>Jeddah & Western Province</li>
              <li>Dammam & Eastern Province</li>
              <li>Global Remote Consulting</li>
            </ul>
          </div>
          <div class="rounded-2xl p-6 border shadow-sm space-y-4 bg-[var(--bg)] border-[var(--border)]">
            <h3 class="text-xl font-bold text-[var(--text-h)]">{{ translations[lang].mainOffice }}</h3>
            <p class="text-sm opacity-80 leading-relaxed">
              100 King Fahd Road, Business Tower, Suite 402<br />
              Riyadh, Saudi Arabia<br />
              Email: contact@enterprise.template
            </p>
          </div>
        </div>
      </div>

      <!-- FAQ View -->
      <div v-if="currentTab === 'faq'" class="space-y-6 py-8 max-w-3xl mx-auto">
        <h1 class="text-3xl font-extrabold text-[var(--text-h)]">{{ translations[lang].faq }}</h1>
        <div class="space-y-4">
          <div class="p-6 rounded-2xl border bg-[var(--bg)] border-[var(--border)]">
            <h3 class="font-bold mb-2 text-[var(--text-h)]">How can I book a service consultation?</h3>
            <p class="text-sm opacity-80">Services shown are for display. You can visit our branches or reach out directly through our contact button.</p>
          </div>
          <div class="p-6 rounded-2xl border bg-[var(--bg)] border-[var(--border)]">
            <h3 class="font-bold mb-2 text-[var(--text-h)]">Are my preferences stored securely?</h3>
            <p class="text-sm opacity-80">Yes, your theme, language, and form inputs are safely retained in your local browser storage.</p>
          </div>
        </div>
      </div>

      <!-- Legal View -->
      <div v-if="currentTab === 'legal'" class="space-y-6 py-8 max-w-3xl mx-auto">
        <h1 class="text-3xl font-extrabold text-[var(--text-h)]">{{ translations[lang].legal }}</h1>
        <div class="p-6 rounded-2xl border space-y-4 text-sm opacity-80 leading-relaxed bg-[var(--bg)] border-[var(--border)]">
          <p>All content included on this template is for structural and demonstration purposes. Users may adapt this codebase for production applications.</p>
          <p>Compliance with regional data protection acts is fully supported via local client-side state handling.</p>
        </div>
      </div>

      <!-- Contact View -->
      <div v-if="currentTab === 'contact'" class="space-y-6 py-8 max-w-xl mx-auto">
        <h1 class="text-3xl font-extrabold text-[var(--text-h)]">{{ translations[lang].contactUs }}</h1>
        <div v-if="submitted" class="p-6 rounded-2xl bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-200 border border-green-300">
          {{ translations[lang].messageSent }}
        </div>
        <form v-else @submit="handleContactSubmit" class="p-8 rounded-2xl border shadow-md space-y-4 bg-[var(--bg)] border-[var(--border)]">
          <div>
            <label class="block text-xs font-semibold uppercase mb-1 text-[var(--text-h)]">{{ translations[lang].name }}</label>
            <input type="text" required v-model="contactName" class="w-full px-4 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--bg)] text-[var(--text)]" />
          </div>
          <div>
            <label class="block text-xs font-semibold uppercase mb-1 text-[var(--text-h)]">{{ translations[lang].email }}</label>
            <input type="email" required v-model="contactEmail" class="w-full px-4 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--bg)] text-[var(--text)]" />
          </div>
          <div>
            <label class="block text-xs font-semibold uppercase mb-1 text-[var(--text-h)]">{{ translations[lang].message }}</label>
            <textarea rows="4" required v-model="contactMsg" class="w-full px-4 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--bg)] text-[var(--text)]"></textarea>
          </div>
          <button type="submit" class="w-full py-3 rounded-xl font-bold bg-[var(--accent)] hover:opacity-90 text-white shadow-lg transition-transform hover:-translate-y-0.5">
            {{ translations[lang].send }}
          </button>
        </form>
      </div>

    </main>

    <!-- Floating Contact Button -->
    <button 
      @click="currentTab = 'contact'"
      class="fixed bottom-35 right-4 z-40 bg-[var(--accent)] hover:opacity-90 text-white p-4 rounded-full shadow-2xl flex items-center justify-center hover:scale-105 transition-all group"
      aria-label="Contact Us"
    >
      <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"></path>
      </svg>
    </button>

    <!-- Footer -->
  <footer dir="ltr" class="border-t mt-16 py-12 transition-colors duration-200 bg-[var(--bg)] border-[var(--border)] text-[var(--text)]">
    <!-- On desktop, create a 3-column grid layout -->
    <div class="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 items-center gap-6">
      
      <!-- Column 1: Copyright (Pushed to the left) -->
      <div class="flex items-center space-x-3 justify-center md:justify-start shrink-0">
        <div class="w-8 h-8 rounded-lg bg-[var(--accent)] flex items-center justify-center text-white font-bold text-sm">E</div>
        <span class="font-bold text-sm text-[var(--text-h)] leading-none">{{ translations[lang].copyright }}</span>
      </div>

      <!-- Column 2: Links (Perfectly centered in the middle of the screen) -->
      <div class="flex flex-wrap items-center justify-center gap-6 text-sm font-medium shrink-0">
        <button @click="currentTab = 'faq'" class="hover:text-[var(--accent)] transition-colors leading-none">{{ translations[lang].faq }}</button>
        <button @click="currentTab = 'legal'" class="hover:text-[var(--accent)] transition-colors leading-none">{{ translations[lang].legal }}</button>
        <button @click="currentTab = 'contact'" class="hover:text-[var(--accent)] transition-colors leading-none">{{ translations[lang].contactUs }}</button>
        <button @click="currentTab = 'about'" class="hover:text-[var(--accent)] transition-colors leading-none">{{ translations[lang].aboutUs }}</button>
      </div>

      <!-- Column 3: Empty balancing spacer on desktop to guarantee true center alignment -->
      <div class="hidden md:block"></div>

    </div>
  </footer>

  </div>
</template>