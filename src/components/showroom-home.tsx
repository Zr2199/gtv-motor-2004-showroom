"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ChevronRight,
  Clock3,
  ExternalLink,
  Globe2,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { useEffect, useState } from "react";

import { MobileTestDriveCta } from "@/components/mobile-test-drive-cta";
import { TestDriveForm } from "@/components/test-drive-form";
import type { PreferredModel } from "@/types";

export type SiteLanguage = "en" | "km" | "zh";

const contact = {
  phoneDisplay: "096 407 79 64",
  phoneHref: "tel:+855964077964",
  telegram: "https://t.me/Gtvmotor2004_officail",
  channel: "https://t.me/gtvmotor2004branch",
  maps: "https://maps.app.goo.gl/JY9sbuoGcMd2Qr239?g_st=",
  facebook: "https://www.facebook.com/GTVMotorcambodia2004/",
};

const copy = {
  en: {
    skip: "Skip to content",
    nav: ["Models", "Experience", "Showroom"],
    book: "Book a test drive",
    eyebrow: "GTV MOTOR 2004 · PHNOM PENH",
    heroTitle: "A GTV for every road ahead.",
    heroBody:
      "Discover the current GTV range at our Street 2004 showroom. Compare models, see transparent pricing, and arrange a personal test drive.",
    explore: "Discover the range",
    directions: "Visit the showroom",
    quickCall: "Call a sales advisor",
    quickChat: "Message on Telegram",
    quickMap: "Open showroom map",
    quickMapValue: "Street 2004",
    contactShortcuts: "Contact shortcuts",
    modelsKicker: "The GTV range",
    modelsTitle: "Choose your direction.",
    modelsBody:
      "Select a model to explore its character, current versions, and showroom pricing.",
    from: "From",
    currentPrice: "Current showroom price",
    bookModel: "Book this model",
    contactSales: "Call sales",
    galleryLabel: "View",
    pricingNote:
      "Displayed prices are provided by GTV Motor 2004 and remain subject to final availability confirmation.",
    experienceKicker: "The showroom experience",
    experienceTitle: "A clearer way to choose your next car.",
    experienceBody:
      "See the proportions in person, settle into the cabin, and drive the model that fits your life. One advisor guides the entire visit.",
    experiencePoints: [
      "Current vehicles ready to view",
      "Personal walk-through and test drive",
      "Clear version and price consultation",
    ],
    showroomKicker: "GTV Motor 2004",
    showroomTitle: "Your showroom on Street 2004.",
    hoursLabel: "Opening hours",
    hours: "Daily · 8:30 AM–8:00 PM",
    phoneLabel: "Sales hotline",
    locationLabel: "Location",
    location: "Street 2004 · Phnom Penh",
    call: "Call now",
    telegram: "Telegram",
    facebook: "Facebook",
    map: "Directions",
    formKicker: "Book your drive",
    formTitle: "Experience your chosen GTV in person.",
    formBody:
      "Send your preferred model and visit time. A GTV Motor 2004 advisor will contact you to confirm the appointment.",
    footer: "Vehicles, showroom visits, and test drive appointments.",
    channelLabel: "Telegram Channel",
  },
  km: {
    skip: "រំលងទៅមាតិកា",
    nav: ["ម៉ូដែល", "បទពិសោធន៍", "ទីតាំង"],
    book: "កក់បើកសាកល្បង",
    eyebrow: "GTV MOTOR 2004 · ភ្នំពេញ",
    heroTitle: "រថយន្ត GTV សម្រាប់គ្រប់ផ្លូវទៅមុខ។",
    heroBody:
      "ស្វែងយល់ពីរថយន្ត GTV ដែលមាននៅសាខាផ្លូវ 2004 ប្រៀបធៀបម៉ូដែល និងតម្លៃ ហើយកក់ការបើកសាកល្បងផ្ទាល់។",
    explore: "ស្វែងយល់ពីរថយន្ត",
    directions: "មកកាន់បន្ទប់តាំងបង្ហាញ",
    quickCall: "ទូរស័ព្ទទៅបុគ្គលិកលក់",
    quickChat: "ផ្ញើសារតាម Telegram",
    quickMap: "មើលទីតាំងបន្ទប់តាំងបង្ហាញ",
    quickMapValue: "ផ្លូវ 2004",
    contactShortcuts: "ផ្លូវទំនាក់ទំនងរហ័ស",
    modelsKicker: "រថយន្ត GTV",
    modelsTitle: "ជ្រើសរើសទិសដៅរបស់អ្នក។",
    modelsBody:
      "ជ្រើសម៉ូដែល ដើម្បីមើលលក្ខណៈពិសេស ជម្រើស និងតម្លៃបច្ចុប្បន្ន។",
    from: "ចាប់ពី",
    currentPrice: "តម្លៃនៅបន្ទប់តាំងបង្ហាញ",
    bookModel: "កក់សាកល្បងម៉ូដែលនេះ",
    contactSales: "ទូរស័ព្ទទៅផ្នែកលក់",
    galleryLabel: "មើលរូបភាព",
    pricingNote:
      "តម្លៃត្រូវបានផ្តល់ដោយ GTV Motor 2004 ហើយត្រូវបញ្ជាក់ចុងក្រោយតាមស្តុកជាក់ស្តែង។",
    experienceKicker: "បទពិសោធន៍នៅបន្ទប់តាំងបង្ហាញ",
    experienceTitle: "វិធីកាន់តែងាយក្នុងការជ្រើសរើសរថយន្តបន្ទាប់របស់អ្នក។",
    experienceBody:
      "មើលរូបរាងផ្ទាល់ សាកល្បងអង្គុយក្នុងកាប៊ីន និងបើកសាកល្បងម៉ូដែលដែលស័ក្តិសមនឹងជីវិតរបស់អ្នក។",
    experiencePoints: [
      "រថយន្តបច្ចុប្បន្នសម្រាប់មើលផ្ទាល់",
      "ការណែនាំលម្អិត និងបើកសាកល្បង",
      "ព័ត៌មានច្បាស់អំពីជម្រើស និងតម្លៃ",
    ],
    showroomKicker: "GTV Motor 2004",
    showroomTitle: "បន្ទប់តាំងបង្ហាញរបស់អ្នកនៅផ្លូវ 2004។",
    hoursLabel: "ម៉ោងបើកដំណើរការ",
    hours: "រៀងរាល់ថ្ងៃ · 8:30 ព្រឹក–8:00 យប់",
    phoneLabel: "លេខទូរស័ព្ទផ្នែកលក់",
    locationLabel: "ទីតាំង",
    location: "ផ្លូវ 2004 · ភ្នំពេញ",
    call: "ទូរស័ព្ទឥឡូវនេះ",
    telegram: "Telegram",
    facebook: "Facebook",
    map: "មើលផ្លូវ",
    formKicker: "កក់ការបើកសាកល្បង",
    formTitle: "សាកល្បងរថយន្ត GTV ដែលអ្នកបានជ្រើសរើស។",
    formBody:
      "ផ្ញើម៉ូដែល និងពេលវេលាដែលអ្នកចង់មក។ បុគ្គលិក GTV Motor 2004 នឹងទាក់ទងដើម្បីបញ្ជាក់ការណាត់ជួប។",
    footer: "រថយន្ត ទស្សនាបន្ទប់តាំងបង្ហាញ និងការកក់បើកសាកល្បង។",
    channelLabel: "ឆានែល Telegram",
  },
  zh: {
    skip: "跳至主要内容",
    nav: ["车型", "展厅体验", "门店信息"],
    book: "预约试驾",
    eyebrow: "GTV MOTOR 2004 · 金边",
    heroTitle: "为每一段前路，选择一辆 GTV。",
    heroBody: "到访我们位于 2004 路的展厅，浏览现有 GTV 车型、比较版本与价格，并预约专属试驾。",
    explore: "浏览全部车型",
    directions: "前往展厅",
    quickCall: "致电销售顾问",
    quickChat: "通过 Telegram 咨询",
    quickMap: "打开展厅地图",
    quickMapValue: "2004 路",
    contactShortcuts: "快捷联系方式",
    modelsKicker: "GTV 车型系列",
    modelsTitle: "选择适合你的方向。",
    modelsBody: "选择车型，查看车辆定位、当前版本、展厅价格与实拍图片。",
    from: "起售价",
    currentPrice: "当前展厅价格",
    bookModel: "预约这款车型",
    contactSales: "联系销售",
    galleryLabel: "查看",
    pricingNote: "页面价格由 GTV Motor 2004 提供，最终价格与库存情况以展厅确认为准。",
    experienceKicker: "展厅体验",
    experienceTitle: "用更清晰的方式，选择你的下一辆车。",
    experienceBody: "现场查看车身比例、体验座舱空间，并试驾真正适合你的车型。由一位销售顾问全程为你服务。",
    experiencePoints: ["现有车辆可到店实看", "专属车辆讲解与试驾", "清晰的版本与价格咨询"],
    showroomKicker: "GTV Motor 2004",
    showroomTitle: "位于 2004 路的 GTV 展厅。",
    hoursLabel: "营业时间",
    hours: "每天 · 上午 8:30–晚上 8:00",
    phoneLabel: "销售热线",
    locationLabel: "展厅位置",
    location: "2004 路 · 金边",
    call: "立即致电",
    telegram: "Telegram",
    facebook: "Facebook",
    map: "查看路线",
    formKicker: "预约试驾",
    formTitle: "亲自体验你选择的 GTV。",
    formBody: "提交意向车型和到店时间，GTV Motor 2004 销售顾问会联系你确认预约。",
    footer: "车型浏览、展厅到访与试驾预约。",
    channelLabel: "Telegram 频道",
  },
} as const;

const vehicles: Array<{
  name: string;
  bookingModel: PreferredModel;
  type: Record<SiteLanguage, string>;
  description: Record<SiteLanguage, string>;
  price: string;
  prices: Array<{ label: string; labelKm: string; labelZh: string; value: string }>;
  gallery: Array<{ src: string; position?: string }>;
}> = [
  {
    name: "GTV JETTA VS",
    bookingModel: "GTV JETTA VS",
    type: { en: "Urban SUV", km: "SUV សម្រាប់ប្រើប្រាស់ប្រចាំថ្ងៃ", zh: "城市 SUV" },
    description: {
      en: "Confident road presence, practical SUV space, and everyday ease for city and family life.",
      km: "រូបរាងទំនើប កន្លែងប្រើប្រាស់ទូលាយ និងងាយស្រួលសម្រាប់ទីក្រុង និងគ្រួសារ។",
      zh: "兼顾醒目的道路姿态、实用的 SUV 空间与城市家庭日常使用。",
    },
    price: "$22,500",
    prices: [],
    gallery: [
      { src: "/vehicles/gtv-lineup/jetta-vs-front.jpg" },
      { src: "/vehicles/gtv-lineup/jetta-vs-rear.jpg" },
      { src: "/vehicles/gtv-lineup/jetta-vs-cockpit.jpg" },
    ],
  },
  {
    name: "GTV KAIN PHEV",
    bookingModel: "GTV KAIN PHEV Option 4",
    type: { en: "Plug-in hybrid SUV", km: "SUV Plug-in Hybrid", zh: "插电式混合动力 SUV" },
    description: {
      en: "Electrified efficiency, generous cabin comfort, and technology shaped for longer journeys.",
      km: "ប្រសិទ្ធភាព PHEV ផាសុកភាពក្នុងកាប៊ីន និងបច្ចេកវិទ្យាសម្រាប់ការធ្វើដំណើរឆ្ងាយ។",
      zh: "兼顾插混效率、宽适座舱与长途出行所需的科技配置。",
    },
    price: "$31,500",
    prices: [
      { label: "Option 4", labelKm: "ជម្រើស 4", labelZh: "版本 4", value: "$31,500" },
      { label: "Option 5", labelKm: "ជម្រើស 5", labelZh: "版本 5", value: "$33,500" },
    ],
    gallery: [
      { src: "/vehicles/gtv-lineup/kain-phev-front.jpg", position: "center top" },
      { src: "/vehicles/gtv-lineup/kain-phev-driving.jpg" },
      { src: "/vehicles/gtv-lineup/kain-phev-cockpit.jpg" },
    ],
  },
  {
    name: "GTV REAHU PHEV A8",
    bookingModel: "GTV REAHU PHEV A8 Option 1",
    type: { en: "Plug-in hybrid sedan", km: "រថយន្ត Sedan Plug-in Hybrid", zh: "插电式混合动力轿车" },
    description: {
      en: "A sleek plug-in hybrid sedan balancing refined comfort with efficient daily performance.",
      km: "Sedan Plug-in Hybrid ទំនើប ដែលផ្តល់ផាសុកភាព និងប្រសិទ្ធភាពក្នុងការប្រើប្រាស់ប្រចាំថ្ងៃ។",
      zh: "一款兼顾精致舒适与日常高效表现的插电式混合动力轿车。",
    },
    price: "$19,800",
    prices: [
      { label: "Option 1", labelKm: "ជម្រើស 1", labelZh: "版本 1", value: "$19,800" },
      { label: "Option 2", labelKm: "ជម្រើស 2", labelZh: "版本 2", value: "$20,800" },
    ],
    gallery: [
      { src: "/vehicles/gtv-lineup/reahu-a8-side.jpg" },
      { src: "/vehicles/gtv-lineup/reahu-a8-rear.jpg" },
      { src: "/vehicles/gtv-lineup/reahu-a8-cockpit.jpg" },
    ],
  },
  {
    name: "GTV REACHSEY 212",
    bookingModel: "GTV REACHSEY 212 Gasoline",
    type: { en: "4×4 off-road SUV", km: "SUV 4×4 សម្រាប់ Off-road", zh: "4×4 越野 SUV" },
    description: {
      en: "Purposeful 4×4 engineering, authentic off-road character, and gasoline or diesel power.",
      km: "សមត្ថភាព 4×4 រចនាបែប Off-road ពិតប្រាកដ ជាមួយជម្រើសម៉ាស៊ីនសាំង ឬម៉ាស៊ូត។",
      zh: "强调真实 4×4 越野能力，并提供汽油或柴油动力选择。",
    },
    price: "$36,500",
    prices: [
      { label: "Gasoline", labelKm: "ម៉ាស៊ីនសាំង", labelZh: "汽油版", value: "$36,500" },
      { label: "Diesel", labelKm: "ម៉ាស៊ូត", labelZh: "柴油版", value: "$37,900" },
    ],
    gallery: [
      { src: "/vehicles/gtv-lineup/reachsey-212-front.jpg" },
      { src: "/vehicles/gtv-lineup/reachsey-212-rear.jpg" },
      { src: "/vehicles/gtv-lineup/reachsey-212-cockpit.jpg" },
    ],
  },
];

export function ShowroomHome() {
  const [language, setLanguage] = useState<SiteLanguage>("en");
  const [activeSection, setActiveSection] = useState("home");
  const [vehicleIndex, setVehicleIndex] = useState(0);
  const [imageIndex, setImageIndex] = useState(0);
  const [bookingModel, setBookingModel] = useState<PreferredModel>(vehicles[0].bookingModel);
  const t = copy[language];
  const vehicle = vehicles[vehicleIndex];
  const activeImage = vehicle.gallery[imageIndex];

  useEffect(() => {
    try {
      const savedLanguage = window.localStorage.getItem("gtv-language");
      if (savedLanguage === "en" || savedLanguage === "km" || savedLanguage === "zh") {
        queueMicrotask(() => setLanguage(savedLanguage));
      }
    } catch {
      // Use English when localStorage is unavailable.
    }
  }, []);

  useEffect(() => {
    const sections = ["home", "models", "experience", "showroom", "test-drive"]
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        const visibleSection = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visibleSection?.target.id) setActiveSection(visibleSection.target.id);
      },
      { rootMargin: "-18% 0px -62%", threshold: [0.05, 0.2, 0.45] },
    );
    sections.forEach((section) => sectionObserver.observe(section));
    return () => sectionObserver.disconnect();
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const header = document.querySelector<HTMLElement>("[data-premium-header]");
    const heroMedia = document.querySelector<HTMLElement>("[data-hero-parallax]");
    const revealItems = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    root.classList.add("motion-ready");

    const observer = reduceMotion
      ? null
      : new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (!entry.isIntersecting) return;
              entry.target.classList.add("is-visible");
              observer?.unobserve(entry.target);
            });
          },
          { rootMargin: "0px 0px -10%", threshold: 0.12 },
        );

    revealItems.forEach((item) => {
      if (reduceMotion) item.classList.add("is-visible");
      else observer?.observe(item);
    });

    let frame = 0;
    const updateScrollEffects = () => {
      frame = 0;
      const scrollTop = window.scrollY;
      const pageHeight = document.documentElement.scrollHeight - window.innerHeight;
      root.style.setProperty("--scroll-progress", String(pageHeight > 0 ? scrollTop / pageHeight : 0));
      header?.setAttribute("data-scrolled", String(scrollTop > 24));
      if (!reduceMotion) {
        heroMedia?.style.setProperty("--parallax-y", `${Math.min(scrollTop * 0.075, 54)}px`);
      }
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(updateScrollEffects);
    };

    updateScrollEffects();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer?.disconnect();
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
      root.classList.remove("motion-ready");
      root.style.removeProperty("--scroll-progress");
    };
  }, []);

  function chooseLanguage(next: SiteLanguage) {
    setLanguage(next);
    try {
      window.localStorage.setItem("gtv-language", next);
    } catch {
      // The language switch remains usable without localStorage.
    }
  }

  function chooseVehicle(index: number) {
    setVehicleIndex(index);
    setImageIndex(0);
    setBookingModel(vehicles[index].bookingModel);
  }

  function prepareBooking() {
    setBookingModel(vehicle.bookingModel);
  }

  return (
    <main lang={language === "zh" ? "zh-CN" : language} className="min-h-screen overflow-hidden bg-[#050505] pb-[calc(6rem+env(safe-area-inset-bottom))] sm:pb-0">
      <a href="#main-content" className="fixed left-4 top-3 z-[200] -translate-y-20 bg-white px-4 py-3 text-sm font-semibold text-black transition focus:translate-y-0">{t.skip}</a>
      <header data-premium-header data-scrolled="false" className="premium-header fixed inset-x-0 top-0 z-50 border-b border-transparent bg-black/30 backdrop-blur-md">
        <nav aria-label="Primary navigation" className="gtv-container flex h-[4.5rem] items-center justify-between gap-2 sm:h-[4.75rem] sm:gap-5">
          <Link href="#home" aria-label="GTV Motor 2004 home" className="min-w-0 shrink">
            <Image src="/gtv-wordmark.svg" alt="GTV Motor 2004" width={260} height={52} priority loading="eager" className="h-auto w-full max-w-[150px] sm:h-11 sm:w-auto sm:max-w-none" />
          </Link>

          <div className="hidden items-center gap-7 text-[0.82rem] text-zinc-300 lg:flex xl:gap-9">
            {(["models", "experience", "showroom"] as const).map((id, index) => (
              <Link key={id} href={`#${id}`} aria-current={activeSection === id ? "location" : undefined} className={`relative py-3 transition after:absolute after:inset-x-0 after:bottom-1 after:h-px after:origin-left after:bg-white after:transition-transform ${activeSection === id ? "text-white after:scale-x-100" : "hover:text-white after:scale-x-0"}`}>{t.nav[index]}</Link>
            ))}
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <div className="flex rounded-full border border-white/15 bg-white/[0.05] p-1" aria-label="Language">
              {(["en", "km", "zh"] as const).map((item) => (
                <button key={item} type="button" onClick={() => chooseLanguage(item)} aria-pressed={language === item} className={`min-h-9 rounded-full px-2 text-[0.7rem] font-semibold transition sm:px-3 sm:text-xs ${language === item ? "bg-white text-black" : "text-zinc-400 hover:text-white"}`}>
                  {item === "en" ? "EN" : item === "km" ? "ខ្មែរ" : "中文"}
                </button>
              ))}
            </div>
            <Link href="#test-drive" aria-current={activeSection === "test-drive" ? "location" : undefined} className="hidden min-h-10 items-center bg-white px-4 text-[0.82rem] font-semibold text-black transition hover:bg-zinc-200 sm:inline-flex lg:px-5">{t.book}</Link>
          </div>
        </nav>
        <div className="site-progress" aria-hidden="true" />
      </header>

      <div id="main-content">
      <section id="home" className="relative flex min-h-[100svh] items-end overflow-hidden pt-[4.5rem] sm:pt-[4.75rem]">
        <div data-hero-parallax className="premium-hero-media absolute inset-0">
          <Image src="/vehicles/gtv-lineup/kain-phev-driving.jpg" alt="GTV KAIN PHEV driving on the road" fill priority loading="eager" sizes="100vw" className="hero-vehicle object-cover object-[70%_center] sm:object-[62%_center] lg:object-center" />
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(0_0_0_/_0.14),transparent_34%,rgb(0_0_0_/_0.82)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(0_0_0_/_0.7),transparent_68%)] sm:bg-[linear-gradient(90deg,rgb(0_0_0_/_0.68),transparent_64%)]" />
        <div className="gtv-container hero-copy relative z-10 pb-8 sm:pb-12 lg:pb-16">
          <p className="gtv-kicker">{t.eyebrow}</p>
          <h1 className="mt-4 max-w-[12ch] text-[clamp(2.75rem,13vw,4.2rem)] font-medium leading-[0.94] tracking-[-0.045em] sm:max-w-[13ch] sm:text-[clamp(4rem,8vw,6.6rem)] lg:max-w-[12ch]">{t.heroTitle}</h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-zinc-200 sm:mt-6 sm:text-lg sm:leading-8">{t.heroBody}</p>
          <div className="mt-7 grid gap-3 sm:flex sm:items-center">
            <Link href="#models" className="gtv-button-primary inline-flex items-center justify-center gap-3">{t.explore}<ArrowRight className="size-5" /></Link>
            <a href={contact.maps} target="_blank" rel="noreferrer" className="gtv-button-secondary inline-flex items-center justify-center gap-3 bg-black/45">{t.directions}<ExternalLink className="size-5" /></a>
          </div>
        </div>
      </section>

      <section aria-label={t.contactShortcuts} className="border-y border-white/10 bg-[#09090a] py-3 sm:py-0">
        <div data-reveal="fade" className="gtv-container grid gap-2 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-white/10">
          <QuickLink icon={Phone} label={t.quickCall} value={contact.phoneDisplay} href={contact.phoneHref} />
          <QuickLink icon={MessageCircle} label={t.quickChat} value="Telegram" href={contact.telegram} external />
          <QuickLink icon={MapPin} label={t.quickMap} value={t.quickMapValue} href={contact.maps} external />
        </div>
      </section>

      <section id="models" className="scroll-mt-20 py-20 sm:py-24 lg:py-32">
        <div className="gtv-container">
          <p className="gtv-kicker">{t.modelsKicker}</p>
          <div data-reveal className="mt-4 grid gap-5 lg:grid-cols-[1fr_0.62fr] lg:items-end">
            <h2 className="gtv-section-title">{t.modelsTitle}</h2>
            <p className="text-lg leading-8 text-zinc-400">{t.modelsBody}</p>
          </div>

          <div data-reveal role="tablist" aria-label={t.modelsKicker} className="mt-10 grid grid-cols-2 gap-px overflow-hidden border border-white/12 bg-white/12 sm:grid-cols-4">
            {vehicles.map((item, index) => (
              <button key={item.name} id={`vehicle-tab-${index}`} role="tab" aria-controls="vehicle-panel" type="button" onClick={() => chooseVehicle(index)} aria-selected={vehicleIndex === index} className={`relative min-h-[5.25rem] px-3 py-4 text-left text-sm font-semibold transition duration-200 sm:min-h-24 sm:px-5 ${vehicleIndex === index ? "bg-[#f2f1ed] text-black" : "bg-[#0d0d0f] text-zinc-300 hover:bg-[#161618] hover:text-white"}`}>
                <span className="block text-[0.62rem] font-medium uppercase tracking-[0.14em] opacity-55">0{index + 1}</span>
                <span className="mt-2 block max-w-[15ch] leading-5">{item.name.replace("GTV ", "")}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="gtv-container mt-5">
          <article id="vehicle-panel" role="tabpanel" aria-labelledby={`vehicle-tab-${vehicleIndex}`} data-reveal className="overflow-hidden border border-white/12 bg-[#0d0d0f] shadow-[0_30px_90px_rgb(0_0_0_/_0.32)]">
            <div className="relative border-b border-white/10 px-5 py-6 sm:px-8 sm:py-8 lg:flex lg:items-end lg:justify-between lg:px-10">
              <div>
                <p className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-[#d6b77c]">{vehicle.type[language]}</p>
                <h3 className="mt-2 text-3xl font-medium tracking-[-0.03em] sm:text-5xl">{vehicle.name}</h3>
              </div>
              <p className="mt-4 max-w-xl text-base leading-7 text-zinc-400 lg:mt-0 lg:text-right">{vehicle.description[language]}</p>
            </div>
            <div className="premium-image-hover relative aspect-[4/3] overflow-hidden bg-[#111114] sm:aspect-[16/9] lg:aspect-[2.15/1]">
              <Image key={activeImage.src} src={activeImage.src} alt={`${vehicle.name} exterior and interior view ${imageIndex + 1}`} fill sizes="(max-width: 639px) 100vw, (max-width: 1023px) 94vw, 88rem" className="model-visual object-cover" style={{ objectPosition: activeImage.position ?? "center" }} />
            </div>

            <div className="grid lg:grid-cols-[1fr_0.7fr]">
              <div className="p-5 sm:p-8 lg:p-10">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500">{t.galleryLabel}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {vehicle.gallery.map((image, index) => (
                    <button key={image.src} type="button" onClick={() => setImageIndex(index)} aria-pressed={imageIndex === index} className={`min-h-11 min-w-12 border px-4 text-sm font-medium transition ${imageIndex === index ? "border-white bg-white text-black" : "border-white/15 text-zinc-300 hover:border-white/40"}`}>
                      {t.galleryLabel} {index + 1}
                    </button>
                  ))}
                </div>
              </div>

              <div className="border-t border-white/10 bg-[#09090a] p-5 sm:p-8 lg:border-l lg:border-t-0 lg:p-10">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-zinc-500">{t.currentPrice}</p>
                <p className="font-display mt-3 text-4xl font-medium tracking-[-0.03em] sm:text-5xl">{vehicle.price}</p>
                {vehicle.prices.length > 0 ? (
                  <div className="mt-6 divide-y divide-white/10 border-y border-white/10">
                    {vehicle.prices.map((price) => (
                      <div key={price.label} className="flex items-center justify-between py-3 text-base"><span className="text-zinc-400">{language === "km" ? price.labelKm : language === "zh" ? price.labelZh : price.label}</span><strong className="font-medium">{price.value}</strong></div>
                    ))}
                  </div>
                ) : null}
                <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                  <Link href="#test-drive" onClick={prepareBooking} className="gtv-button-primary inline-flex items-center justify-center gap-3">{t.bookModel}<ArrowRight className="size-5" /></Link>
                  <a href={contact.phoneHref} className="gtv-button-secondary inline-flex items-center justify-center gap-3"><Phone className="size-5" />{t.contactSales}</a>
                </div>
              </div>
            </div>
          </article>
          <p className="mt-5 text-sm leading-6 text-zinc-600">{t.pricingNote}</p>
        </div>
      </section>

      <section id="experience" className="scroll-mt-20 overflow-hidden border-y border-white/10 bg-[#0a0a0b]">
        <div className="grid lg:min-h-[46rem] lg:grid-cols-[0.86fr_1.14fr]">
          <div className="gtv-container flex items-center py-20 sm:py-24 lg:mx-0 lg:max-w-none lg:justify-end lg:px-12">
          <div data-reveal className="w-full max-w-xl lg:py-16">
            <p className="gtv-kicker">{t.experienceKicker}</p>
            <h2 className="mt-4 text-[clamp(2.6rem,6vw,4.7rem)] font-medium leading-[0.98] tracking-[-0.035em]">{t.experienceTitle}</h2>
            <p className="mt-6 max-w-lg text-base leading-7 text-zinc-300 sm:text-lg sm:leading-8">{t.experienceBody}</p>
            <div className="mt-9 border-t border-white/15">
              {t.experiencePoints.map((point, index) => <p key={point} className="grid grid-cols-[2.25rem_1fr] gap-3 border-b border-white/15 py-4 text-sm leading-6 text-white sm:text-base"><span className="font-display text-xs text-[#c9aa70]">0{index + 1}</span><span>{point}</span></p>)}
            </div>
          </div>
          </div>
          <div className="relative min-h-[26rem] overflow-hidden bg-[#111114] sm:min-h-[34rem] lg:min-h-full">
            <Image src="/vehicles/gtv-lineup/reachsey-212-rear.jpg" alt="GTV REACHSEY 212 driving off road" fill sizes="(max-width: 1023px) 100vw, 57vw" className="object-cover object-[64%_center] sm:object-center" />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_65%,rgb(0_0_0_/_0.35))] lg:bg-[linear-gradient(90deg,rgb(0_0_0_/_0.18),transparent_25%)]" />
          </div>
        </div>
      </section>

      <section id="showroom" className="bg-[#f2f1ed] text-[#101010]">
        <div className="gtv-container py-20 sm:py-28 lg:py-32">
          <div className="grid gap-12 lg:grid-cols-[1fr_0.82fr] lg:items-start">
            <div data-reveal>
              <p className="text-xs font-semibold uppercase text-[#8a6b38]">{t.showroomKicker}</p>
              <h2 className="mt-4 max-w-4xl text-5xl font-medium leading-[0.94] sm:text-7xl">{t.showroomTitle}</h2>
            </div>
            <div data-reveal className="border-t border-black/15">
              <LightInfoRow icon={Clock3} label={t.hoursLabel} value={t.hours} />
              <LightInfoRow icon={Phone} label={t.phoneLabel} value={contact.phoneDisplay} />
              <LightInfoRow icon={MapPin} label={t.locationLabel} value={t.location} />
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                <a href={contact.maps} target="_blank" rel="noreferrer" className="inline-flex min-h-14 items-center justify-center gap-2 bg-black px-4 text-base font-semibold text-white transition hover:bg-zinc-800"><MapPin className="size-5" />{t.map}</a>
                <a href={contact.phoneHref} className="inline-flex min-h-14 items-center justify-center gap-2 border border-black bg-transparent px-4 text-base font-semibold transition hover:bg-black hover:text-white"><Phone className="size-5" />{t.call}</a>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-3">
                <a href={contact.telegram} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 border border-black/20 px-3 text-sm font-semibold transition hover:border-black/45"><MessageCircle className="size-4" />{t.telegram}</a>
                <a href={contact.facebook} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 border border-black/20 px-3 text-sm font-semibold transition hover:border-black/45"><Globe2 className="size-4" />{t.facebook}</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="test-drive" className="gtv-container scroll-mt-20 py-20 pb-32 sm:py-24 lg:py-32">
        <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:items-start lg:gap-14 xl:gap-20">
          <div data-reveal className="lg:sticky lg:top-28">
            <p className="gtv-kicker">{t.formKicker}</p>
            <h2 className="gtv-section-title mt-4">{t.formTitle}</h2>
            <p className="mt-6 max-w-lg text-lg leading-8 text-zinc-400">{t.formBody}</p>
            <div className="mt-8 grid gap-3 text-base text-zinc-400">
              <p className="flex items-center gap-3"><Phone className="size-5 text-[#b9965a]" />{contact.phoneDisplay}</p>
              <a href={contact.channel} target="_blank" rel="noreferrer" className="flex items-center gap-3 transition hover:text-white"><MessageCircle className="size-5 text-[#b9965a]" />{t.channelLabel}<ChevronRight className="size-4" /></a>
            </div>
          </div>
          <div data-reveal>
            <TestDriveForm language={language} preferredModel={bookingModel} />
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 py-10">
        <div className="gtv-container grid gap-5 text-sm text-zinc-500 sm:grid-cols-2 sm:items-end">
          <div><Image src="/gtv-wordmark.svg" alt="GTV Motor 2004" width={220} height={44} className="h-9 w-auto" /><p className="mt-4">{t.footer}</p></div>
          <p className="sm:text-right">{t.hours}</p>
        </div>
      </footer>

      <MobileTestDriveCta label={t.book} />
      </div>
    </main>
  );
}

function QuickLink({ external, href, icon: Icon, label, value }: { external?: boolean; href: string; icon: typeof Phone; label: string; value: string }) {
  return <a href={href} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined} className="group flex min-h-20 items-center gap-4 border border-white/10 bg-white/[0.025] px-4 py-4 transition duration-200 hover:border-white/25 hover:bg-white/[0.055] sm:min-h-24 sm:border-0 sm:bg-transparent sm:px-5 lg:px-8"><span className="grid size-10 shrink-0 place-items-center border border-white/15 text-[#d6b77c]"><Icon className="size-[1.1rem]" /></span><span className="min-w-0 flex-1"><span className="block text-xs text-zinc-500">{label}</span><span className="mt-1 block truncate text-sm font-medium text-white sm:text-base">{value}</span></span><ChevronRight className="size-4 text-zinc-600 transition duration-200 group-hover:translate-x-0.5 group-hover:text-white" /></a>;
}

function LightInfoRow({ icon: Icon, label, value }: { icon: typeof Phone; label: string; value: string }) {
  return <div className="grid grid-cols-[2.5rem_1fr] gap-3 border-b border-black/15 py-5"><Icon className="mt-1 size-5 text-[#8a6b38]" /><div><p className="text-sm text-black/50">{label}</p><p className="mt-1 text-lg font-medium">{value}</p></div></div>;
}
