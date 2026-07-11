"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Check } from "lucide-react";
import { useEffect, useState } from "react";

import type { SiteLanguage } from "@/components/showroom-home";

const copy = {
  en: {
    kicker: "Request received",
    title: "Your test drive request has been received.",
    body: "Thank you. A GTV sales advisor will contact you shortly to confirm your preferred vehicle, visit time, and test drive details.",
    back: "Return to GTV Motor 2004",
  },
  km: {
    kicker: "បានទទួលការកក់",
    title: "ការកក់បើកសាកល្បងរបស់អ្នកត្រូវបានផ្ញើដោយជោគជ័យ។",
    body: "សូមអរគុណ។ បុគ្គលិកលក់ GTV នឹងទាក់ទងអ្នកឆាប់ៗ ដើម្បីបញ្ជាក់រថយន្ត ពេលវេលាមក និងការបើកសាកល្បង។",
    back: "ត្រឡប់ទៅ GTV Motor 2004",
  },
  zh: {
    kicker: "预约已收到",
    title: "您的试驾预约已经提交成功。",
    body: "感谢您的预约。GTV 销售顾问会尽快联系您，确认意向车型、到店时间与试驾安排。",
    back: "返回 GTV Motor 2004",
  },
} as const;

export default function SuccessPage() {
  const [language, setLanguage] = useState<SiteLanguage>("en");
  const t = copy[language];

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

  return (
    <main lang={language === "zh" ? "zh-CN" : language} className="relative flex min-h-[100svh] overflow-hidden bg-[#050505]">
      <Image src="/vehicles/gtv-kain/front.jpg" alt="White GTV KAIN SUV in the showroom" fill priority loading="eager" sizes="100vw" className="scale-[1.02] object-cover object-[58%_center] opacity-70 brightness-90 sm:object-[center_60%]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(0_0_0_/_0.32),rgb(0_0_0_/_0.5)_42%,#050505_95%)] sm:bg-[linear-gradient(90deg,rgb(0_0_0_/_0.78),rgb(0_0_0_/_0.18)_72%)]" />
      <div className="gtv-container relative z-10 flex min-h-[100svh] flex-col py-6 sm:py-8">
        <Link href="/" className="flex items-center gap-3 text-sm font-semibold">
          <span className="grid size-9 place-items-center border border-white/20 bg-black/30">G</span>
          GTV MOTOR 2004
        </Link>
        <div className="mt-auto max-w-2xl pb-[calc(2rem+env(safe-area-inset-bottom))] pt-20 sm:my-auto sm:pb-0 sm:pt-12">
          <div className="flex size-12 items-center justify-center bg-[#f5f5f2] text-[#050505] sm:size-14"><Check className="size-6 sm:size-7" /></div>
          <p className="gtv-kicker mt-7 sm:mt-8">{t.kicker}</p>
          <h1 className="mt-4 text-[clamp(2.75rem,11vw,4.75rem)] font-medium leading-[0.98] tracking-[-0.04em]">{t.title}</h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-zinc-200 sm:mt-6 sm:text-lg sm:leading-8">{t.body}</p>
          <Link href="/" className="gtv-button-primary mt-7 inline-flex w-full items-center justify-center gap-3 sm:mt-8 sm:w-auto">
            <ArrowLeft className="size-5" />
            {t.back}
          </Link>
        </div>
      </div>
    </main>
  );
}
