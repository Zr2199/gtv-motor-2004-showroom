import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Check } from "lucide-react";

export default function SuccessPage() {
  return (
    <main className="relative flex min-h-screen overflow-hidden bg-[#050505]">
      <Image
        src="/vehicles/gtv-kain/front.jpg"
        alt="White GTV KAIN SUV in the showroom"
        fill
        priority
        loading="eager"
        sizes="100vw"
        className="scale-105 object-cover object-[center_62%] opacity-50 brightness-75"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(0_0_0_/_0.48),#050505_82%)]" />
      <div className="gtv-container relative z-10 flex min-h-screen flex-col py-6">
        <Link href="/" className="flex items-center gap-3 text-sm font-semibold">
          <span className="grid size-9 place-items-center border border-white/20 bg-black/30">
            G
          </span>
          GTV MOTOR 2004
        </Link>
        <div className="mt-auto max-w-3xl pb-12 sm:pb-20">
          <div className="flex size-14 items-center justify-center bg-[#f5f5f2] text-[#050505]">
            <Check className="size-7" />
          </div>
          <p className="gtv-kicker mt-8">Request received</p>
          <h1 className="mt-4 text-5xl font-medium leading-[0.95] sm:text-7xl">
            Your test drive request has been received.
          </h1>
          <p lang="km" className="mt-4 text-xl text-zinc-200 sm:text-2xl">
            យើងបានទទួលសំណើកក់បើកសាកល្បងរបស់អ្នកហើយ។
          </p>
          <p className="mt-6 max-w-xl text-lg leading-8 text-zinc-300">
            Thank you. A GTV sales advisor will contact you shortly to confirm
            your preferred vehicle, visit time, and test drive details.
          </p>
          <Link
            href="/"
            className="gtv-button-primary mt-8 inline-flex items-center justify-center gap-3"
          >
            <ArrowLeft className="size-5" />
            Return to GTV Motor 2004
          </Link>
        </div>
      </div>
    </main>
  );
}
