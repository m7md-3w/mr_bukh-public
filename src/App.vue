<script setup lang="ts">
// import { url } from 'inspector';
import { computed, ref, watch } from 'vue';
import { branchesList, type BranchesListItem } from '../data/branches'
import { menuList, type MenuListItem } from '../data/menu'
import { OuterExpressionKinds } from 'typescript';

type Language = 'En' | 'Ar';
type Theme = 'light' | 'dark';
type Tab = 'home' | 'visit' | 'services' | 'about' | 'faq' | 'legal' | 'contact';

// interface LocationItem {
//   id: string;
//   nameEn: string;
//   nameAr: string;
//   addressEn: string;
//   addressAr: string;
//   phone: string;
//   mapUrl: string;
//   logo: string;
// }

interface ServiceItem {
  id: string;
  titleEn: string;
  titleAr: string;
  descEn: string;
  descAr: string;
  price: string;
  imageName: string;
}

const translations = {
  En: {
    home: 'Home',
    visitUs: 'Visit Us',
    services: 'Services',
    serviceParagraph: 'Browse our services.',
    aboutUs: 'About Us',
    faq: 'FAQs',
    legal: 'Legal & Privacy',
    contactUs: 'Contact Us',
    copyright: '© 2026 Enterprise Template. All rights reserved.',
    welcomeTitle: 'Everything to your desires',
    welcomeSubtitle: 'Discover our premium offerings, explore our physical branches, and connect with our expert team.',
    exploreServices: 'Explore Services',
    exploreMenu: 'Explore Menu',

    findBranches: 'Find Branches',
    ourPartners: 'Our Trusted Partners & Supporters',
    ourTopMeals: 'Our top meals!',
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
    visitUsSubtitile: 'Explore our branch locations, contact numbers, and get instant directions.',

    menu: 'Menu',
    menuParagraph: 'You can browser our catalogue in here'
  
  },
  Ar: {
    home: 'الرئيسية',
    visitUs: 'زورونا',
    services: 'خدماتنا',
    serviceParagraph: '.تصفحوا جميع الخدمات المقدمه هنا',
    aboutUs: 'من نحن',
    faq: 'الأسئلة الشائعة',
    legal: 'الشروط والأحكام',
    contactUs: 'اتصل بنا',
    copyright: '.© 2026 جميع الحقوق محفوظة',
    welcomeTitle: 'لدينا كل مالذ وطاب',
    welcomeSubtitle: 'اكتشف عروضنا المميزة، واستكشف فروعنا الفعلية، وتواصل مع فريقنا الخبير.',
    exploreServices: 'استكشف الخدمات',
    exploreMenu: 'استكشف المنيو',

    findBranches: 'ابحث عن الفروع',
    ourPartners: 'شركاؤنا وداعمونا الموثوقون',
    ourTopMeals: '!أفضل الوجبات',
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
    visitUsSubtitile: 'اكتشفوا فروعنا, مواقعها, ارقام التواصل, واحصلوا على الموقع بشكل فوري',
    menu: 'المنيو',
    menuParagraph: 'تستطيع تصفح المنيو هنا'
  }
};

// Logo and logo lookup
const logoDefault: string = new URL('./assets/logo.png', import.meta.url).href
const Mr_Bukh_logoPath: string = new URL('./assets/logo.png', import.meta.url).href
const Nakhat_Shawaya_logoPath = new URL('./assets/hero.png', import.meta.url).href
const Al_hamra_logoPath = new URL('./assets/logo.png', import.meta.url).href

const logoDictionary: Record<string, string> = {
  'مستر بخاري': Mr_Bukh_logoPath,
  'نكهة الشواية': Nakhat_Shawaya_logoPath,
  'الحمراء البخاري': Al_hamra_logoPath
  // Add as many keywords as your non-devs might write in the sheet
};

const localLocations: readonly BranchesListItem[] = branchesList.map(loc => {
  const keyword = loc.logo as string;
  return {
    ...loc,
    // Cast the result to match the exact logo type expected by BranchesListItem
    logo: (logoDictionary[keyword] || logoDefault) as BranchesListItem['logo']
  };
}) as readonly BranchesListItem[];

//   return {
//     ...loc,
//     // Look up the keyword, or fall back to a default logo if it doesn't match
//     logo: logoDictionary[keyword] || logoDefault 
//   };
// });

// Services
const localServices: ServiceItem[] = [
  {
    id: 'serv-1',
    titleEn: 'Service 1',
    titleAr: 'خدمه 1',
    descEn: 'Service 1 description',
    descAr: '.وصف خدمه 1',
    price: '⃁50',
    imageName: "service",
  },
  {
    id: 'serv-2',
    titleEn: 'Service 2',
    titleAr: 'خدمه 2',
    descEn: 'Service 2 description.',
    descAr: '.وصف خدمه 2',
    price: '⃁25',
    imageName: "service",
  },
  {
    id: 'serv-3',
    titleEn: 'Service 3',
    titleAr: 'خدمه 3',
    descEn: 'Service 3 description.',
    descAr: '.وصف خدمه 3',
    price: '⃁10',
    imageName: "service",
  }
];

// Meal Show
// const partnersList = [
//   { name: 'Global Tech Corp', logo: '🌐' },
//   { name: 'Apex Solutions', logo: '⚡' },
//   { name: 'Vanguard Systems', logo: '🛡️' },
//   { name: 'Zenith Ventures', logo: '🚀' }
// ];

const meals: readonly MenuListItem[] = menuList;

// type MealLanguageData = {
//   entree1: { name: string; desc: string };
//   entree2: { name: string; desc: string };
//   side1: { name: string; desc: string };
// };

// type MealItem = {
//   En: MealLanguageData;
//   Ar: MealLanguageData;
// };

// const meals: MealItem[] = [
//   {
//     En: {
//       entree1: {
//         name: 'Chicken on girll',
//         desc: 'A chicken grilled on the grill',
//     },
//       entree2: {
//         name: 'Chicken on girll',
//         desc: 'A chicken grilled on the grill',
//     },
//       side1: {
//         name: 'tahina',
//         desc: 'A tahina sauce (sesame seed paste)'
//       }
//     },
//     Ar: {
//       entree1: {
//         name: 'دجاج على الشواية',
//         desc: 'دجاجة مشوية على الشواية',
//     },
//     entree2: {
//         name: 'دجاج على الشواية',
//         desc: 'دجاجة مشوية على الشواية',
//     },
//       side1: {
//         name: 'طحينه',
//         desc: 'صوص الطحينه المكون من حبوب السمسم'
//       }
//     }
//   }
// ]

// Transforms your structured meals into a flat list of individual menu items
const flattenedMeals = computed(() => {
  return meals.flatMap(meal => {
    // Grab the entries for the active language
    const currentLangData = meal[lang.value]; // or meal[lang] depending on your ref setup
    
    // Convert object entries [["entree1", {name, desc}], ["side1", {name, desc}]] into a flat array
    return Object.values(currentLangData);
  });
});
const storedLang = localStorage.getItem('app_lang');
const lang = ref<Language>(storedLang === 'En' || storedLang === 'Ar' ? storedLang : 'Ar');

const storedTheme = localStorage.getItem('app_theme');
const theme = ref<Theme>(storedTheme === 'light' || storedTheme === 'dark' ? storedTheme : 'light');

const validTabs = ['home', 'visit', 'services', 'menu', 'about', 'faq', 'legal', 'contact'];
const storedTab = localStorage.getItem('current_tab');
const currentTab = ref<string>(storedTab && validTabs.includes(storedTab) ? storedTab : 'home');

const isDrawerOpen = ref(false);

// const servicePath = new URL(translations.)

const getLocalizedText = (service: ServiceItem, key: 'title' | 'desc'): string => {
  return service[`${key}${lang.value}`];
};

const getLocalizedService = (service: ServiceItem): string => {
  const fileName = `${service.imageName}${lang.value}.png`;
  return new URL(`/src/assets/${fileName}`, import.meta.url).href;
};

const getLocalizedMenu = (menu: MenuListItem): string => {
  const fileName = `${menu['Unique-ID']}${lang.value}.png`;
  return new URL(`/src/assets/${fileName}`, import.meta.url).href;
};

// Form State
const contactName = ref('');
const contactEmail = ref('');
const contactMsg = ref('');
const submitted = ref(false);

// Watchers for side-effects
watch(currentTab, (newTab) => {
  localStorage.setItem('current_tab', newTab);
});

watch(lang, (newLang) => {
  localStorage.setItem('app_lang', newLang);
  document.documentElement.dir = newLang === 'Ar' ? 'rtl' : 'ltr';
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

<style scoped>
.menu-image {
  width: 100%;             /* Fits the width of its container */
  aspect-ratio: 1 / 1;    /* Enforces a wide widescreen ratio (or use 1 / 1 for a square) */
  object-fit: scale-down;       /* Crops the image cleanly to fill the box without distorting */
  border-radius: 8px;      /* Optional: clean rounded edges */
}
</style>

<style scoped>
.service-image {
  width: 100%;             /* Fits the width of its container */
  aspect-ratio: 16 / 9;    /* Enforces a wide widescreen ratio (or use 1 / 1 for a square) */
  object-fit: scale-down;       /* Crops the image cleanly to fill the box without distorting */
  border-radius: 8px;      /* Optional: clean rounded edges */
}
</style>

<style scoped>
.logo-image {
  max-width: 10;
  max-height: 10;
  width: 100%;             /* Fits the width of its container */
  height: 100%;
  aspect-ratio: 1 / 1;    /* Enforces a wide widescreen ratio (or use 1 / 1 for a square) */
  object-fit: scale-down;       /* Crops the image cleanly to fill the box without distorting */
}
</style>

<template>
  <div
    id="root"
    class="min-h-screen flex flex-col transition-colors duration-200 bg-[var(--bg)] text-[var(--text)]"
    :class="theme"
    >

    <!-- Navbar -->
    <header dir="ltr" class="w-full sticky top-0 z-40 backdrop-blur-md border-b transition-colors duration-200 bg-[var(--bg)]/90 border-[var(--border)] text-[var(--text)]">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">

        <!-- Logo and Brand -->
        <div class="flex items-center space-x-3 cursor-pointer" @click="currentTab = 'home'">
          <div class="w-10 h-10 rounded-xl flex items-center justify-center shadow-md">
            <!-- <div class="w-10 h-10 rounded-xl bg-[var(--accent)] flex items-center justify-center shadow-md overflow-hidden"> -->
            <img :src="Mr_Bukh_logoPath" alt="Logo" class="logo-image"
            />
          </div>
          <span>
            <span class="font-bold text-lg tracking-tight text-(--accent)">Mister </span>
            <span class="font-bold text-lg tracking-tight text-(--accent-border)">Bukhari</span>
          </span>
        </div>

        <!-- Desktop Nav Items -->
        <nav    class  = "hidden md:flex items-center gap-8 font-medium">
        <button @click = "currentTab = 'visit'"    :class = "{ 'text-(--accent) text-lg font-semibold': currentTab === 'visit'    }" class = "transition-colors hover:text-(--accent)">{{ translations[lang].visitUs }}</button>
        <button @click = "currentTab = 'home'"     :class = "{ 'text-(--accent) text-lg font-semibold': currentTab === 'home'     }" class = "transition-colors hover:text-(--accent)">{{ translations[lang].home }}</button>
        <!-- <button @click = "currentTab = 'services'" :class = "{ 'text-(--accent) text-lg font-semibold': currentTab === 'services' }" class = "transition-colors hover:text-(--accent)">{{ translations[lang].services }}</button> -->
        <button @click = "currentTab = 'menu'" :class = "{ 'text-(--accent) text-lg font-semibold': currentTab === 'menu' }" class = "transition-colors hover:text-(--accent)">{{ translations[lang].menu }}</button>
        </nav>

        <!-- Controls -->
        <div class="flex items-center space-x-3">
          <button 
            @click="lang = lang === 'En' ? 'Ar' : 'En'"
            class="px-3 py-1.5 rounded-lg text-xs font-bold border border-[var(--border)] hover:bg-[var(--accent-bg)] text-[var(--text)] transition-all"
          >
            {{ lang === 'En' ? 'العربية' : 'English' }}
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
            @click="lang = lang === 'En' ? 'Ar' : 'En'"
            class="px-4 py-2 rounded-lg text-xs font-bold border border-[var(--border)] hover:bg-[var(--accent-bg)] text-[var(--text)] transition-all"
          >
            {{ lang === 'En' ? 'العربية' : 'English' }}
          </button>
          <button @click="isDrawerOpen = false" class="p-2 rounded-lg hover:bg-[var(--accent-bg)] text-[var(--text)]">✕</button>
        </div>
          <div class="flex-1 p-4 space-y-3 flex flex-col">
            <button @click="currentTab = 'home'; isDrawerOpen = false" :class="currentTab === 'home' ? 'bg-[var(--accent)] text-white' : 'hover:bg-[var(--accent-bg)]'" class="w-full text-left rtl:text-right px-4 py-3 rounded-xl font-medium transition-colors">{{ translations[lang]?.home }}</button>
            <button @click="currentTab = 'visit'; isDrawerOpen = false" :class="currentTab === 'visit' ? 'bg-[var(--accent)] text-white' : 'hover:bg-[var(--accent-bg)]'" class="w-full text-left rtl:text-right px-4 py-3 rounded-xl font-medium transition-colors">{{ translations[lang]?.visitUs }}</button>
            <button @click="currentTab = 'services'; isDrawerOpen = false" :class="currentTab === 'services' ? 'bg-[var(--accent)] text-white' : 'hover:bg-[var(--accent-bg)]'" class="w-full text-left rtl:text-right px-4 py-3 rounded-xl font-medium transition-colors">{{ translations[lang]?.services }}</button>
            
            <span role="separator" class="w-full h-px bg-[var(--border)] select-none" aria-hidden="true"></span>
            
            <button @click="currentTab = 'about'; isDrawerOpen = false" :class="currentTab === 'about' ? 'bg-[var(--accent)] text-white' : 'hover:bg-[var(--accent-bg)]'" class="w-full text-left rtl:text-right px-4 py-3 rounded-xl font-medium transition-colors">{{ translations[lang]?.aboutUs }}</button>
            <button @click="currentTab = 'faq'; isDrawerOpen = false" :class="currentTab === 'faq' ? 'bg-[var(--accent)] text-white' : 'hover:bg-[var(--accent-bg)]'" class="w-full text-left rtl:text-right px-4 py-3 rounded-xl font-medium transition-colors">{{ translations[lang]?.faq }}</button>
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
        <div class="page-content items-center justify-center rounded-3xl p-8 sm:p-12 border shadow-lg transition-all bg-[var(--bg)] border-[var(--border)]">
          <div class="items-center justify-center max-w-3xl space-y-6">
            <span class="inline-block px-4 py-1.5 rounded-full text-xs font-semibold bg-[var(--accent-bg)] text-(--accent)">
              Title??
            </span>
            <h1 class="text-4xl sm:text-5xl font-extrabold tracking-tight text-[var(--text-h)]">
              {{ translations[lang].welcomeTitle }}
            </h1>
            <p class="text-lg opacity-80 leading-relaxed">
              {{ translations[lang].welcomeSubtitle }}
            </p>
            <div class="items-center justify-center flex flex-wrap gap-4 pt-4">
              <button @click="currentTab = 'menu'" class="px-6 py-3 rounded-xl font-semibold bg-[var(--accent)] hover:opacity-90 text-white shadow-lg transition-transform hover:-translate-y-0.5">
                {{ translations[lang].exploreMenu }}
              </button>
              <button @click="currentTab = 'visit'" class="px-6 py-3 rounded-xl font-semibold border border-[var(--border)] hover:bg-[var(--accent-bg)] transition-all text-[var(--text)]">
                {{ translations[lang].findBranches }}
              </button>
            </div>
          </div>
        </div>

        <div dir='ltr' class="space-y-4 pt-6">
          <h2 class="text-2xl font-bold text-center text-[var(--text-h)]">{{ translations[lang].ourTopMeals }}</h2>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div v-for="item in meals.slice(0, 3)" :key="item['Unique-ID']" class="rounded-2xl border overflow-hidden shadow-md flex flex-col bg-(--bg) border-(--border)">
              <img :src="getLocalizedMenu(item)" alt="A picture should be here :D" class="menu-image" />
              <div class="p-6 flex-1 flex flex-col items-between space-y-4">
                <div class="space-y-2">
                  <h3 class="text-xl font-bold text-[var(--text-h)]">{{ lang === 'Ar' ? item.nameAr : item.nameEn }}</h3>
                  <p class="text-sm opacity-75">{{ lang === 'Ar' ? item.descAr : item.descEn }}</p>
                </div>
                <div class="pt-4 border-t border-[var(--border)] flex items-center justify-between">
                  <span class="text-xs font-semibold opacity-70">{{ translations[lang].priceTag }}</span>
                  <span class="text-lg font-bold text-(--accent)">&#8385; {{ item['Price-range'] }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div> 

      <!-- Visit View -->
      <div v-if="currentTab === 'visit'" dir="ltr" class="space-y-8 py-8">
        <div>
          <h1 class="text-3xl font-extrabold text-[var(--text-h)]">{{ translations[lang].visitUs }}</h1>
          <p class="opacity-80 mt-2">{{ translations[lang].visitUsSubtitile }}.</p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div v-for="loc in localLocations" :key="loc.id" class="rounded-2xl p-6 border shadow-md flex flex-col space-y-4 bg-[var(--bg)] border-[var(--border)]">
            <div dir="ltr" class="flex items-center justify-center space-x-4">

              <!-- <div class="text-4xl p-3 rounded-xl bg-[var(--accent-bg)]">{{ loc.logo }}</div> -->
              <img :src="loc.logo" alt="Logo" class="w-16 h-16 object-contain" />

              <div class="space-y-1">
                <h3 class="text-xl font-bold text-[var(--text-h)]">{{ lang === 'Ar' ? loc.nameAr : loc.nameEn }}</h3>
                <p class="text-sm opacity-70">{{ lang === 'Ar' ? loc.addressAr : loc.addressEn }}</p>
              </div>
            </div>
            <div class="pt-4 border-t border-[var(--border)] flex flex-wrap items-center justify-center gap-12">
              <a :href="`tel:${loc.phone}`" class="text-sm font-semibold text-(--accent) hover:underline">📞 {{ loc.phone }}</a>
              <a :href="loc.mapUrl" target="_blank" rel="noreferrer" class="px-4 py-2 rounded-xl text-xs font-bold bg-[var(--accent)] text-white hover:opacity-90 transition-colors">
                {{ translations[lang].getDirections }} ↗
              </a>
            </div>
          </div>
        </div>
      </div>

      <!-- Services View -->
      <!-- <div v-if="currentTab === 'services'" dir='ltr' class="space-y-8 py-8">
        <div>
          <h1 class="text-3xl font-extrabold text-[var(--text-h)]">{{ translations[lang].services }}</h1>
          <p class="opacity-80 mt-2">{{ translations[lang].serviceParagraph }}</p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div v-for="service in localServices" :key="service.id" class="rounded-2xl border overflow-hidden shadow-md flex flex-col bg-[var(--bg)] border-[var(--border)]">
            <img
            :src="getLocalized(service)"
            :alt="getLocalized(service)"
            class="service-image"
            />
            <!== class="w-full h-48 object-fit" ==>

            <div class="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div class="space-y-2">
                <h3 class="text-xl font-bold text-[var(--text-h)]">{{ lang === 'Ar' ? service.titleAr : service.titleEn }}</h3>
                <p class="text-sm opacity-75">{{ lang === 'Ar' ? service.descAr : service.descEn }}</p>
              </div>
              <div class="pt-4 border-t border-[var(--border)] flex items-center justify-between">
                <span class="text-xs font-semibold opacity-70">{{ translations[lang].priceTag }}</span>
                <span class="text-lg font-bold text-(--accent)">{{ service.price }}</span>
              </div>
            </div>
          </div>
        </div>
      </div> -->

      <!-- Menu View -->
      <div v-if="currentTab === 'menu'" dir='ltr' class="space-y-8 py-8">
        <div>
          <h1 class="text-3xl font-extrabold text-[var(--text-h)]">{{ translations[lang].menu }}</h1>
          <p class="opacity-80 mt-2">{{ translations[lang].menuParagraph }}</p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div v-for="item in meals" :key="item['Unique-ID']" class="rounded-2xl border overflow-hidden shadow-md flex flex-col bg-(--bg) border-(--border)">
            <img :src="getLocalizedMenu(item)" alt="A picture should be here :D" class="menu-image" />
            <div class="p-6 flex-1 flex flex-col items-between space-y-4">
              <div class="space-y-2">
                <h3 class="text-xl font-bold text-[var(--text-h)]">{{ lang === 'Ar' ? item.nameAr : item.nameEn }}</h3>
                <p class="text-sm opacity-75">{{ lang === 'Ar' ? item.descAr : item.descEn }}</p>
              </div>
              <div class="pt-4 border-t border-[var(--border)] flex items-center justify-between">
                <span class="text-xs font-semibold opacity-70">{{ translations[lang].priceTag }}</span>
                <span class="text-lg font-bold text-(--accent)">&#8385; {{ item['Price-range'] }}</span>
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
    <!-- <button 
      @click="currentTab = 'contact'"
      class="fixed bottom-30 right-5 z-40 bg-(--accent) hover:opacity-90 text-white p-4 rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-all group"
      aria-label="Contact Us"
    >
      <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"></path>
      </svg>
    </button> -->

    <!-- Floating WhatsApp Button -->
      <a
        href="https://wa.me/9665000000000?text=Hello,%20I%20need%20help!"
        target="_blank" 
        rel="noopener noreferrer"
        class="
        fixed bottom-10 right-5 z-50 flex items-center justify-center w-16 h-16 
        bg-green-500 text-white rounded-full shadow-lg
        transition-transform duration-150 active:scale-95
        [@media(hover:hover)]:hover:scale-110 [@media(hover:hover)]:hover:bg-green-600
        
        focus:outline-none 
        focus:ring-4 
        focus:ring-green-400/50 
        focus:shadow-[0_0_20px_rgba(34,197,94,0.8)]
        "
        aria-label="Chat on WhatsApp"
      >
        <!-- WhatsApp SVG Icon -->
        <svg class="w-10 h-10 fill-current" viewBox="0 0 24 24">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
        </svg>
      </a>
      
    <!-- Footer -->
  <footer dir="ltr" class="border-t mt-16 py-12 transition-colors duration-200 bg-[var(--bg)] border-[var(--border)] text-[var(--text)]">
    <!-- On desktop, create a 3-column grid layout -->
    <div class="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 items-center gap-6">
      
      <!-- Column 1: Copyright (Pushed to the left) -->
      <div class="flex items-center space-x-3 justify-center md:justify-start shrink-0">
        <!-- <div class="w-8 h-8 rounded-lg bg-[var(--accent)] flex items-center justify-center text-white font-bold text-sm">E</div> -->
        <!-- logoPath -->
        <img :src="Mr_Bukh_logoPath" alt="Logo" class="w-8 h-8 object-contain" />

        <span class="font-bold text-sm text-[var(--text-h)] leading-none">{{ translations[lang].copyright }}</span>
      </div>

      <!-- Column 2: Links (Perfectly centered in the middle of the screen) -->
      <div class="flex flex-wrap items-center justify-center gap-6 text-sm font-medium shrink-0">
        <button @click="currentTab = 'faq'" class="hover:text-(--accent) transition-colors leading-none">{{ translations[lang].faq }}</button>
        <button @click="currentTab = 'legal'" class="hover:text-(--accent) transition-colors leading-none">{{ translations[lang].legal }}</button>
        <button @click="currentTab = 'contact'" class="hover:text-(--accent) transition-colors leading-none">{{ translations[lang].contactUs }}</button>
        <button @click="currentTab = 'about'" class="hover:text-(--accent) transition-colors leading-none">{{ translations[lang].aboutUs }}</button>
      </div>

      <!-- Column 3: Empty balancing spacer on desktop to guarantee true center alignment -->
      <div class="hidden md:block"></div>

    </div>
  </footer>

  </div>
</template>