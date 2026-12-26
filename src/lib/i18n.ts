// All fixed wording on the page. Lists (menu, branches, socials) live in /data/*.csv.
// The story text below is PLACEHOLDER copy: replace it with the restaurant's real story.

export type Lang = 'En' | 'Ar'

const En = {
  pageTitle: 'Mister Bukhari | Grilled chicken & Bukhari rice',
  brandFirst: 'Mister',
  brandSecond: 'Bukhari',

  navHome: 'Home',
  navMenu: 'Menu',
  navStory: 'Our Story',
  navLocations: 'Locations',
  openMenu: 'Open navigation',
  closeMenu: 'Close navigation',
  switchLang: 'العربية',
  switchLangLabel: 'التبديل إلى العربية',
  toLight: 'Switch to light mode',
  toDark: 'Switch to dark mode',
  skip: 'Skip to content',

  heroEyebrow: 'Off the grill, straight to your table',
  heroTitleA: 'Everything',
  heroTitleB: 'you crave,',
  heroTitleC: 'hot off the grill.',
  heroText:
    'Golden grilled chicken over fragrant Bukhari rice, made fresh every day and served the way the neighbourhood likes it.',
  heroMenu: 'See the menu',
  heroBranches: 'Find a branch',
  heroPhoto: 'Hero photo',
  heroBadge: 'Fresh daily',
  factBranches: 'Branches',
  factDishes: 'Menu dishes',
  factFresh: 'Grilled to order',

  ticker: ['Grilled chicken', 'Bukhari rice', 'Fresh daqoos', 'Family trays', 'Made daily'],

  menuEyebrow: 'The menu',
  menuTitle: 'A taste of what is on the grill',
  menuText: 'A quick look at our most-loved plates. Prices are in Saudi riyals.',
  menuAll: 'Favourites',
  menuShowAll: 'Show the full menu',
  menuShowLess: 'Show less',
  menuEmpty: 'The menu is being updated. Message us on WhatsApp for today’s dishes.',
  price: 'Price',
  sar: 'Saudi riyals',
  dishPhoto: 'Dish photo',
  photoSoon: 'Photo coming soon',

  storyEyebrow: 'Our story',
  storyTitle: 'One grill, one recipe, a whole neighbourhood',
  storyParagraphs: [
    'Mister Bukhari started with a single grill and a family rice recipe that nobody was allowed to change. The line outside the door did the rest.',
    'We still cook the same way: chicken marinated overnight, turned by hand over the heat, and rice simmered slowly in its own broth until every grain carries the flavour.',
    'Today we serve from several branches, but every plate is still made as if it were going to our own table.',
  ],
  storyPhoto: 'Story photo',
  values: [
    { title: 'Marinated overnight', text: 'Time does the seasoning, not shortcuts.' },
    { title: 'Grilled to order', text: 'Off the heat and onto your plate.' },
    { title: 'Made to share', text: 'Trays sized for the whole family.' },
  ],

  locEyebrow: 'Visit us',
  locTitle: 'Find your nearest branch',
  locText: 'Pick a branch for its hours, phone number and directions.',
  directions: 'Directions',
  call: 'Call',
  hours: 'Hours',
  address: 'Address',
  phone: 'Phone',
  locEmpty: 'Branch details are coming soon.',

  ctaTitle: 'Hungry already?',
  ctaText: 'Send us your order on WhatsApp and we will have it ready.',
  ctaButton: 'Order on WhatsApp',
  whatsappLabel: 'Chat with us on WhatsApp',

  footerTagline: 'Grilled chicken and Bukhari rice, made fresh every day.',
  footerExplore: 'Explore',
  footerFollow: 'Follow us',
  rights: 'All rights reserved.',
  backToTop: 'Back to top',
}

const Ar: typeof En = {
  pageTitle: 'مستر بخاري | دجاج على الشواية ورز بخاري',
  brandFirst: 'مستر',
  brandSecond: 'بخاري',

  navHome: 'الرئيسية',
  navMenu: 'المنيو',
  navStory: 'قصتنا',
  navLocations: 'فروعنا',
  openMenu: 'فتح القائمة',
  closeMenu: 'إغلاق القائمة',
  switchLang: 'English',
  switchLangLabel: 'Switch to English',
  toLight: 'التبديل إلى الوضع الفاتح',
  toDark: 'التبديل إلى الوضع الداكن',
  skip: 'انتقل إلى المحتوى',

  heroEyebrow: 'من الشواية إلى سفرتك',
  heroTitleA: 'لدينا كل',
  heroTitleB: 'ما لذ وطاب،',
  heroTitleC: 'حار من الشواية.',
  heroText:
    'دجاج ذهبي على الشواية فوق رز بخاري تفوح رائحته، نحضره طازجا كل يوم ونقدمه كما يحبه أهل الحي.',
  heroMenu: 'تصفح المنيو',
  heroBranches: 'أقرب فرع',
  heroPhoto: 'صورة الواجهة',
  heroBadge: 'طازج يوميا',
  factBranches: 'الفروع',
  factDishes: 'أصناف المنيو',
  factFresh: 'يشوى عند الطلب',

  ticker: ['دجاج على الشواية', 'رز بخاري', 'دقوس طازج', 'صواني عائلية', 'يحضر يوميا'],

  menuEyebrow: 'المنيو',
  menuTitle: 'لمحة مما على الشواية',
  menuText: 'نظرة سريعة على أكثر أطباقنا طلبا. الأسعار بالريال السعودي.',
  menuAll: 'الأكثر طلبا',
  menuShowAll: 'عرض المنيو كاملا',
  menuShowLess: 'عرض أقل',
  menuEmpty: 'نعمل على تحديث المنيو. راسلنا على واتساب لمعرفة أطباق اليوم.',
  price: 'السعر',
  sar: 'ريال سعودي',
  dishPhoto: 'صورة الطبق',
  photoSoon: 'الصورة قريبا',

  storyEyebrow: 'قصتنا',
  storyTitle: 'شواية واحدة، وصفة واحدة، وحي كامل',
  storyParagraphs: [
    'بدأ مستر بخاري بشواية واحدة ووصفة رز عائلية لا يسمح لأحد بتغييرها، والطابور أمام الباب تكفل بالباقي.',
    'وما زلنا نطبخ بالطريقة نفسها: دجاج يتبل من الليل ويقلب باليد على النار، ورز يطهى على مهل في مرقه حتى تحمل كل حبة نكهتها.',
    'اليوم نخدمكم من عدة فروع، لكن كل طبق ما زال يحضر كأنه ذاهب إلى سفرتنا نحن.',
  ],
  storyPhoto: 'صورة القصة',
  values: [
    { title: 'تتبيلة من الليل', text: 'الوقت هو الذي يمنح النكهة، لا الاختصارات.' },
    { title: 'يشوى عند الطلب', text: 'من النار إلى طبقك مباشرة.' },
    { title: 'يكفي الجميع', text: 'صواني بحجم العائلة كلها.' },
  ],

  locEyebrow: 'زورونا',
  locTitle: 'اختر أقرب فرع إليك',
  locText: 'اختر الفرع لمعرفة أوقات العمل ورقم التواصل والاتجاهات.',
  directions: 'الاتجاهات',
  call: 'اتصال',
  hours: 'أوقات العمل',
  address: 'العنوان',
  phone: 'الهاتف',
  locEmpty: 'تفاصيل الفروع قريبا.',

  ctaTitle: 'جعت؟',
  ctaText: 'أرسل طلبك على واتساب ونجهزه لك.',
  ctaButton: 'اطلب عبر واتساب',
  whatsappLabel: 'تواصل معنا على واتساب',

  footerTagline: 'دجاج على الشواية ورز بخاري، نحضره طازجا كل يوم.',
  footerExplore: 'تصفح',
  footerFollow: 'تابعنا',
  rights: 'جميع الحقوق محفوظة.',
  backToTop: 'العودة للأعلى',
}

export const messages = { En, Ar }
