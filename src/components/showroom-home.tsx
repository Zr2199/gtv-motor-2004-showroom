"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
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

export type SiteLanguage = "en" | "km";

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
  },
  km: {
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
  },
} as const;

const vehicles: Array<{
  name: string;
  bookingModel: PreferredModel;
  type: Record<SiteLanguage, string>;
  description: Record<SiteLanguage, string>;
  price: string;
  prices: Array<{ label: string; labelKm: string; value: string }>;
  gallery: Array<{ src: string; position?: string }>;
}> = [
  {
    name: "GTV JETTA VS",
    bookingModel: "GTV JETTA VS",
    type: { en: "Urban SUV", km: "SUV សម្រាប់ប្រើប្រាស់ប្រចាំថ្ងៃ" },
    description: {
      en: "Confident road presence, practical SUV space, and everyday ease for city and family life.",
      km: "រូបរាងទំនើប កន្លែងប្រើប្រាស់ទូលាយ និងងាយស្រួលសម្រាប់ទីក្រុង និងគ្រួសារ។",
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
    type: { en: "Plug-in hybrid SUV", km: "SUV Plug-in Hybrid" },
    description: {
      en: "Electrified efficiency, generous cabin comfort, and technology shaped for longer journeys.",
      km: "ប្រសិទ្ធភាព PHEV ផាសុកភាពក្នុងកាប៊ីន និងបច្ចេកវិទ្យាសម្រាប់ការធ្វើដំណើរឆ្ងាយ។",
    },
    price: "$31,500",
    prices: [
      { label: "Option 4", labelKm: "ជម្រើស 4", value: "$31,500" },
      { label: "Option 5", labelKm: "ជម្រើស 5", value: "$33,500" },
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
    type: { en: "Plug-in hybrid sedan", km: "រថយន្ត Sedan Plug-in Hybrid" },
    description: {
      en: "A sleek plug-in hybrid sedan balancing refined comfort with efficient daily performance.",
      km: "Sedan Plug-in Hybrid ទំនើប ដែលផ្តល់ផាសុកភាព និងប្រសិទ្ធភាពក្នុងការប្រើប្រាស់ប្រចាំថ្ងៃ។",
    },
    price: "$19,800",
    prices: [
      { label: "Option 1", labelKm: "ជម្រើស 1", value: "$19,800" },
      { label: "Option 2", labelKm: "ជម្រើស 2", value: "$20,800" },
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
    type: { en: "4×4 off-road SUV", km: "SUV 4×4 សម្រាប់ Off-road" },
    description: {
      en: "Purposeful 4×4 engineering, authentic off-road character, and gasoline or diesel power.",
      km: "សមត្ថភាព 4×4 រចនាបែប Off-road ពិតប្រាកដ ជាមួយជម្រើសម៉ាស៊ីនសាំង ឬម៉ាស៊ូត។",
    },
    price: "$36,500",
    prices: [
      { label: "Gasoline", labelKm: "ម៉ាស៊ីនសាំង", value: "$36,500" },
      { label: "Diesel", labelKm: "ម៉ាស៊ូត", value: "$37,900" },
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
  const [vehicleIndex, setVehicleIndex] = useState(0);
  const [imageIndex, setImageIndex] = useState(0);
  const [bookingModel, setBookingModel] = useState<PreferredModel>(vehicles[0].bookingModel);
  const t = copy[language];
  const vehicle = vehicles[vehicleIndex];
  const activeImage = vehicle.gallery[imageIndex];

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
    <main lang={language} className="min-h-screen overflow-hidden bg-[#050505] pb-24 sm:pb-0">
      <header data-premium-header data-scrolled="false" className="premium-header fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-black/80 backdrop-blur-xl">
        <nav className="gtv-container flex h-[4.75rem] items-center justify-between gap-3">
          <Link href="#home" aria-label="GTV Motor 2004 home" className="shrink-0">
            <Image src="/gtv-wordmark.svg" alt="GTV Motor 2004" width={260} height={52} priority className="h-10 w-auto sm:h-11" />
          </Link>

          <div className="hidden items-center gap-8 text-sm text-zinc-300 lg:flex">
            <Link href="#models" className="transition hover:text-white">{t.nav[0]}</Link>
            <Link href="#experience" className="transition hover:text-white">{t.nav[1]}</Link>
            <Link href="#showroom" className="transition hover:text-white">{t.nav[2]}</Link>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <div className="flex rounded-full border border-white/15 bg-white/[0.05] p-1" aria-label="Language">
              {(["en", "km"] as const).map((item) => (
                <button key={item} type="button" onClick={() => chooseLanguage(item)} aria-pressed={language === item} className={`min-h-9 rounded-full px-3 text-xs font-semibold transition ${language === item ? "bg-white text-black" : "text-zinc-400 hover:text-white"}`}>
                  {item === "en" ? "EN" : "ខ្មែរ"}
                </button>
              ))}
            </div>
            <Link href="#test-drive" className="hidden min-h-11 items-center bg-white px-5 text-sm font-semibold text-black transition hover:bg-zinc-200 sm:inline-flex">{t.book}</Link>
          </div>
        </nav>
        <div className="site-progress" aria-hidden="true" />
      </header>

      <section id="home" className="relative flex min-h-[100svh] items-end overflow-hidden pt-[4.75rem]">
        <div data-hero-parallax className="premium-hero-media absolute inset-0">
          <Image src="/vehicles/gtv-lineup/kain-phev-driving.jpg" alt="GTV KAIN PHEV on the road" fill priority sizes="100vw" className="hero-vehicle object-cover object-[62%_center] sm:object-center" />
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(0_0_0_/_0.2),rgb(0_0_0_/_0.1)_35%,rgb(0_0_0_/_0.92)_91%,#050505)]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(0_0_0_/_0.78),transparent_75%)]" />
        <div className="gtv-container hero-copy relative z-10 pb-10 sm:pb-14 lg:pb-20">
          <p className="gtv-kicker">{t.eyebrow}</p>
          <h1 className="mt-4 max-w-5xl text-[3.35rem] font-medium leading-[0.91] sm:text-7xl lg:text-[6.4rem]">{t.heroTitle}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-200 sm:text-xl">{t.heroBody}</p>
          <div className="mt-8 grid gap-3 sm:flex">
            <Link href="#models" className="gtv-button-primary inline-flex items-center justify-center gap-3">{t.explore}<ArrowRight className="size-5" /></Link>
            <a href={contact.maps} target="_blank" rel="noreferrer" className="gtv-button-secondary inline-flex items-center justify-center gap-3 bg-black/45">{t.directions}<ExternalLink className="size-5" /></a>
          </div>
        </div>
      </section>

      <section aria-label="Contact shortcuts" className="border-y border-white/10 bg-[#09090a]">
        <div data-reveal="fade" className="gtv-container grid sm:grid-cols-3 sm:divide-x sm:divide-white/10">
          <QuickLink icon={Phone} label={t.quickCall} value={contact.phoneDisplay} href={contact.phoneHref} />
          <QuickLink icon={MessageCircle} label={t.quickChat} value="Telegram" href={contact.telegram} external />
          <QuickLink icon={MapPin} label={t.quickMap} value="Street 2004" href={contact.maps} external />
        </div>
      </section>

      <section id="models" className="scroll-mt-20 py-20 sm:py-28 lg:py-32">
        <div className="gtv-container">
          <p className="gtv-kicker">{t.modelsKicker}</p>
          <div data-reveal className="mt-4 grid gap-5 lg:grid-cols-[1fr_0.62fr] lg:items-end">
            <h2 className="gtv-section-title">{t.modelsTitle}</h2>
            <p className="text-lg leading-8 text-zinc-400">{t.modelsBody}</p>
          </div>

          <div data-reveal className="mt-10 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {vehicles.map((item, index) => (
              <button key={item.name} type="button" onClick={() => chooseVehicle(index)} aria-pressed={vehicleIndex === index} className={`min-h-16 border px-3 py-3 text-left text-sm font-semibold transition sm:min-h-20 sm:px-5 ${vehicleIndex === index ? "border-white bg-white text-black" : "border-white/12 bg-white/[0.03] text-zinc-300 hover:border-white/30 hover:bg-white/[0.07]"}`}>
                <span className="block text-[0.65rem] font-medium uppercase opacity-55">0{index + 1}</span>
                <span className="mt-1 block leading-5">{item.name.replace("GTV ", "")}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="gtv-container mt-5">
          <article data-reveal className="overflow-hidden border border-white/12 bg-[#0d0d0f] shadow-[0_35px_110px_rgb(0_0_0_/_0.48)]">
            <div className="premium-image-hover relative aspect-[4/3] overflow-hidden sm:aspect-[16/9] lg:aspect-[2.05/1]">
              <Image key={activeImage.src} src={activeImage.src} alt={`${vehicle.name} showroom view`} fill sizes="100vw" className="model-visual object-cover" style={{ objectPosition: activeImage.position ?? "center" }} />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_52%,rgb(0_0_0_/_0.84))]" />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8 lg:p-10">
                <p className="text-xs font-medium uppercase text-[#d6b77c]">{vehicle.type[language]}</p>
                <h3 className="mt-2 text-3xl font-medium sm:text-5xl lg:text-6xl">{vehicle.name}</h3>
              </div>
            </div>

            <div className="grid lg:grid-cols-[1fr_0.7fr]">
              <div className="p-5 sm:p-8 lg:p-10">
                <p className="max-w-2xl text-lg leading-8 text-zinc-300">{vehicle.description[language]}</p>
                <div className="mt-7 flex flex-wrap gap-2">
                  {vehicle.gallery.map((image, index) => (
                    <button key={image.src} type="button" onClick={() => setImageIndex(index)} aria-pressed={imageIndex === index} className={`min-h-11 min-w-12 border px-4 text-sm font-medium transition ${imageIndex === index ? "border-white bg-white text-black" : "border-white/15 text-zinc-300 hover:border-white/40"}`}>
                      {t.galleryLabel} {index + 1}
                    </button>
                  ))}
                </div>
              </div>

              <div className="border-t border-white/10 bg-black/20 p-5 sm:p-8 lg:border-l lg:border-t-0 lg:p-10">
                <p className="text-sm text-zinc-500">{t.currentPrice}</p>
                <p className="font-display mt-2 text-4xl font-medium">{vehicle.price}</p>
                {vehicle.prices.length > 0 ? (
                  <div className="mt-6 divide-y divide-white/10 border-y border-white/10">
                    {vehicle.prices.map((price) => (
                      <div key={price.label} className="flex items-center justify-between py-3 text-base"><span className="text-zinc-400">{language === "km" ? price.labelKm : price.label}</span><strong className="font-medium">{price.value}</strong></div>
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

      <section id="experience" className="relative min-h-[82svh] overflow-hidden border-y border-white/10">
        <Image src="/vehicles/gtv-lineup/reachsey-212-rear.jpg" alt="GTV REACHSEY 212 driving off road" fill sizes="100vw" className="object-cover object-center" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(0_0_0_/_0.9),rgb(0_0_0_/_0.55)_52%,rgb(0_0_0_/_0.1))]" />
        <div className="gtv-container relative z-10 flex min-h-[82svh] items-end py-16 sm:items-center sm:py-24">
          <div data-reveal className="max-w-2xl">
            <p className="gtv-kicker">{t.experienceKicker}</p>
            <h2 className="mt-4 text-4xl font-medium leading-[0.96] sm:text-6xl">{t.experienceTitle}</h2>
            <p className="mt-6 text-lg leading-8 text-zinc-200">{t.experienceBody}</p>
            <div className="mt-8 grid gap-4">
              {t.experiencePoints.map((point) => <p key={point} className="flex items-center gap-3 text-base text-white"><span className="grid size-7 shrink-0 place-items-center rounded-full border border-white/25 bg-black/30"><Check className="size-4" /></span>{point}</p>)}
            </div>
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
              <div className="mt-8 grid grid-cols-2 gap-3">
                <a href={contact.phoneHref} className="inline-flex min-h-14 items-center justify-center gap-2 bg-black px-4 text-base font-semibold text-white"><Phone className="size-5" />{t.call}</a>
                <a href={contact.maps} target="_blank" rel="noreferrer" className="inline-flex min-h-14 items-center justify-center gap-2 border border-black/25 px-4 text-base font-semibold"><MapPin className="size-5" />{t.map}</a>
                <a href={contact.telegram} target="_blank" rel="noreferrer" className="inline-flex min-h-14 items-center justify-center gap-2 border border-black/25 px-4 text-base font-semibold"><MessageCircle className="size-5" />{t.telegram}</a>
                <a href={contact.facebook} target="_blank" rel="noreferrer" className="inline-flex min-h-14 items-center justify-center gap-2 border border-black/25 px-4 text-base font-semibold"><Globe2 className="size-5" />{t.facebook}</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="test-drive" className="gtv-container scroll-mt-20 py-20 pb-32 sm:py-28">
        <div className="grid gap-10 lg:grid-cols-[0.68fr_1.32fr] lg:items-start">
          <div data-reveal className="lg:sticky lg:top-28">
            <p className="gtv-kicker">{t.formKicker}</p>
            <h2 className="gtv-section-title mt-4">{t.formTitle}</h2>
            <p className="mt-6 max-w-lg text-lg leading-8 text-zinc-400">{t.formBody}</p>
            <div className="mt-8 grid gap-3 text-base text-zinc-400">
              <p className="flex items-center gap-3"><Phone className="size-5 text-[#b9965a]" />{contact.phoneDisplay}</p>
              <a href={contact.channel} target="_blank" rel="noreferrer" className="flex items-center gap-3 transition hover:text-white"><MessageCircle className="size-5 text-[#b9965a]" />Telegram Channel<ChevronRight className="size-4" /></a>
            </div>
          </div>
          <div data-reveal>
            <TestDriveForm language={language} preferredModel={bookingModel} />
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 py-8">
        <div className="gtv-container grid gap-5 text-sm text-zinc-500 sm:grid-cols-2 sm:items-end">
          <div><Image src="/gtv-wordmark.svg" alt="GTV Motor 2004" width={220} height={44} className="h-9 w-auto" /><p className="mt-4">{t.footer}</p></div>
          <p className="sm:text-right">Open daily · 8:30 AM–8:00 PM</p>
        </div>
      </footer>

      <MobileTestDriveCta label={t.book} />
    </main>
  );
}

function QuickLink({ external, href, icon: Icon, label, value }: { external?: boolean; href: string; icon: typeof Phone; label: string; value: string }) {
  return <a href={href} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined} className="group flex min-h-24 items-center gap-4 border-b border-white/10 py-5 sm:border-b-0 sm:px-5 lg:px-8"><span className="grid size-11 shrink-0 place-items-center rounded-full border border-white/15 text-[#d6b77c]"><Icon className="size-5" /></span><span className="min-w-0 flex-1"><span className="block text-sm text-zinc-500">{label}</span><span className="mt-1 block truncate text-base font-medium text-white">{value}</span></span><ChevronRight className="size-4 text-zinc-600 transition group-hover:translate-x-1 group-hover:text-white" /></a>;
}

function LightInfoRow({ icon: Icon, label, value }: { icon: typeof Phone; label: string; value: string }) {
  return <div className="grid grid-cols-[2.5rem_1fr] gap-3 border-b border-black/15 py-5"><Icon className="mt-1 size-5 text-[#8a6b38]" /><div><p className="text-sm text-black/50">{label}</p><p className="mt-1 text-lg font-medium">{value}</p></div></div>;
}
