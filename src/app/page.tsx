import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";

import { MobileTestDriveCta } from "@/components/mobile-test-drive-cta";
import { TestDriveForm } from "@/components/test-drive-form";

const specs = [
  { value: "7", label: "Seats", note: "Three-row cabin" },
  { value: "1.6T / 2.0T", label: "Powertrains", note: "Two turbo choices" },
  {
    value: "10 Years / 200,000 km",
    label: "Warranty",
    note: "Reported coverage",
  },
  { value: "US$34,950", label: "From", note: "KAIN 1.6T" },
];

const stories = [
  {
    eyebrow: "Exterior presence",
    title: "A confident stance for every road.",
    copy: "A composed SUV profile designed for family life, business travel, and everyday Cambodian roads.",
    image: "/gtv/kain-exterior.svg",
    imageAlt: "GTV KAIN exterior official photography placeholder",
  },
  {
    eyebrow: "Interior space",
    title: "Seven seats. Space that adapts.",
    copy: "A flexible three-row cabin prepared for passengers, luggage, and the changing rhythm of daily life.",
    image: "/gtv/kain-interior.svg",
    imageAlt: "GTV KAIN seven-seat interior official photography placeholder",
  },
  {
    eyebrow: "Ownership confidence",
    title: "Support for the road ahead.",
    copy: "Reported warranty coverage of 10 years or 200,000 km brings long-term confidence to every journey.",
    image: "/gtv/kain-hero.svg",
    imageAlt: "GTV KAIN ownership official photography placeholder",
  },
];

const gallery = [
  {
    title: "Road presence",
    caption: "A wide, grounded SUV silhouette.",
    image: "/gtv/kain-exterior.svg",
    className: "md:col-span-7 md:row-span-2",
  },
  {
    title: "Seven-seat cabin",
    caption: "Comfort and flexibility across three rows.",
    image: "/gtv/kain-interior.svg",
    className: "md:col-span-5",
  },
  {
    title: "KAIN design study",
    caption: "Official vehicle photography will replace this concept visual.",
    image: "/gtv/kain-hero.svg",
    className: "md:col-span-5",
  },
];

const versions = [
  {
    model: "KAIN 1.6T",
    price: "US$34,950",
    note: "Balanced turbo performance for everyday driving.",
  },
  {
    model: "KAIN 2.0T",
    price: "US$37,950",
    note: "More power for confident long-distance journeys.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#050505] pb-24 sm:pb-0">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-black/55 backdrop-blur-xl">
        <nav className="gtv-container flex h-16 items-center justify-between">
          <Link href="#vehicle" className="flex items-center gap-3">
            <span className="grid size-9 place-items-center border border-white/20 bg-white/[0.06] text-sm font-bold">
              G
            </span>
            <span className="text-sm font-semibold tracking-[0.18em]">
              GTV MOTOR
            </span>
          </Link>
          <div className="hidden items-center gap-8 text-sm text-zinc-300 md:flex">
            <Link href="#design" className="transition hover:text-white">
              Design
            </Link>
            <Link href="#versions" className="transition hover:text-white">
              Versions
            </Link>
            <Link href="#test-drive" className="transition hover:text-white">
              Test Drive
            </Link>
          </div>
          <Link
            href="#test-drive"
            className="inline-flex min-h-10 items-center border border-white/20 px-4 text-sm font-semibold transition hover:border-white/40 hover:bg-white hover:text-black"
          >
            Book Drive
          </Link>
        </nav>
      </header>

      <section id="vehicle" className="gtv-hero">
        <div className="gtv-hero-atmosphere" />
        <div className="gtv-container relative z-10 flex min-h-[calc(100svh-4rem)] flex-col pt-16">
          <div className="hero-copy pt-7 sm:pt-10 lg:pt-12">
            <p className="gtv-kicker">GTV Motor Cambodia</p>
            <h1 className="gtv-showcase-title mt-3">GTV KAIN</h1>
            <p className="mt-3 text-xl font-medium text-zinc-100 sm:text-2xl lg:text-3xl">
              7-Seater SUV for Cambodian Roads
            </p>
          </div>

          <div className="gtv-hero-stage hero-vehicle">
            {/* Replace this concept placeholder with official GTV KAIN photography. */}
            <Image
              src="/gtv/kain-hero.svg"
              alt="GTV KAIN SUV official photography placeholder"
              fill
              priority
              loading="eager"
              className="scale-[1.22] object-cover object-center sm:scale-[1.12] lg:scale-105"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_58%,#050505_100%)]" />
          </div>

          <div className="hero-copy relative z-10 mt-auto grid gap-6 pb-8 sm:pb-10 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="max-w-md text-lg leading-8 text-zinc-300">
                Power, space, and confidence for every journey.
              </p>
              <p className="mt-3 text-xs tracking-[0.08em] text-zinc-600">
                Concept vehicle visual · Official photography ready to replace
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:flex">
              <Link
                href="#test-drive"
                className="gtv-button-primary inline-flex items-center justify-center gap-2 whitespace-nowrap px-3 !text-[0.82rem] sm:gap-3 sm:px-6 sm:!text-base"
              >
                Book Test Drive
                <ArrowRight className="size-5" />
              </Link>
              <Link
                href="#specs"
                className="gtv-button-secondary inline-flex items-center justify-center gap-2 whitespace-nowrap px-3 !text-[0.82rem] sm:gap-3 sm:px-6 sm:!text-base"
              >
                Explore Vehicle
                <ArrowDown className="size-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="specs" className="gtv-container gtv-section">
        <div className="mb-8 sm:mb-12">
          <p className="gtv-kicker">KAIN at a glance</p>
          <h2 className="gtv-section-title mt-3">The numbers that matter.</h2>
        </div>
        <div className="grid grid-cols-2 border-y border-white/15 md:grid-cols-4">
          {specs.map((spec, index) => (
            <article
              key={spec.label}
              className={`py-7 sm:py-10 md:px-7 ${
                index % 2 === 0 ? "border-r border-white/15" : ""
              } ${index < 2 ? "border-b border-white/15 md:border-b-0" : ""} md:border-r md:last:border-r-0`}
            >
              <p className="gtv-spec-number">{spec.value}</p>
              <p className="mt-3 text-base font-medium text-zinc-100 sm:text-lg">
                {spec.label}
              </p>
              <p className="mt-1 text-sm text-zinc-600">{spec.note}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="design" className="border-y border-white/10 bg-[#09090b]">
        {stories.map((story, index) => (
          <article
            key={story.eyebrow}
            className="grid border-b border-white/10 last:border-b-0 lg:min-h-[44rem] lg:grid-cols-2"
          >
            <div
              className={`relative min-h-[22rem] overflow-hidden sm:min-h-[32rem] lg:min-h-0 ${
                index % 2 === 1 ? "lg:order-2" : ""
              }`}
            >
              <Image
                src={story.image}
                alt={story.imageAlt}
                fill
                className="scale-105 object-cover transition duration-700 hover:scale-100"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgb(0_0_0_/_0.62))] lg:bg-[linear-gradient(90deg,transparent_62%,#09090b)]" />
            </div>
            <div className="flex items-center px-4 py-12 sm:px-8 sm:py-16 lg:px-[clamp(3rem,7vw,8rem)]">
              <div className="max-w-xl">
                <p className="gtv-kicker">{story.eyebrow}</p>
                <h2 className="gtv-story-title mt-5">{story.title}</h2>
                <p className="mt-6 max-w-lg text-lg leading-8 text-zinc-400">
                  {story.copy}
                </p>
                {index === 2 ? (
                  <p className="mt-6 border-l border-[#c1121f] pl-4 text-sm leading-6 text-zinc-500">
                    Final warranty terms are subject to confirmation by the GTV
                    sales team.
                  </p>
                ) : null}
              </div>
            </div>
          </article>
        ))}
      </section>

      <section className="gtv-container gtv-section">
        <div className="mb-8 grid gap-5 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="gtv-kicker">Media showcase</p>
            <h2 className="gtv-section-title mt-3">Explore every angle.</h2>
          </div>
          <p className="max-w-md text-base leading-7 text-zinc-500">
            Concept placeholders are ready to be replaced with official GTV
            KAIN exterior and cabin photography.
          </p>
        </div>
        <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-3 md:mx-0 md:grid md:grid-cols-12 md:grid-rows-2 md:overflow-visible md:px-0 md:pb-0">
          {gallery.map((item) => (
            <GalleryFrame key={item.title} {...item} />
          ))}
        </div>
      </section>

      <section id="versions" className="border-y border-white/10 bg-[#0b0b0d]">
        <div className="gtv-container gtv-section">
          <div className="mb-10 max-w-3xl">
            <p className="gtv-kicker">Versions & price</p>
            <h2 className="gtv-section-title mt-3">Choose your KAIN.</h2>
            <p className="mt-5 max-w-xl text-lg leading-8 text-zinc-400">
              Two turbo powertrains. Seven seats. One confident SUV.
            </p>
          </div>
          <div className="grid gap-4 lg:grid-cols-2">
            {versions.map((version, index) => (
              <article key={version.model} className="gtv-version-panel">
                <div className="flex items-center justify-between gap-4">
                  <p className="text-sm tracking-[0.14em] text-zinc-500">
                    GTV
                  </p>
                  <span className="text-sm text-zinc-600">0{index + 1}</span>
                </div>
                <h3 className="mt-10 text-4xl font-medium tracking-[-0.05em] sm:text-5xl">
                  {version.model}
                </h3>
                <p className="mt-3 max-w-md text-base leading-7 text-zinc-500">
                  {version.note}
                </p>
                <div className="mt-12 border-t border-white/15 pt-6">
                  <p className="text-sm text-zinc-500">7 Seats · From</p>
                  <p className="mt-2 text-4xl font-medium tracking-[-0.05em] sm:text-5xl">
                    {version.price}
                  </p>
                </div>
                <Link
                  href="#test-drive"
                  className="gtv-button-secondary mt-8 inline-flex w-full items-center justify-center gap-3 sm:w-auto"
                >
                  Book Test Drive
                  <ArrowRight className="size-5" />
                </Link>
              </article>
            ))}
          </div>
          <p className="mt-5 text-sm leading-6 text-zinc-600">
            Final price and availability may vary. Please confirm with GTV sales
            team.
          </p>
        </div>
      </section>

      <section id="test-drive" className="gtv-container scroll-mt-16 py-20 pb-32 sm:py-28 lg:py-36">
        <div className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:items-start">
          <div className="lg:sticky lg:top-28">
            <p className="gtv-kicker">Private consultation</p>
            <h2 className="gtv-section-title mt-3">
              Experience GTV KAIN in person.
            </h2>
            <p className="mt-5 max-w-md text-lg leading-8 text-zinc-400">
              Choose your preferred version and time. A GTV sales advisor will
              contact you shortly.
            </p>
          </div>
          <TestDriveForm />
        </div>
      </section>

      <footer className="border-t border-white/10 py-8">
        <div className="gtv-container grid gap-3 text-sm text-zinc-600 sm:grid-cols-2 sm:items-center">
          <p>GTV Motor Cambodia · GTV KAIN digital showroom</p>
          <p className="sm:text-right">
            Vehicle visuals are placeholders pending official assets.
          </p>
        </div>
      </footer>

      <MobileTestDriveCta />
    </main>
  );
}

function GalleryFrame({
  caption,
  className,
  image,
  title,
}: {
  caption: string;
  className: string;
  image: string;
  title: string;
}) {
  return (
    <article
      className={`relative h-[30rem] w-[86vw] shrink-0 snap-center overflow-hidden border border-white/10 bg-[#111114] md:h-auto md:min-h-[23rem] md:w-auto ${className}`}
    >
      <Image src={image} alt={`${title} placeholder`} fill className="object-cover" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_48%,rgb(0_0_0_/_0.86))]" />
      <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
        <h3 className="text-2xl font-medium tracking-[-0.035em]">{title}</h3>
        <p className="mt-2 max-w-md text-base leading-7 text-zinc-400">
          {caption}
        </p>
      </div>
    </article>
  );
}
