"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, CalendarDays, Check, Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";

import type { SiteLanguage } from "@/components/showroom-home";
import {
  defaultSalesAdvisorId,
  formatAdvisorSubmission,
  getSalesAdvisorById,
  salesAdvisors,
} from "@/lib/sales-advisors";
import {
  preferredLanguages,
  preferredModels,
  testDriveRequestSchema,
  type TestDriveRequestInput,
} from "@/lib/validations/test-drive";
import type { PreferredModel, TestDriveApiResponse } from "@/types";

const timeOptions = ["09:00", "10:00", "11:00", "14:00", "15:00", "16:00", "17:00", "18:00"];

const formCopy = {
  en: {
    kicker: "Showroom appointment",
    title: "Book your GTV test drive",
    body: "Choose your vehicle and preferred visit time. Our sales advisor will contact you to confirm availability.",
    fields: {
      fullName: "Full name",
      phoneNumber: "Phone number",
      telegramUsername: "Telegram username (optional)",
      preferredModel: "Vehicle",
      preferredDate: "Preferred date",
      preferredTime: "Preferred time",
      preferredLanguage: "Contact language",
      message: "Message (optional)",
    },
    placeholders: { name: "Your name", message: "Questions, preferred option, or appointment note" },
    advisor: {
      title: "Choose your sales advisor",
      body: "Select a preferred advisor for your showroom visit, or let our team assign the best available consultant.",
      select: "Select advisor",
      selected: "Selected",
      languages: "Languages",
      specialty: "Specialty",
    },
    submit: "Submit request",
    submitting: "Submitting request...",
    consent: "By submitting, you agree that a GTV Motor 2004 sales advisor may contact you about your request.",
    fallbackError: "Unable to submit your request.",
  },
  km: {
    kicker: "ការណាត់ជួបនៅបន្ទប់តាំងបង្ហាញ",
    title: "កក់ការបើកសាកល្បងរថយន្ត GTV",
    body: "ជ្រើសរើសរថយន្ត និងពេលវេលាដែលអ្នកចង់មក។ បុគ្គលិកលក់នឹងទាក់ទងដើម្បីបញ្ជាក់ការណាត់ជួប។",
    fields: {
      fullName: "ឈ្មោះពេញ",
      phoneNumber: "លេខទូរស័ព្ទ",
      telegramUsername: "ឈ្មោះ Telegram (មិនបង្ខំ)",
      preferredModel: "រថយន្តដែលចាប់អារម្មណ៍",
      preferredDate: "កាលបរិច្ឆេទដែលចង់បាន",
      preferredTime: "ម៉ោងដែលចង់បាន",
      preferredLanguage: "ភាសាសម្រាប់ទំនាក់ទំនង",
      message: "សារបន្ថែម (មិនបង្ខំ)",
    },
    placeholders: { name: "ឈ្មោះរបស់អ្នក", message: "សំណួរ ជម្រើសដែលចង់បាន ឬកំណត់ចំណាំ" },
    advisor: {
      title: "ជ្រើសរើសបុគ្គលិកលក់",
      body: "ជ្រើសរើសបុគ្គលិកលក់ដែលអ្នកចង់ជួប ឬឱ្យក្រុមការងាររៀបចំអ្នកប្រឹក្សាដែលសមស្របបំផុត។",
      select: "ជ្រើសរើស",
      selected: "បានជ្រើសរើស",
      languages: "ភាសា",
      specialty: "ជំនាញ",
    },
    submit: "ផ្ញើសំណើ",
    submitting: "កំពុងផ្ញើសំណើ...",
    consent: "ពេលផ្ញើសំណើ អ្នកយល់ព្រមឱ្យបុគ្គលិកលក់ GTV Motor 2004 ទាក់ទងអំពីសំណើនេះ។",
    fallbackError: "មិនអាចផ្ញើសំណើបានទេ។",
  },
} as const;

export function TestDriveForm({
  language,
  preferredModel,
}: {
  language: SiteLanguage;
  preferredModel: PreferredModel;
}) {
  const router = useRouter();
  const t = formCopy[language === "km" ? "km" : "en"];
  const [serverError, setServerError] = useState("");
  const [selectedAdvisorId, setSelectedAdvisorId] = useState(defaultSalesAdvisorId);
  const {
    formState: { errors, isSubmitting },
    handleSubmit,
    register,
    setValue,
  } = useForm<TestDriveRequestInput>({
    resolver: zodResolver(testDriveRequestSchema),
    defaultValues: {
      preferredModel: "GTV JETTA VS",
      preferredLanguage: "English",
      preferredTime: "10:00",
    },
  });

  useEffect(() => {
    setValue("preferredLanguage", language === "km" ? "Khmer" : "English");
  }, [language, setValue]);

  useEffect(() => {
    setValue("preferredModel", preferredModel);
  }, [preferredModel, setValue]);

  async function onSubmit(values: TestDriveRequestInput) {
    setServerError("");
    const selectedAdvisor = getSalesAdvisorById(selectedAdvisorId);
    const payload: TestDriveRequestInput = {
      ...values,
      message: appendAdvisorToMessage(values.message, formatAdvisorSubmission(selectedAdvisor)),
    };

    const response = await fetch("/api/test-drive", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const result = (await response.json()) as TestDriveApiResponse;

    if (!response.ok || !result.success) {
      setServerError(result.success ? t.fallbackError : result.message);
      return;
    }

    router.push("/success");
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="gtv-panel p-5 sm:p-8 lg:p-10">
      <div className="mb-8 flex items-start gap-4 border-b border-white/12 pb-8">
        <div className="flex size-11 shrink-0 items-center justify-center bg-[#f5f5f2] text-[#050505]">
          <CalendarDays className="size-5" />
        </div>
        <div>
          <p className="gtv-kicker">{t.kicker}</p>
          <h2 className="mt-2 text-3xl font-medium leading-tight sm:text-4xl">{t.title}</h2>
          <p className="mt-3 max-w-2xl text-base leading-7 text-zinc-400">{t.body}</p>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label={t.fields.fullName} error={errors.fullName?.message}>
          <input {...register("fullName")} className="gtv-input w-full" placeholder={t.placeholders.name} />
        </Field>
        <Field label={t.fields.phoneNumber} error={errors.phoneNumber?.message}>
          <input {...register("phoneNumber")} className="gtv-input w-full" inputMode="tel" placeholder="+855 ..." />
        </Field>
        <Field label={t.fields.telegramUsername} error={errors.telegramUsername?.message}>
          <input {...register("telegramUsername")} className="gtv-input w-full" placeholder="@username" />
        </Field>
        <Field label={t.fields.preferredModel} error={errors.preferredModel?.message}>
          <select {...register("preferredModel")} className="gtv-input w-full">
            {preferredModels.map((model) => <option key={model} value={model}>{model}</option>)}
          </select>
        </Field>
        <Field label={t.fields.preferredDate} error={errors.preferredDate?.message}>
          <input {...register("preferredDate")} className="gtv-input w-full" type="date" />
        </Field>
        <Field label={t.fields.preferredTime} error={errors.preferredTime?.message}>
          <select {...register("preferredTime")} className="gtv-input w-full" defaultValue="10:00">
            {timeOptions.map((time) => <option key={time} value={time}>{time}</option>)}
          </select>
        </Field>
        <Field label={t.fields.preferredLanguage} error={errors.preferredLanguage?.message}>
          <select
            {...register("preferredLanguage")}
            className="gtv-input w-full"
            defaultValue={language === "km" ? "Khmer" : "English"}
          >
            {preferredLanguages.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </Field>
        <div className="sm:col-span-2">
          <Field label={t.fields.message} error={errors.message?.message}>
            <textarea {...register("message")} className="gtv-textarea w-full" placeholder={t.placeholders.message} />
          </Field>
        </div>
      </div>

      <section className="mt-7 border-t border-white/12 pt-7">
        <div className="mb-4">
          <h3 className="text-xl font-medium text-zinc-50">{t.advisor.title}</h3>
          <p className="mt-2 max-w-2xl text-base leading-7 text-zinc-400">{t.advisor.body}</p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {salesAdvisors.map((advisor) => {
            const isSelected = advisor.id === selectedAdvisorId;

            return (
              <button
                key={advisor.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedAdvisorId(advisor.id)}
                className={`group flex min-h-[164px] w-full gap-4 rounded-[28px] border p-4 text-left transition duration-300 ${
                  isSelected
                    ? "border-white bg-white text-zinc-950 shadow-[0_22px_70px_rgba(255,255,255,0.14)]"
                    : "border-white/12 bg-white/[0.04] text-zinc-100 hover:border-white/35 hover:bg-white/[0.08]"
                }`}
              >
                <div
                  className={`relative flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl ${
                    isSelected ? "bg-zinc-950 text-white" : "bg-white/10 text-white"
                  }`}
                >
                  {advisor.imageSrc ? (
                    <Image
                      src={advisor.imageSrc}
                      alt={advisor.name}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  ) : (
                    <span className="text-lg font-semibold tracking-[0.18em]">{advisor.initials}</span>
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-lg font-semibold leading-tight">{advisor.name}</p>
                      <p className={`mt-1 text-sm ${isSelected ? "text-zinc-600" : "text-zinc-400"}`}>
                        {advisor.role} · {advisor.availability}
                      </p>
                    </div>
                    <span
                      className={`flex size-8 shrink-0 items-center justify-center rounded-full border ${
                        isSelected ? "border-zinc-950 bg-zinc-950 text-white" : "border-white/20 text-white/70"
                      }`}
                    >
                      {isSelected ? <Check className="size-4" /> : null}
                    </span>
                  </div>

                  <div className={`mt-4 space-y-2 text-sm leading-5 ${isSelected ? "text-zinc-700" : "text-zinc-300"}`}>
                    <p>
                      <span className={isSelected ? "text-zinc-500" : "text-zinc-500"}>{t.advisor.languages}: </span>
                      {advisor.languages}
                    </p>
                    <p>
                      <span className={isSelected ? "text-zinc-500" : "text-zinc-500"}>{t.advisor.specialty}: </span>
                      {advisor.specialty}
                    </p>
                  </div>

                  <span
                    className={`mt-4 inline-flex rounded-full px-3 py-1 text-sm font-medium ${
                      isSelected ? "bg-zinc-950 text-white" : "bg-white/10 text-zinc-200"
                    }`}
                  >
                    {isSelected ? t.advisor.selected : t.advisor.select}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {serverError ? <div className="mt-5 border border-[#c1121f]/30 bg-[#c1121f]/10 px-4 py-3 text-sm text-red-100">{serverError}</div> : null}

      <button type="submit" className="gtv-button-primary mt-7 flex w-full items-center justify-center gap-3" disabled={isSubmitting}>
        {isSubmitting ? <Loader2 className="size-5 animate-spin" /> : <ArrowRight className="size-5" />}
        {isSubmitting ? t.submitting : t.submit}
      </button>
      <p className="mt-4 text-sm leading-6 text-zinc-600">{t.consent}</p>
    </form>
  );
}

function appendAdvisorToMessage(message: string | undefined, advisorNote: string) {
  const cleanMessage = message?.trim() ?? "";
  if (!cleanMessage) {
    return advisorNote;
  }

  const separator = "\n\n";
  const maxLength = 500;
  const availableLength = maxLength - advisorNote.length - separator.length;
  const trimmedMessage = availableLength > 0 ? cleanMessage.slice(0, availableLength).trim() : "";

  return [trimmedMessage, advisorNote].filter(Boolean).join(separator);
}

function Field({ children, error, label }: { children: React.ReactNode; error?: string; label: string }) {
  return (
    <label className="grid gap-2">
      <span className="text-sm font-medium text-zinc-300">{label}</span>
      {children}
      {error ? <span className="text-sm text-red-200">{error}</span> : null}
    </label>
  );
}
