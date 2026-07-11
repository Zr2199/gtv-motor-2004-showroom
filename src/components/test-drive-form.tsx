"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, CalendarDays, Check, Loader2, UserRound, X } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { useForm } from "react-hook-form";

import type { SiteLanguage } from "@/components/showroom-home";
import {
  defaultSalesAdvisorId,
  formatAdvisorSubmission,
  getSalesAdvisorById,
  salesAdvisors,
  type SalesAdvisor,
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
      summaryTitle: "Sales advisor",
      summaryBody: "Choose who will assist with your showroom visit before the booking is sent.",
      choose: "Choose advisor",
      change: "Change",
      modalTitle: "Choose your sales advisor",
      modalBody: "Select who you would like to contact you about your test drive, or let our showroom team assign the best available advisor.",
      select: "Select advisor",
      selected: "Selected",
      languages: "Languages",
      specialty: "Specialty",
      save: "Save selection",
      confirm: "Confirm & submit",
      cancel: "Not now",
      close: "Close advisor selection",
    },
    submit: "Continue to advisor",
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
      summaryTitle: "បុគ្គលិកលក់",
      summaryBody: "ជ្រើសរើសអ្នកដែលនឹងជួយអ្នកនៅពេលមកបន្ទប់តាំងបង្ហាញ មុនពេលផ្ញើការកក់។",
      choose: "ជ្រើសរើសបុគ្គលិក",
      change: "ប្តូរ",
      modalTitle: "ជ្រើសរើសបុគ្គលិកលក់របស់អ្នក",
      modalBody: "ជ្រើសរើសអ្នកដែលអ្នកចង់ឱ្យទាក់ទងអំពីការបើកសាកល្បង ឬឱ្យក្រុមការងាររៀបចំបុគ្គលិកដែលសមស្របបំផុត។",
      select: "ជ្រើសរើស",
      selected: "បានជ្រើសរើស",
      languages: "ភាសា",
      specialty: "ជំនាញ",
      save: "រក្សាទុកជម្រើស",
      confirm: "បញ្ជាក់ និងផ្ញើ",
      cancel: "មិនទាន់ទេ",
      close: "បិទការជ្រើសរើសបុគ្គលិក",
    },
    submit: "បន្តទៅជ្រើសរើសបុគ្គលិក",
    submitting: "កំពុងផ្ញើសំណើ...",
    consent: "ពេលផ្ញើសំណើ អ្នកយល់ព្រមឱ្យបុគ្គលិកលក់ GTV Motor 2004 ទាក់ទងអំពីសំណើនេះ។",
    fallbackError: "មិនអាចផ្ញើសំណើបានទេ។",
  },
} as const;

type AdvisorModalMode = "choose" | "submit";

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
  const [isAdvisorOpen, setIsAdvisorOpen] = useState(false);
  const [advisorModalMode, setAdvisorModalMode] = useState<AdvisorModalMode>("choose");
  const [pendingValues, setPendingValues] = useState<TestDriveRequestInput | null>(null);
  const [isSending, setIsSending] = useState(false);
  const selectedAdvisor = getSalesAdvisorById(selectedAdvisorId);

  const {
    formState: { errors },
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

  useEffect(() => {
    if (!isAdvisorOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && !isSending) {
        setIsAdvisorOpen(false);
        setPendingValues(null);
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isAdvisorOpen, isSending]);

  function openAdvisorModal(mode: AdvisorModalMode) {
    setAdvisorModalMode(mode);
    setIsAdvisorOpen(true);
  }

  function closeAdvisorModal() {
    if (isSending) {
      return;
    }

    setIsAdvisorOpen(false);
    setPendingValues(null);
  }

  function onValidatedSubmit(values: TestDriveRequestInput) {
    setServerError("");
    setPendingValues(values);
    openAdvisorModal("submit");
  }

  async function submitBooking(values: TestDriveRequestInput) {
    setServerError("");
    setIsSending(true);

    const advisor = getSalesAdvisorById(selectedAdvisorId);
    const payload: TestDriveRequestInput = {
      ...values,
      message: appendAdvisorToMessage(values.message, formatAdvisorSubmission(advisor)),
    };

    try {
      const response = await fetch("/api/test-drive", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as TestDriveApiResponse;

      if (!response.ok || !result.success) {
        setServerError(result.success ? t.fallbackError : result.message);
        setIsAdvisorOpen(false);
        setPendingValues(null);
        return;
      }

      router.push("/success");
    } catch {
      setServerError(t.fallbackError);
      setIsAdvisorOpen(false);
      setPendingValues(null);
    } finally {
      setIsSending(false);
    }
  }

  async function confirmAdvisorSelection() {
    if (advisorModalMode === "choose") {
      setIsAdvisorOpen(false);
      return;
    }

    if (pendingValues) {
      await submitBooking(pendingValues);
    }
  }

  return (
    <>
      <form onSubmit={handleSubmit(onValidatedSubmit)} className="gtv-panel p-5 sm:p-8 lg:p-10">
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
          <div className="flex flex-col gap-4 rounded-[24px] border border-white/12 bg-white/[0.035] p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
            <div className="flex min-w-0 items-center gap-4">
              <AdvisorAvatar advisor={selectedAdvisor} size="summary" />
              <div className="min-w-0">
                <p className="text-sm font-medium text-zinc-400">{t.advisor.summaryTitle}</p>
                <p className="mt-1 truncate text-lg font-semibold text-white">{selectedAdvisor.name}</p>
                <p className="mt-1 line-clamp-2 text-sm leading-5 text-zinc-500">
                  {selectedAdvisor.isFallback ? t.advisor.summaryBody : `${selectedAdvisor.languages} · ${selectedAdvisor.specialty}`}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => openAdvisorModal("choose")}
              className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 border border-white/20 px-5 text-sm font-semibold text-white transition hover:border-white/45 hover:bg-white/[0.07]"
            >
              <UserRound className="size-4" />
              {selectedAdvisor.id === defaultSalesAdvisorId ? t.advisor.choose : t.advisor.change}
            </button>
          </div>
        </section>

        {serverError ? <div className="mt-5 border border-[#c1121f]/30 bg-[#c1121f]/10 px-4 py-3 text-sm text-red-100">{serverError}</div> : null}

        <button type="submit" className="gtv-button-primary mt-7 flex w-full items-center justify-center gap-3" disabled={isSending}>
          {isSending ? <Loader2 className="size-5 animate-spin" /> : <ArrowRight className="size-5" />}
          {isSending ? t.submitting : t.submit}
        </button>
        <p className="mt-4 text-sm leading-6 text-zinc-600">{t.consent}</p>
      </form>

      {isAdvisorOpen ? (
        <div className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-6">
          <button
            type="button"
            aria-label={t.advisor.close}
            onClick={closeAdvisorModal}
            disabled={isSending}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />

          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="advisor-dialog-title"
            className="relative z-10 flex max-h-[90svh] w-full flex-col overflow-hidden rounded-t-[30px] border border-white/12 bg-[#101012] shadow-[0_-24px_90px_rgba(0,0,0,0.75)] sm:max-w-3xl sm:rounded-[30px] sm:shadow-[0_30px_120px_rgba(0,0,0,0.7)]"
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 px-5 py-5 sm:px-7 sm:py-6">
              <div>
                <p className="gtv-kicker">GTV Motor 2004</p>
                <h3 id="advisor-dialog-title" className="mt-2 text-2xl font-semibold text-white sm:text-3xl">
                  {t.advisor.modalTitle}
                </h3>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-zinc-400 sm:text-base sm:leading-7">
                  {t.advisor.modalBody}
                </p>
              </div>
              <button
                type="button"
                onClick={closeAdvisorModal}
                disabled={isSending}
                aria-label={t.advisor.close}
                className="grid size-10 shrink-0 place-items-center rounded-full border border-white/15 text-zinc-300 transition hover:border-white/35 hover:text-white"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="overflow-y-auto px-4 py-4 sm:px-7 sm:py-6">
              <div className="grid gap-3 sm:grid-cols-2">
                {salesAdvisors.map((advisor) => {
                  const isSelected = advisor.id === selectedAdvisorId;

                  return (
                    <button
                      key={advisor.id}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setSelectedAdvisorId(advisor.id)}
                      className={`flex w-full items-center gap-3 rounded-[22px] border p-3 text-left transition duration-200 sm:p-4 ${
                        advisor.isFallback ? "sm:col-span-2" : ""
                      } ${
                        isSelected
                          ? "border-white bg-white text-zinc-950 shadow-[0_16px_50px_rgba(255,255,255,0.12)]"
                          : "border-white/12 bg-white/[0.035] text-white hover:border-white/30 hover:bg-white/[0.065]"
                      }`}
                    >
                      <AdvisorAvatar advisor={advisor} size="option" inverted={isSelected} />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <p className="truncate text-base font-semibold sm:text-lg">{advisor.name}</p>
                            <p className={`mt-1 text-xs sm:text-sm ${isSelected ? "text-zinc-600" : "text-zinc-400"}`}>
                              {advisor.role} · {advisor.availability}
                            </p>
                          </div>
                          <span
                            className={`grid size-7 shrink-0 place-items-center rounded-full border ${
                              isSelected ? "border-zinc-950 bg-zinc-950 text-white" : "border-white/20 text-transparent"
                            }`}
                          >
                            <Check className="size-4" />
                          </span>
                        </div>
                        <p className={`mt-2 text-xs leading-5 sm:text-sm ${isSelected ? "text-zinc-700" : "text-zinc-300"}`}>
                          <span className={isSelected ? "text-zinc-500" : "text-zinc-500"}>{t.advisor.languages}: </span>
                          {advisor.languages}
                        </p>
                        <p className={`line-clamp-2 text-xs leading-5 sm:text-sm ${isSelected ? "text-zinc-700" : "text-zinc-300"}`}>
                          <span className={isSelected ? "text-zinc-500" : "text-zinc-500"}>{t.advisor.specialty}: </span>
                          {advisor.specialty}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid gap-3 border-t border-white/10 bg-black/20 px-5 py-4 sm:grid-cols-[0.45fr_1fr] sm:px-7 sm:py-5">
              <button
                type="button"
                onClick={closeAdvisorModal}
                disabled={isSending}
                className="min-h-12 border border-white/15 px-5 text-sm font-semibold text-zinc-300 transition hover:border-white/35 hover:text-white disabled:opacity-50"
              >
                {t.advisor.cancel}
              </button>
              <button
                type="button"
                onClick={confirmAdvisorSelection}
                disabled={isSending}
                className="gtv-button-primary flex min-h-12 items-center justify-center gap-3 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSending ? <Loader2 className="size-5 animate-spin" /> : <ArrowRight className="size-5" />}
                {isSending
                  ? t.submitting
                  : advisorModalMode === "submit"
                    ? t.advisor.confirm
                    : t.advisor.save}
              </button>
            </div>
          </section>
        </div>
      ) : null}
    </>
  );
}

function AdvisorAvatar({
  advisor,
  inverted = false,
  size,
}: {
  advisor: SalesAdvisor;
  inverted?: boolean;
  size: "summary" | "option";
}) {
  const sizeClass = size === "summary" ? "size-14 rounded-2xl" : "size-14 rounded-2xl sm:size-16";

  return (
    <div
      className={`relative flex shrink-0 items-center justify-center overflow-hidden ${sizeClass} ${
        inverted ? "bg-zinc-950 text-white" : "bg-white/10 text-white"
      }`}
    >
      {advisor.imageSrc ? (
        <Image
          src={advisor.imageSrc}
          alt={advisor.name}
          fill
          sizes={size === "summary" ? "56px" : "64px"}
          className="object-cover"
        />
      ) : (
        <span className="text-sm font-semibold tracking-[0.16em]">{advisor.initials}</span>
      )}
    </div>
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

function Field({ children, error, label }: { children: ReactNode; error?: string; label: string }) {
  return (
    <label className="grid gap-2">
      <span className="text-sm font-medium text-zinc-300">{label}</span>
      {children}
      {error ? <span className="text-sm text-red-200">{error}</span> : null}
    </label>
  );
}
