import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Check } from "lucide-react";

export default function SuccessPage() {
  return (
    <main className="relative flex min-h-screen overflow-hidden bg-[#050505]">
      <Image
        src="/gtv/kain-hero.svg"
        alt="GTV KAIN official photography placeholder"
        fill
        priority
        loading="eager"
        className="scale-110 object-cover object-center opacity-55"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(0_0_0_/_0.48),#050505_82%)]" />
      <div className="gtv-container relative z-10 flex min-h-screen flex-col py-6">
        <Link href="/" className="flex items-center gap-3 text-sm font-semibold tracking-[0.18em]">
          <span className="grid size-9 place-items-center border border-white/20 bg-black/30">
            G
          </span>
          GTV MOTOR
        </Link>
        <div className="mt-auto max-w-3xl pb-12 sm:pb-20">
          <div className="flex size-14 items-center justify-center bg-[#f5f5f2] text-[#050505]">
            <Check className="size-7" />
          </div>
          <p className="gtv-kicker mt-8">Request received</p>
          <h1 className="mt-4 text-5xl font-medium leading-[0.95] tracking-[-0.055em] sm:text-7xl">
            Your GTV KAIN test drive is one step closer.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-zinc-300">
            Thank you. A GTV sales advisor will contact you shortly to confirm
            the details.
          </p>
          <Link
            href="/"
            className="gtv-button-primary mt-8 inline-flex items-center justify-center gap-3"
          >
            <ArrowLeft className="size-5" />
            Return to GTV KAIN
          </Link>
        </div>
      </div>
    </main>
  );
}
