"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, CalendarDays, Check, Loader2, UsersRound, X } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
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
    placeholders: {
      name: "Your name",
      message: "Questions, preferred option, or appointment note",
    },
    advisor: {
      summaryTitle: "Your showroom advisor",
      summaryBody: "Choose the person who will guide your vehicle viewing and test drive.",
      choose: "Meet the team",
      change: "Change advisor",
      modalKicker: "Personal showroom experience",
      modalTitle: "Choose who will welcome you",
      modalBody:
        "Select the advisor you would like to guide your showroom visit. Photos and details are kept separate for a clearer, more premium experience.",
      railTitle: "Our sales team",
      railHint: "Swipe to explore",
      selected: "Selected",
      languages: "Languages",
      specialty: "Specialty",
      availability: "Availability",
      save: "Save advisor",
      confirm: "Confirm advisor & submit",
      cancel: "Not now",
      close: "Close advisor selection",
      teamOption: "Let our showroom team assign the best available advisor.",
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
    placeholders: {
      name: "ឈ្មោះរបស់អ្នក",
      message: "សំណួរ ជម្រើសដែលចង់បាន ឬកំណត់ចំណាំ",
    },
    advisor: {
      summaryTitle: "បុគ្គលិកណែនាំរបស់អ្នក",
      summaryBody: "ជ្រើសរើសអ្នកដែលនឹងជួយណែនាំការមើលរថយន្ត និងការបើកសាកល្បង។",
      choose: "ស្គាល់ក្រុមការងារ",
      change: "ប្តូរបុគ្គលិក",
      modalKicker: "បទពិសោធន៍ផ្ទាល់ខ្លួននៅបន្ទប់តាំងបង្ហាញ",
      modalTitle: "ជ្រើសរើសអ្នកដែលនឹងទទួលស្វាគមន៍អ្នក",
      modalBody: "ជ្រើសរើសបុគ្គលិកដែលអ្នកចង់ឱ្យណែនាំពេលមកបន្ទប់តាំងបង្ហាញ។ រូបភាព និងព័ត៌មានត្រូវបានបំបែកឱ្យច្បាស់។",
      railTitle: "ក្រុមបុគ្គលិកលក់របស់យើង",
      railHint: "អូសដើម្បីមើល",
      selected: "បានជ្រើសរើស",
      languages: "ភាសា",
      specialty: "ជំនាញ",
      availability: "ស្ថានភាព",
      save: "រក្សាទុកបុគ្គលិក",
      confirm: "បញ្ជាក់បុគ្គលិក និងផ្ញើ",
      cancel: "មិនទាន់ទេ",
      close: "បិទការជ្រើសរើសបុគ្គលិក",
      teamOption: "ឱ្យក្រុមបន្ទប់តាំងបង្ហាញរៀបចំបុគ្គលិកដែលសមស្របបំផុត។",
    },
    submit: "បន្តទៅជ្រើសរើសបុគ្គលិក",
    submitting: "កំពុងផ្ញើសំណើ...",
    consent: "ពេលផ្ញើសំណើ អ្នកយល់ព្រមឱ្យបុគ្គលិកលក់ GTV Motor 2004 ទាក់ទងអំពីសំណើនេះ។",
    fallbackError: "មិនអាចផ្ញើសំណើបានទេ។",
  },
  zh: {
    kicker: "展厅预约",
    title: "预约 GTV 试驾",
    body: "选择您感兴趣的车型和到店时间，我们的销售顾问会与您联系并确认预约。",
    fields: {
      fullName: "姓名",
      phoneNumber: "电话号码",
      telegramUsername: "Telegram 用户名（选填）",
      preferredModel: "意向车型",
      preferredDate: "到店日期",
      preferredTime: "到店时间",
      preferredLanguage: "联系语言",
      message: "备注（选填）",
    },
    placeholders: {
      name: "请输入您的姓名",
      message: "可填写车型版本、颜色偏好或其他预约需求",
    },
    advisor: {
      summaryTitle: "您的展厅销售顾问",
      summaryBody: "选择一位顾问，为您介绍车辆并陪同完成试驾。",
      choose: "查看销售团队",
      change: "更换顾问",
      modalKicker: "专属展厅接待",
      modalTitle: "选择接待您的销售顾问",
      modalBody: "选择您希望联系和接待您的销售顾问。人物照片与信息分开展示，查看更清晰。",
      railTitle: "销售团队",
      railHint: "左右滑动查看更多",
      selected: "已选择",
      languages: "语言",
      specialty: "擅长",
      availability: "状态",
      save: "保存选择",
      confirm: "确认顾问并提交",
      cancel: "暂不选择",
      close: "关闭销售顾问选择",
      teamOption: "由展厅团队为您安排当前最合适的销售顾问。",
    },
    submit: "继续选择销售顾问",
    submitting: "正在提交预约...",
    consent: "提交即表示您同意 GTV Motor 2004 销售顾问就本次预约与您联系。",
    fallbackError: "预约提交失败，请稍后再试。",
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
  const t = formCopy[language];
  const [serverError, setServerError] = useState("");
  const [selectedAdvisorId, setSelectedAdvisorId] = useState(defaultSalesAdvisorId);
  const [draftAdvisorId, setDraftAdvisorId] = useState(defaultSalesAdvisorId);
  const [isAdvisorOpen, setIsAdvisorOpen] = useState(false);
  const [advisorModalMode, setAdvisorModalMode] = useState<AdvisorModalMode>("choose");
  const [pendingValues, setPendingValues] = useState<TestDriveRequestInput | null>(null);
  const [isSending, setIsSending] = useState(false);
  const modalRef = useRef<HTMLElement>(null);
  const modalCloseButtonRef = useRef<HTMLButtonElement>(null);

  const selectedAdvisor = getSalesAdvisorById(selectedAdvisorId);
  const draftAdvisor = getSalesAdvisorById(draftAdvisorId);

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
    setValue("preferredLanguage", language === "km" ? "Khmer" : language === "zh" ? "Chinese" : "English");
  }, [language, setValue]);

  useEffect(() => {
    setValue("preferredModel", preferredModel);
  }, [preferredModel, setValue]);

  useEffect(() => {
    if (!isAdvisorOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    modalCloseButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && !isSending) {
        setDraftAdvisorId(selectedAdvisorId);
        setIsAdvisorOpen(false);
        setPendingValues(null);
      }
      if (event.key === "Tab") {
        const focusable = Array.from(
          modalRef.current?.querySelectorAll<HTMLElement>("button:not([disabled])") ?? [],
        );
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (!first || !last) return;
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isAdvisorOpen, isSending, selectedAdvisorId]);

  function openAdvisorModal(mode: AdvisorModalMode) {
    setDraftAdvisorId(selectedAdvisorId);
    setAdvisorModalMode(mode);
    setIsAdvisorOpen(true);
  }

  function closeAdvisorModal() {
    if (isSending) return;
    setDraftAdvisorId(selectedAdvisorId);
    setIsAdvisorOpen(false);
    setPendingValues(null);
  }

  function onValidatedSubmit(values: TestDriveRequestInput) {
    setServerError("");
    setPendingValues(values);
    openAdvisorModal("submit");
  }

  async function submitBooking(values: TestDriveRequestInput, advisorId: string) {
    setServerError("");
    setIsSending(true);

    const advisor = getSalesAdvisorById(advisorId);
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
    setSelectedAdvisorId(draftAdvisorId);

    if (advisorModalMode === "choose") {
      setIsAdvisorOpen(false);
      return;
    }

    if (pendingValues) {
      await submitBooking(pendingValues, draftAdvisorId);
    }
  }

  return (
    <>
      <form onSubmit={handleSubmit(onValidatedSubmit)} noValidate aria-busy={isSending} className="gtv-panel p-5 sm:p-8 lg:p-10">
        <div className="mb-7 flex items-start gap-4 border-b border-white/12 pb-7 sm:mb-8 sm:pb-8">
          <div className="flex size-11 shrink-0 items-center justify-center bg-[#f5f5f2] text-[#050505]">
            <CalendarDays className="size-5" />
          </div>
          <div>
            <p className="gtv-kicker">{t.kicker}</p>
            <h2 className="mt-2 text-3xl font-medium leading-tight sm:text-4xl">{t.title}</h2>
            <p className="mt-3 max-w-2xl text-base leading-7 text-zinc-400">{t.body}</p>
          </div>
        </div>

        <div className="grid min-w-0 gap-x-5 gap-y-5 sm:grid-cols-2 sm:gap-y-6">
          <Field label={t.fields.fullName} error={errors.fullName?.message}>
            <input {...register("fullName")} aria-invalid={Boolean(errors.fullName)} autoComplete="name" className="gtv-input w-full" placeholder={t.placeholders.name} />
          </Field>
          <Field label={t.fields.phoneNumber} error={errors.phoneNumber?.message}>
            <input {...register("phoneNumber")} aria-invalid={Boolean(errors.phoneNumber)} autoComplete="tel" className="gtv-input w-full" inputMode="tel" placeholder="+855 ..." />
          </Field>
          <Field label={t.fields.telegramUsername} error={errors.telegramUsername?.message}>
            <input {...register("telegramUsername")} aria-invalid={Boolean(errors.telegramUsername)} autoComplete="off" className="gtv-input w-full" placeholder="@username" />
          </Field>
          <Field label={t.fields.preferredModel} error={errors.preferredModel?.message}>
            <select {...register("preferredModel")} aria-invalid={Boolean(errors.preferredModel)} className="gtv-input w-full">
              {preferredModels.map((model) => <option key={model} value={model}>{localizeModel(model, language)}</option>)}
            </select>
          </Field>
          <Field label={t.fields.preferredDate} error={errors.preferredDate?.message}>
            <input {...register("preferredDate")} aria-invalid={Boolean(errors.preferredDate)} className="gtv-input w-full [color-scheme:dark]" type="date" />
          </Field>
          <Field label={t.fields.preferredTime} error={errors.preferredTime?.message}>
            <select {...register("preferredTime")} aria-invalid={Boolean(errors.preferredTime)} className="gtv-input w-full" defaultValue="10:00">
              {timeOptions.map((time) => <option key={time} value={time}>{time}</option>)}
            </select>
          </Field>
          <Field label={t.fields.preferredLanguage} error={errors.preferredLanguage?.message}>
            <select
              {...register("preferredLanguage")}
              aria-invalid={Boolean(errors.preferredLanguage)}
              className="gtv-input w-full"
              defaultValue={language === "km" ? "Khmer" : language === "zh" ? "Chinese" : "English"}
            >
              {preferredLanguages.map((item) => <option key={item} value={item}>{localizePreferredLanguage(item, language)}</option>)}
            </select>
          </Field>
          <div className="min-w-0 sm:col-span-2">
            <Field label={t.fields.message} error={errors.message?.message}>
              <textarea {...register("message")} aria-invalid={Boolean(errors.message)} className="gtv-textarea w-full" placeholder={t.placeholders.message} />
            </Field>
          </div>
        </div>

        <section className="mt-7 border-t border-white/12 pt-7">
          <div className="relative overflow-hidden rounded-[28px] border border-white/12 bg-[linear-gradient(135deg,rgba(255,255,255,0.07),rgba(255,255,255,0.025))] p-4 sm:p-5">
            <div className="pointer-events-none absolute -right-10 -top-14 size-44 rounded-full bg-[#d6b77c]/10 blur-3xl" />
            <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex min-w-0 items-center gap-4">
                {selectedAdvisor.isFallback ? <AdvisorGroupCollage compact /> : <AdvisorAvatar advisor={selectedAdvisor} size="summary" />}
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#d6b77c]">{t.advisor.summaryTitle}</p>
                  <p className="mt-2 truncate text-xl font-semibold text-white">{localizeAdvisor(selectedAdvisor, language).name}</p>
                  <p className="mt-1 line-clamp-2 max-w-xl text-sm leading-6 text-zinc-400">
                    {selectedAdvisor.isFallback ? t.advisor.summaryBody : `${localizeAdvisor(selectedAdvisor, language).languages} · ${localizeAdvisor(selectedAdvisor, language).specialty}`}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => openAdvisorModal("choose")}
                className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 border border-white/20 bg-black/20 px-5 text-sm font-semibold text-white transition hover:border-white/45 hover:bg-white/[0.08]"
              >
                <UsersRound className="size-4" />
                {selectedAdvisor.id === defaultSalesAdvisorId ? t.advisor.choose : t.advisor.change}
              </button>
            </div>
          </div>
        </section>

        {serverError ? (
          <div role="alert" aria-live="polite" className="mt-5 border border-[#c1121f]/35 bg-[#c1121f]/10 px-4 py-3 text-sm leading-6 text-red-100">
            {serverError}
          </div>
        ) : null}

        <button type="submit" className="gtv-button-primary mt-7 flex w-full items-center justify-center gap-3 disabled:cursor-not-allowed disabled:opacity-60" disabled={isSending}>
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
            className="advisor-backdrop absolute inset-0 bg-black/82 backdrop-blur-sm"
          />

          <section
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="advisor-dialog-title"
            aria-describedby="advisor-dialog-description"
            className="advisor-dialog relative z-10 flex max-h-[min(94svh,58rem)] w-full flex-col overflow-hidden rounded-t-[28px] border border-white/12 bg-[#0d0d0f] shadow-[0_-24px_90px_rgba(0,0,0,0.7)] sm:max-w-6xl sm:rounded-[28px] sm:shadow-[0_30px_120px_rgba(0,0,0,0.68)]"
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 px-5 py-5 sm:px-8 sm:py-7">
              <div>
                <p className="gtv-kicker">{t.advisor.modalKicker}</p>
                <h3 id="advisor-dialog-title" className="mt-2 text-3xl font-semibold leading-tight text-white sm:text-4xl">
                  {t.advisor.modalTitle}
                </h3>
                <p id="advisor-dialog-description" className="mt-3 max-w-3xl text-sm leading-6 text-zinc-400 sm:text-base sm:leading-7">
                  {t.advisor.modalBody}
                </p>
              </div>
              <button
                type="button"
                ref={modalCloseButtonRef}
                onClick={closeAdvisorModal}
                disabled={isSending}
                aria-label={t.advisor.close}
                className="grid size-10 shrink-0 place-items-center rounded-full border border-white/15 text-zinc-300 transition hover:border-white/35 hover:text-white"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="overscroll-contain overflow-y-auto px-4 py-5 sm:px-8 sm:py-7">
              <div className="mb-4 flex items-center justify-between gap-4">
                <p className="text-sm font-semibold text-white">{t.advisor.railTitle}</p>
                <p className="text-xs uppercase tracking-[0.18em] text-zinc-500 sm:hidden">{t.advisor.railHint}</p>
              </div>

              <div className="scrollbar-none -mx-4 snap-x snap-mandatory scroll-px-4 overflow-x-auto overscroll-x-contain px-4 pb-4 sm:mx-0 sm:overflow-visible sm:px-0" role="radiogroup">
                <div className="flex min-w-max gap-3 sm:grid sm:min-w-0 sm:grid-cols-5 sm:gap-4">
                  {salesAdvisors.map((advisor) => {
                    const isSelected = advisor.id === draftAdvisorId;

                    return (
                      <button
                        key={advisor.id}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => setDraftAdvisorId(advisor.id)}
                        className={`group w-[72vw] max-w-[260px] shrink-0 snap-start overflow-hidden rounded-[24px] border bg-[#141416] text-left transition duration-200 sm:w-auto sm:max-w-none ${
                          isSelected
                            ? "border-white shadow-[0_24px_70px_rgba(255,255,255,0.13)] sm:-translate-y-1"
                            : "border-white/12 hover:border-white/35"
                        }`}
                      >
                        <div className="relative aspect-[4/5] overflow-hidden bg-zinc-900">
                          {advisor.isFallback ? (
                            <AdvisorGroupCollage />
                          ) : (
                            <Image
                              src={advisor.imageSrc ?? ""}
                              alt={advisor.name}
                              fill
                              sizes="(max-width: 639px) 72vw, 190px"
                              className="object-cover object-top transition duration-500 group-hover:scale-[1.02]"
                            />
                          )}

                          <span
                            className={`absolute right-3 top-3 grid size-8 place-items-center rounded-full border backdrop-blur-md ${
                              isSelected
                                ? "border-white bg-white text-black"
                                : "border-white/25 bg-black/30 text-transparent"
                            }`}
                          >
                            <Check className="size-4" />
                          </span>
                        </div>

                        <div className="min-h-[184px] border-t border-white/10 bg-[#141416] p-4">
                          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-[#d6b77c]">
                            {localizeAdvisor(advisor, language).role}
                          </p>
                          <p className="mt-2 text-xl font-semibold leading-tight text-white">
                            {localizeAdvisor(advisor, language).name}
                          </p>
                          <p className="mt-3 text-sm leading-6 text-zinc-400">
                            {advisor.isFallback ? t.advisor.teamOption : localizeAdvisor(advisor, language).specialty}
                          </p>
                          <div className="mt-4 flex flex-wrap gap-2">
                            <span className="rounded-full border border-white/10 px-2.5 py-1 text-[0.7rem] text-zinc-300">
                              {localizeAdvisor(advisor, language).languages}
                            </span>
                            <span className="rounded-full border border-white/10 px-2.5 py-1 text-[0.7rem] text-zinc-300">
                              {localizeAdvisor(advisor, language).availability}
                            </span>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-3 rounded-[28px] border border-white/12 bg-white/[0.04] p-4 sm:p-5">
                <div className="flex items-center gap-4">
                  {draftAdvisor.isFallback ? <AdvisorGroupCollage compact /> : <AdvisorAvatar advisor={draftAdvisor} size="detail" />}
                  <div className="min-w-0">
                    <p className="truncate text-xl font-semibold text-white sm:text-2xl">{localizeAdvisor(draftAdvisor, language).name}</p>
                    <p className="mt-1 text-sm text-zinc-400">{localizeAdvisor(draftAdvisor, language).role} · {localizeAdvisor(draftAdvisor, language).availability}</p>
                    <p className="mt-3 text-sm leading-6 text-zinc-400">
                      <span className="text-zinc-500">{t.advisor.specialty}: </span>
                      {draftAdvisor.isFallback ? t.advisor.teamOption : localizeAdvisor(draftAdvisor, language).specialty}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid shrink-0 gap-3 border-t border-white/10 bg-[#09090a] px-5 py-4 pb-[calc(1rem+env(safe-area-inset-bottom))] sm:grid-cols-[0.4fr_1fr] sm:px-8 sm:py-5">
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
                {isSending ? t.submitting : advisorModalMode === "submit" ? t.advisor.confirm : t.advisor.save}
              </button>
            </div>
          </section>
        </div>
      ) : null}
    </>
  );
}

function AdvisorAvatar({ advisor, size }: { advisor: SalesAdvisor; size: "summary" | "detail" }) {
  const sizeClass = size === "summary" ? "size-[72px] rounded-[22px]" : "size-[76px] rounded-[24px] sm:size-[88px]";

  return (
    <div className={`relative flex shrink-0 items-center justify-center overflow-hidden bg-white/10 text-white ${sizeClass}`}>
      {advisor.imageSrc ? (
        <Image
          src={advisor.imageSrc}
          alt={advisor.name}
          fill
          sizes={size === "summary" ? "72px" : "88px"}
          className="object-cover object-top"
        />
      ) : (
        <span className="text-sm font-semibold tracking-[0.16em]">{advisor.initials}</span>
      )}
    </div>
  );
}

function AdvisorGroupCollage({ compact = false }: { compact?: boolean }) {
  const advisorsWithImages = salesAdvisors.filter((advisor) => advisor.imageSrc).slice(0, 4);

  return (
    <div
      className={
        compact
          ? "relative grid size-[72px] shrink-0 grid-cols-2 grid-rows-2 overflow-hidden rounded-[22px] border border-white/12 bg-white/10"
          : "absolute inset-0 grid grid-cols-2 grid-rows-2 bg-zinc-900"
      }
    >
      {advisorsWithImages.map((advisor) => (
        <div key={advisor.id} className="relative overflow-hidden">
          <Image
            src={advisor.imageSrc ?? ""}
            alt={advisor.name}
            fill
            sizes={compact ? "36px" : "(max-width: 639px) 36vw, 95px"}
            className="object-cover object-top"
          />
        </div>
      ))}
    </div>
  );
}

function appendAdvisorToMessage(message: string | undefined, advisorNote: string) {
  const cleanMessage = message?.trim() ?? "";
  if (!cleanMessage) return advisorNote;

  const separator = "\n\n";
  const maxLength = 500;
  const availableLength = maxLength - advisorNote.length - separator.length;
  const trimmedMessage = availableLength > 0 ? cleanMessage.slice(0, availableLength).trim() : "";

  return [trimmedMessage, advisorNote].filter(Boolean).join(separator);
}

function localizeModel(model: PreferredModel, language: SiteLanguage) {
  if (language !== "zh") return model;
  return model
    .replace("Option 1", "版本 1")
    .replace("Option 2", "版本 2")
    .replace("Option 4", "版本 4")
    .replace("Option 5", "版本 5")
    .replace("Gasoline", "汽油版")
    .replace("Diesel", "柴油版");
}

function localizePreferredLanguage(item: (typeof preferredLanguages)[number], language: SiteLanguage) {
  if (language !== "zh") return item;
  return { Khmer: "高棉语", English: "英语", Chinese: "中文" }[item];
}

function localizeAdvisor(advisor: SalesAdvisor, language: SiteLanguage) {
  if (language !== "zh") return advisor;
  if (advisor.isFallback) {
    return {
      ...advisor,
      name: "不指定顾问 — 由展厅安排",
      role: "展厅团队",
      languages: "高棉语 / 英语",
      specialty: "我们会为您安排当前最合适的销售顾问。",
      availability: "今日可接待",
    };
  }
  const specialties: Record<string, string> = {
    "Test Drive & Price Consultation": "试驾与价格咨询",
    "Family SUV Consultation": "家庭 SUV 选购咨询",
    "Showroom Visit & Vehicle Consultation": "展厅接待与车辆咨询",
    "Booking Support": "预约协助",
  };
  return {
    ...advisor,
    role: "销售顾问",
    languages: "高棉语 / 英语",
    specialty: specialties[advisor.specialty] ?? advisor.specialty,
    availability: "今日可接待",
  };
}

function Field({ children, error, label }: { children: ReactNode; error?: string; label: string }) {
  return (
    <label className="grid gap-2">
      <span className="text-sm font-medium text-zinc-300">{label}</span>
      {children}
      {error ? <span role="alert" className="text-sm leading-5 text-red-200">{error}</span> : null}
    </label>
  );
}
