export const DEFAULT_CONTENT = {
  hero: {
    tag: { ka: "საქართველო · თბილისი · 2023", en: "Georgia · Tbilisi · Since 2023", ru: "Грузия · Тбилиси · с 2023" },
    title1: { ka: "სამშენებლო", en: "Building", ru: "Строим" },
    title2: { ka: "კომპანია", en: "Excellence", ru: "Будущее" },
    subtitle: { ka: "Simplex Construction — სამშენებლო-საინჟინრო სფეროში ხარისხის ახალი სტანდარტი. მარტივი მიდგომა, მაქსიმალური შედეგი.", en: "Simplex Construction — a new standard of quality in construction and engineering.", ru: "Simplex Construction — новый стандарт качества в строительстве." },
    stat1: { num: "12", label: { ka: "პროექტი", en: "Projects", ru: "Проекты" } },
    stat2: { num: "100%", label: { ka: "კმაყოფილება", en: "Satisfaction", ru: "Удовлетворённость" } },
    stat3: { num: "2+", label: { ka: "გამოცდილება", en: "Years Active", ru: "Лет работы" } },
    backgroundImage: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1600&q=80"
  },
  about: {
    title: { ka: "THE SIMPLICITY IN CONSTRUCTION", en: "THE SIMPLICITY IN CONSTRUCTION", ru: "ПРОСТОТА В СТРОИТЕЛЬСТВЕ" },
    p1: { ka: "Simplex Construction 2023 წელს დაარსდა თბილისში.", en: "Simplex Construction was founded in Tbilisi in 2023.", ru: "Simplex Construction основана в Тбилиси в 2023 году." },
    p2: { ka: "ჩვენი გუნდი შედგება პროფესიონალი ინჟინრებისა და მენეჯერებისგან.", en: "Our team consists of experienced engineers.", ru: "Наша команда состоит из опытных инженеров." },
    image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&q=80",
    features: [
      { h: { ka: "ხარისხი", en: "Quality", ru: "Качество" }, p: { ka: "საერთაშორისო სტანდარტები", en: "International standards", ru: "Международные стандарты" } },
      { h: { ka: "გამოცდილება", en: "Experience", ru: "Опыт" }, p: { ka: "12 წარმატებული პროექტი", en: "12 successful projects", ru: "12 успешных проектов" } },
      { h: { ka: "ნდობა", en: "Trust", ru: "Доверие" }, p: { ka: "100% კმაყოფილი კლიენტი", en: "100% client satisfaction", ru: "100% довольных клиентов" } },
      { h: { ka: "სიჩქარე", en: "Speed", ru: "Скорость" }, p: { ka: "დროში ჩატარება", en: "On-time delivery", ru: "Сдача в срок" } }
    ]
  },
  whyUs: {
    title: { ka: "ნდობის მიზეზები", en: "Reasons To Trust Us", ru: "Причины Доверять" },
    images: [
      "https://images.unsplash.com/photo-1590674899484-d5640e854abe?w=700&q=80",
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&q=80",
      "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400&q=80"
    ],
    points: [
      { icon: "shield-check", h: { ka: "ხარისხის უპირობო გარანტია", en: "Unconditional Quality Guarantee", ru: "Безусловная гарантия качества" }, p: { ka: "ყველა პროექტი სრულდება საერთაშორისო სამშენებლო სტანდარტების მიხედვით.", en: "According to international standards.", ru: "По международным стандартам." } },
      { icon: "users", h: { ka: "პროფესიონალი გუნდი", en: "Professional Team", ru: "Профессиональная команда" }, p: { ka: "გამოცდილი ინჟინრები, არქიტექტორები და სამშენებლო სპეციალისტები.", en: "Experienced engineers.", ru: "Опытные инженеры." } },
      { icon: "eye", h: { ka: "გამჭვირვალე პროცესი", en: "Transparent Process", ru: "Прозрачный процесс" }, p: { ka: "დამკვეთი ყოველ ეტაპზე ინფორმირებულია. სრული გამჭვირვალობა.", en: "Full transparency.", ru: "Полная прозрачность." } },
      { icon: "briefcase", h: { ka: "კომპლექსური მომსახურება", en: "Comprehensive Service", ru: "Комплексное обслуживание" }, p: { ka: "საცხოვრებელიდან ინდუსტრიულამდე, ინფრასტრუქტურიდან ჰიდროტექნიკამდე.", en: "All types of construction.", ru: "Все виды строительства." } }
    ]
  },
  contact: {
    title: { ka: "დაგვი-\nკავშირდით", en: "GET IN\nTOUCH", ru: "СВЯЖИТЕСЬ\nС НАМИ" },
    phone: "+995 599 04 84 25",
    email: "siplexconstruction23@outlook.com",
    address: { ka: "თბილისი, საქართველო", en: "Tbilisi, Georgia", ru: "Тбилиси, Грузия" },
    subtitle: { ka: "გვიყევით თქვენი პროექტის შესახებ — ჩვენ მზად ვართ შეგთავაზოთ საუკეთესო გადაწყვეტა.", en: "Tell us about your project — we are ready to offer you the best solution.", ru: "Расскажите нам о вашем проекте — мы готовы предложить лучшее решение." }
  }
};

export const ICON_OPTIONS = ['home', 'building-2', 'wrench', 'factory', 'droplets', 'construction', 'shield-check', 'users', 'eye', 'award', 'check-square', 'search', 'briefcase'];

export type Lang = 'ka' | 'en' | 'ru';

export interface SiteContent {
  hero: typeof DEFAULT_CONTENT.hero;
  about: typeof DEFAULT_CONTENT.about;
  whyUs: typeof DEFAULT_CONTENT.whyUs;
  contact: typeof DEFAULT_CONTENT.contact;
}

export interface Project {
  id: string;
  name: { ka: string; en: string; ru: string };
  category: { ka: string; en: string; ru: string };
  location: { ka: string; en: string; ru: string };
  mainImage: string;
  details: { ka: string; en: string; ru: string };
  gallery: string[];
}

export interface Service {
  id: string;
  icon: string;
  name: { ka: string; en: string; ru: string };
  desc: { ka: string; en: string; ru: string };
}
