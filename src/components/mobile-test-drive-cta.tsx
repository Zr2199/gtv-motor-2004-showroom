"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

export function MobileTestDriveCta({ label }: { label: string }) {
  const [heroIsVisible, setHeroIsVisible] = useState(true);
  const [formIsVisible, setFormIsVisible] = useState(false);

  useEffect(() => {
    const hero = document.querySelector("#home");
    const form = document.querySelector("#test-drive");

    if (!hero || !form || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.target.id === "home") {
            setHeroIsVisible(entry.isIntersecting);
          }

          if (entry.target.id === "test-drive") {
            setFormIsVisible(entry.isIntersecting);
          }
        });
      },
      { threshold: 0.08 }
    );

    observer.observe(hero);
    observer.observe(form);
    return () => observer.disconnect();
  }, []);

  const shouldHide = heroIsVisible || formIsVisible;

  return (
    <Link
      href="#test-drive"
      className={cn(
        "fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] left-4 right-4 z-50 flex min-h-14 items-center justify-center gap-3 border border-black/10 bg-[#f5f5f2] px-5 text-base font-semibold text-black shadow-[0_14px_44px_rgb(0_0_0_/_0.5)] transition duration-300 sm:hidden",
        shouldHide
          ? "pointer-events-none translate-y-24 opacity-0"
          : "translate-y-0 opacity-100"
      )}
    >
      {label}
      <ArrowRight className="size-5" />
    </Link>
  );
}
