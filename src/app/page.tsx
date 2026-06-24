import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import { TestDriveForm } from "@/components/test-drive-form";

const specs = [
  { value: "7", unit: "Seats", detail: "Three-row SUV cabin" },
  { value: "1.6T / 2.0T", unit: "Turbo", detail: "Two powertrain versions" },
  {
    value: "10 Years",
    unit: "200,000 km",
    detail: "Warranty reported publicly",
  },
  { value: "US$34,950", unit: "From", detail: "GTV KAIN 1.6T" },
];

const highlights = [
  {
    title: "Seven seats, one confident silhouette.",
    copy: "A spacious SUV format for daily family movement, weekend trips, and professional travel.",
    image: "/gtv/kain-interior.svg",
  },
  {
    title: "Built for presence on Cambodian roads.",
    copy: "A strong stance, elevated view, and practical road confidence for city and highway driving.",
    image: "/gtv/kain-exterior.svg",
  },
  {
    title: "Long-term ownership support.",
    copy: "Warranty support reported publicly: 10 years / 200,000 km. Final terms to be confirmed with GTV sales team.",
    image: "/gtv/kain-hero.svg",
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
    <main className="min-h-screen overflow-hidden bg-[#050505]">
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
            className="hidden rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-zinc-200 sm:inline-flex"
          >
            Book Test Drive
          </Link>
        </nav>
      </header>

      <section
        id="vehicle"
        className="relative flex min-h-[100svh] items-end overflow-hidden pb-8 pt-20 sm:pb-12"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgb(193_18_31_/_0.18),transparent_30%),linear-gradient(180deg,rgb(5_5_5_/_0.2),#050505_92%)]" />
        <Image
          src="/gtv/kain-hero.svg"
          alt="GTV KAIN SUV official photo placeholder"
          fill
          priority
          className="hero-vehicle object-cover object-center opacity-95"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(0_0_0_/_0.36),rgb(0_0_0_/_0.04)_36%,#050505_92%)]" />
        <div className="gtv-container hero-copy relative z-10">
          <div className="max-w-4xl">
            <p className="gtv-kicker">GTV Motor Cambodia</p>
            <h1 className="gtv-showcase-title mt-4 sm:text-8xl lg:text-[10rem]">
              GTV KAIN
            </h1>
            <p className="mt-5 max-w-2xl text-xl font-semibold text-zinc-100 sm:text-3xl">
              7-Seater SUV for Cambodian Roads
            </p>
            <p className="mt-4 max-w-lg text-base leading-7 text-zinc-300">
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

      <section id="specs" className="gtv-container gtv-section section-reveal">
        <div className="mb-10 max-w-3xl">
          <p className="gtv-kicker">Key specs</p>
          <h2 className="mt-3 text-4xl font-semibold leading-tight tracking-[-0.045em] sm:text-6xl">
            The numbers that matter.
          </h2>
        </div>
        <div className="grid border-y border-white/10 md:grid-cols-4">
          {specs.map((spec) => (
            <article
              key={spec.value}
              className="border-b border-white/10 py-8 md:border-b-0 md:border-r md:px-6 md:last:border-r-0"
            >
              <p className="gtv-spec-number">{spec.value}</p>
              <p className="mt-2 text-lg font-semibold text-zinc-100">
                {spec.unit}
              </p>
              <p className="mt-5 max-w-[14rem] text-sm leading-6 text-zinc-500">
                {spec.detail}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="gtv-container gtv-section section-reveal">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div className="max-w-3xl">
            <p className="gtv-kicker">Design highlights</p>
            <h2 className="mt-3 text-4xl font-semibold leading-tight tracking-[-0.045em] sm:text-6xl">
              Designed around space, stance, and support.
            </h2>
          </div>
          <p className="max-w-2xl text-base leading-7 text-zinc-400 lg:justify-self-end">
            A focused SUV story for customers who want a premium, practical
            three-row vehicle.
          </p>
        </div>
        <div className="mt-10 space-y-5">
          {highlights.map((item, index) => (
            <article
              key={item.title}
              className="gtv-image-frame grid overflow-hidden lg:grid-cols-[1.15fr_0.85fr]"
            >
              <div
                className={`relative min-h-[270px] lg:min-h-[430px] ${
                  index % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <Image
                  src={item.image}
                  alt={`${item.title} official photo placeholder`}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent,rgb(0_0_0_/_0.22))]" />
              </div>
              <div className="flex flex-col justify-end p-6 sm:p-8 lg:p-10">
                <p className="gtv-kicker">0{index + 1}</p>
                <h3 className="mt-5 text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-5xl">
                  {item.title}
                </h3>
                <p className="mt-5 max-w-md text-base leading-7 text-zinc-400">
                  {item.copy}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="gtv-container gtv-section section-reveal">
        <div className="mb-10 grid gap-4 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="gtv-kicker">Gallery</p>
            <h2 className="mt-3 text-4xl font-semibold leading-tight tracking-[-0.045em] sm:text-6xl">
              Exterior. Cabin. Presence.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-zinc-500">
            Placeholder visuals are clearly marked and ready to replace with
            official GTV KAIN photography.
          </p>
        </div>
        <div className="grid gap-4 lg:grid-cols-[1.25fr_0.75fr]">
          <GalleryCard
            image="/gtv/kain-exterior.svg"
            title="Exterior stance"
            copy="Official exterior photo placeholder."
            large
          />
          <div className="grid gap-4">
            <GalleryCard
              image="/gtv/kain-interior.svg"
              title="Seven-seat cabin"
              copy="Official cabin photo placeholder."
            />
            <div className="gtv-panel flex min-h-40 flex-col justify-end rounded-[2rem] p-6">
              <p className="gtv-kicker">Ownership</p>
              <p className="mt-3 text-3xl font-semibold tracking-[-0.045em]">
                10 Years / 200,000 km
              </p>
              <p className="mt-2 text-sm leading-6 text-zinc-500">
                Warranty reported publicly. Confirm final terms with the GTV
                sales team.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="gtv-container gtv-section section-reveal">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div className="lg:sticky lg:top-24">
            <p className="gtv-kicker">Versions & price</p>
            <h2 className="mt-3 text-4xl font-semibold leading-tight tracking-[-0.045em] sm:text-6xl">
              Choose your KAIN.
            </h2>
            <p className="mt-5 max-w-md text-base leading-7 text-zinc-400">
              Two turbo versions. Seven seats. Clear pricing to begin the
              conversation.
            </p>
          </div>
          <div className="space-y-4">
            {versions.map((version) => (
              <article
                key={version.model}
                className={`gtv-card rounded-[2rem] border p-6 sm:p-8 ${version.accent}`}
              >
                <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.24em] text-zinc-500">
                      GTV KAIN
                    </p>
                    <h3 className="mt-3 text-3xl font-semibold tracking-[-0.045em] sm:text-5xl">
                      {version.model}
                    </h3>
                    <p className="mt-2 text-zinc-400">{version.seats}</p>
                  </div>
                  <p className="text-4xl font-semibold tracking-[-0.05em] sm:text-5xl">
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
            <p className="text-sm leading-6 text-zinc-500">
              Final price and availability may vary. Please confirm with GTV
              sales team.
            </p>
          </div>
        </div>
      </section>

      <section id="test-drive" className="gtv-container gtv-section section-reveal">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div className="lg:pt-6">
            <p className="gtv-kicker">Test drive</p>
            <h2 className="mt-3 text-4xl font-semibold leading-tight tracking-[-0.045em] sm:text-6xl">
              Experience GTV KAIN in person.
            </h2>
            <p className="mt-5 max-w-md text-base leading-7 text-zinc-400">
              Submit your preferred time. A GTV sales advisor will contact you
              shortly.
            </p>
          </div>
          <TestDriveForm />
        </div>
      </section>

      <footer className="border-t border-white/10 py-8">
        <div className="gtv-container flex flex-col gap-3 text-sm text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
          <p>GTV Motor Cambodia · GTV KAIN digital showroom</p>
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
  large = false,
  title,
}: {
  copy: string;
  image: string;
  large?: boolean;
  title: string;
}) {
  return (
    <article className="gtv-image-frame overflow-hidden">
      <div
        className={`relative ${
          large ? "aspect-[4/3] lg:min-h-[620px]" : "aspect-[4/3]"
        }`}
      >
        <Image src={image} alt={title} fill className="object-cover" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_50%,rgb(0_0_0_/_0.74))]" />
        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
          <h3 className="text-2xl font-semibold tracking-[-0.035em]">
            {title}
          </h3>
          <p className="mt-2 text-sm leading-6 text-zinc-400">{copy}</p>
        </div>
      </div>
    </article>
  );
}
