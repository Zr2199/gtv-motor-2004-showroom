import Link from "next/link";
import { ArrowLeft, CheckCircle2 } from "lucide-react";

export default function SuccessPage() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-12">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_12%,rgb(193_18_31_/_0.16),transparent_28rem),linear-gradient(180deg,#050505,#0b0b0d_52%,#050505)]" />
      <div className="gtv-panel relative w-full max-w-2xl rounded-[2rem] p-6 text-center sm:p-10">
        <div className="mx-auto flex size-16 items-center justify-center rounded-3xl bg-[#f5f5f2] text-[#050505] shadow-[0_18px_54px_rgb(245_245_242_/_0.18)]">
          <CheckCircle2 className="size-8" />
        </div>
        <p className="gtv-kicker mt-8">GTV Motor Cambodia</p>
        <h1 className="mt-3 text-4xl font-semibold leading-tight tracking-[-0.045em] sm:text-6xl">
          Test Drive Request Sent
        </h1>
        <p className="mx-auto mt-5 max-w-lg text-base leading-7 text-zinc-400">
          Thank you. The GTV sales team will contact you shortly.
        </p>
        <Link
          href="/"
          className="gtv-button-primary mt-8 inline-flex items-center justify-center gap-3"
        >
          <ArrowLeft className="size-5" />
          Back to GTV KAIN
        </Link>
      </div>
    </main>
  );
}
