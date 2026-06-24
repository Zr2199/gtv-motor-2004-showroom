import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  CarFront,
  Gauge,
  MapPinned,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { TestDriveForm } from "@/components/test-drive-form";

const specs = [
  { label: "7 Seats", detail: "Family-size cabin", icon: Users },
  { label: "1.6T / 2.0T", detail: "Turbo powertrains", icon: Gauge },
  {
    label: "10 Years / 200,000km",
    detail: "Warranty reported publicly",
    icon: ShieldCheck,
  },
  { label: "From US$34,950", detail: "1.6T version", icon: Sparkles },
];

const highlights = [
  {
    title: "Spacious 7-seat cabin",
    copy: "Room for family, guests, and daily life in Cambodia.",
    icon: Users,
  },
  {
    title: "Confident SUV presence",
    copy: "A strong stance designed to feel calm, solid, and premium.",
    icon: CarFront,
  },
  {
    title: "Built for Cambodian roads",
    copy: "A practical SUV format for city, highway, and weekend travel.",
    icon: MapPinned,
  },
  {
    title: "Long-term ownership support",
    copy: "Warranty support reported publicly: 10 years / 200,000km.",
    icon: ShieldCheck,
  },
];

const versions = [
  {
    model: "GTV KAIN 1.6T",
    seats: "7 Seats",
    price: "From US$34,950",
    accent: "border-[#b9965a]/40",
  },
  {
    model: "GTV KAIN 2.0T",
    seats: "7 Seats",
    price: "From US$37,950",
    accent: "border-[#c1121f]/36",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-black/25 backdrop-blur-2xl">
        <nav className="gtv-container flex h-16 items-center justify-between">
          <Link href="#" className="flex items-center gap-3">
            <span className="grid size-9 place-items-center rounded-xl border border-white/15 bg-white/10 text-sm font-black">
              G
            </span>
            <span className="text-sm font-semibold uppercase tracking-[0.24em]">
              GTV Motor
            </span>
          </Link>
          <div className="hidden items-center gap-7 text-sm font-medium text-zinc-300 sm:flex">
            <Link href="#vehicle" className="transition hover:text-white">
              Vehicle
            </Link>
            <Link href="#specs" className="transition hover:text-white">
              Specs
            </Link>
            <Link href="#test-drive" className="transition hover:text-white">
              Test Drive
            </Link>
          </div>
          <Link
            href="#test-drive"
            className="hidden rounded-full bg-white px-4 py-2 text-sm font-semibold text-black sm:inline-flex"
          >
            Book
          </Link>
        </nav>
      </header>

      <section
        id="vehicle"
        className="relative flex min-h-[100svh] items-end overflow-hidden pb-10 pt-20"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgb(193_18_31_/_0.24),transparent_30%),linear-gradient(180deg,rgb(5_5_5_/_0.2),#050505_92%)]" />
        <Image
          src="/gtv/kain-hero.svg"
          alt="GTV KAIN SUV official photo placeholder"
          fill
          priority
          className="hero-vehicle object-cover object-center opacity-95"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(0_0_0_/_0.28),rgb(0_0_0_/_0.08)_32%,#050505_92%)]" />
        <div className="gtv-container hero-copy relative z-10">
          <div className="max-w-3xl">
            <p className="gtv-kicker">GTV Motor Cambodia</p>
            <h1 className="mt-4 text-[4.4rem] font-semibold uppercase leading-[0.88] tracking-[-0.08em] sm:text-8xl lg:text-[9.5rem]">
              GTV KAIN
            </h1>
            <p className="mt-5 text-xl font-semibold text-zinc-100 sm:text-3xl">
              7-Seater SUV for Cambodian Roads
            </p>
            <p className="mt-4 max-w-lg text-base leading-7 text-zinc-300 sm:text-lg">
              Power, space, and confidence for every journey.
            </p>
            <div className="mt-8 grid gap-3 sm:flex">
              <Link
                href="#test-drive"
                className="gtv-button-primary inline-flex items-center justify-center gap-3"
              >
                Book Test Drive
                <ArrowRight className="size-5" />
              </Link>
              <Link
                href="#specs"
                className="gtv-button-secondary inline-flex items-center justify-center gap-3"
              >
                Explore Vehicle
                <ArrowDown className="size-5" />
              </Link>
            </div>
          </div>
          <div className="mt-10 flex items-center gap-3 text-sm text-zinc-500">
            <span className="h-px w-10 bg-white/20" />
            Scroll for specs
          </div>
        </div>
      </section>

      <section id="specs" className="gtv-container section-reveal py-16 sm:py-24">
        <div className="mb-8">
          <p className="gtv-kicker">Key specs</p>
          <h2 className="mt-3 text-4xl font-semibold tracking-tight sm:text-6xl">
            Built with presence.
          </h2>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {specs.map((spec) => {
            const Icon = spec.icon;
            return (
              <article
                key={spec.label}
                className="gtv-card gtv-metal rounded-[1.75rem] p-5"
              >
                <Icon className="size-6 text-[#b9965a]" />
                <p className="mt-8 text-2xl font-semibold tracking-tight">
                  {spec.label}
                </p>
                <p className="mt-2 text-sm leading-6 text-zinc-400">
                  {spec.detail}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="gtv-container section-reveal py-12 sm:py-20">
        <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <p className="gtv-kicker">Design highlights</p>
            <h2 className="mt-3 text-4xl font-semibold tracking-tight sm:text-6xl">
              Clean SUV confidence.
            </h2>
          </div>
          <p className="max-w-2xl text-base leading-7 text-zinc-400">
            Short, practical product storytelling for a QR-first automotive
            experience.
          </p>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className="gtv-panel rounded-[1.75rem] p-5"
              >
                <div className="flex size-12 items-center justify-center rounded-2xl bg-white text-black">
                  <Icon className="size-5" />
                </div>
                <h3 className="mt-8 text-2xl font-semibold tracking-tight">
                  {item.title}
                </h3>
                <p className="mt-3 text-base leading-7 text-zinc-400">
                  {item.copy}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="gtv-container section-reveal py-12 sm:py-20">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="gtv-kicker">Gallery</p>
            <h2 className="mt-3 text-4xl font-semibold tracking-tight sm:text-6xl">
              Exterior & cabin.
            </h2>
          </div>
          <p className="hidden max-w-sm text-sm leading-6 text-zinc-500 sm:block">
            Replace placeholders with official GTV KAIN photography before
            final launch.
          </p>
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          <GalleryCard
            image="/gtv/kain-exterior.svg"
            title="Exterior presence"
            copy="Official vehicle photo placeholder."
          />
          <GalleryCard
            image="/gtv/kain-interior.svg"
            title="7-seat interior"
            copy="Official cabin photo placeholder."
          />
        </div>
      </section>

      <section className="gtv-container section-reveal py-12 sm:py-20">
        <div className="mb-8">
          <p className="gtv-kicker">Versions & price</p>
          <h2 className="mt-3 text-4xl font-semibold tracking-tight sm:text-6xl">
            Choose your KAIN.
          </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {versions.map((version) => (
            <article
              key={version.model}
              className={`gtv-card rounded-[2rem] border p-6 ${version.accent}`}
            >
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-zinc-500">
                GTV KAIN
              </p>
              <h3 className="mt-3 text-3xl font-semibold tracking-tight">
                {version.model}
              </h3>
              <p className="mt-2 text-zinc-400">{version.seats}</p>
              <p className="mt-8 text-4xl font-semibold tracking-tight">
                {version.price}
              </p>
              <Link
                href="#test-drive"
                className="gtv-button-secondary mt-8 inline-flex w-full items-center justify-center gap-3"
              >
                Book Test Drive
                <ArrowRight className="size-5" />
              </Link>
            </article>
          ))}
        </div>
        <p className="mt-5 text-sm leading-6 text-zinc-500">
          Final price and availability may vary. Please confirm with GTV sales
          team.
        </p>
      </section>

      <section id="test-drive" className="gtv-container section-reveal py-14 sm:py-24">
        <TestDriveForm />
      </section>

      <footer className="border-t border-white/10 py-8">
        <div className="gtv-container flex flex-col gap-3 text-sm text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
          <p>GTV Motor Cambodia · GTV KAIN landing experience</p>
          <p>Vehicle photos are placeholders until official assets are added.</p>
        </div>
      </footer>

      <Link
        href="#test-drive"
        className="fixed bottom-4 left-4 right-4 z-50 flex min-h-14 items-center justify-center gap-3 rounded-full bg-[#f5f5f2] px-5 text-base font-semibold text-black shadow-[0_18px_54px_rgb(0_0_0_/_0.55)] sm:hidden"
      >
        Book Test Drive
        <ArrowRight className="size-5" />
      </Link>
    </main>
  );
}

function GalleryCard({
  copy,
  image,
  title,
}: {
  copy: string;
  image: string;
  title: string;
}) {
  return (
    <article className="gtv-card overflow-hidden rounded-[2rem]">
      <div className="relative aspect-[4/3]">
        <Image src={image} alt={title} fill className="object-cover" />
      </div>
      <div className="p-5">
        <h3 className="text-2xl font-semibold tracking-tight">{title}</h3>
        <p className="mt-2 text-sm leading-6 text-zinc-400">{copy}</p>
      </div>
    </article>
  );
}
