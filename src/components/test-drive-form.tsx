"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, CalendarDays, Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import {
  preferredLanguages,
  preferredModels,
  testDriveRequestSchema,
  type TestDriveRequestInput,
} from "@/lib/validations/test-drive";
import type { TestDriveApiResponse } from "@/types";

const timeOptions = [
  "09:00",
  "10:00",
  "11:00",
  "14:00",
  "15:00",
  "16:00",
];

export function TestDriveForm() {
  const router = useRouter();
  const [serverError, setServerError] = useState("");
  const {
    formState: { errors, isSubmitting },
    handleSubmit,
    register,
  } = useForm<TestDriveRequestInput>({
    resolver: zodResolver(testDriveRequestSchema),
    defaultValues: {
      preferredModel: "GTV KAIN 1.6T",
      preferredLanguage: "Khmer",
      preferredTime: "10:00",
    },
  });

  async function onSubmit(values: TestDriveRequestInput) {
    setServerError("");

    const response = await fetch("/api/test-drive", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(values),
    });
    const result = (await response.json()) as TestDriveApiResponse;

    if (!response.ok || !result.success) {
      setServerError(
        result.success
          ? "Unable to submit your request."
          : result.message
      );
      return;
    }

    router.push("/success");
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="gtv-panel rounded-xl p-5 sm:p-8 lg:p-10"
    >
      <div className="mb-8 flex items-start gap-4 border-b border-white/12 pb-8">
        <div className="flex size-11 shrink-0 items-center justify-center bg-[#f5f5f2] text-[#050505]">
          <CalendarDays className="size-5" />
        </div>
        <div>
          <p className="gtv-kicker">Test drive request</p>
          <h2 className="mt-2 text-3xl font-medium leading-tight tracking-[-0.045em] sm:text-4xl">
            Book your GTV KAIN test drive
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-7 text-zinc-400">
            Experience the 7-seater SUV in person. A GTV sales advisor will
            contact you shortly.
          </p>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full Name" error={errors.fullName?.message}>
          <input
            {...register("fullName")}
            className="gtv-input w-full"
            placeholder="Your name"
          />
        </Field>
        <Field label="Phone Number" error={errors.phoneNumber?.message}>
          <input
            {...register("phoneNumber")}
            className="gtv-input w-full"
            inputMode="tel"
            placeholder="+855 ..."
          />
        </Field>
        <Field
          label="Telegram username optional"
          error={errors.telegramUsername?.message}
        >
          <input
            {...register("telegramUsername")}
            className="gtv-input w-full"
            placeholder="@username"
          />
        </Field>
        <Field label="Preferred Model" error={errors.preferredModel?.message}>
          <select {...register("preferredModel")} className="gtv-input w-full">
            {preferredModels.map((model) => (
              <option key={model} value={model}>
                {model}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Preferred Date" error={errors.preferredDate?.message}>
          <input
            {...register("preferredDate")}
            className="gtv-input w-full"
            type="date"
          />
        </Field>
        <Field label="Preferred Time" error={errors.preferredTime?.message}>
          <select {...register("preferredTime")} className="gtv-input w-full">
            {timeOptions.map((time) => (
              <option key={time} value={time}>
                {time}
              </option>
            ))}
          </select>
        </Field>
        <Field
          label="Preferred Language"
          error={errors.preferredLanguage?.message}
        >
          <select
            {...register("preferredLanguage")}
            className="gtv-input w-full"
          >
            {preferredLanguages.map((language) => (
              <option key={language} value={language}>
                {language}
              </option>
            ))}
          </select>
        </Field>
        <div className="sm:col-span-2">
          <Field label="Message optional" error={errors.message?.message}>
            <textarea
              {...register("message")}
              className="gtv-textarea w-full"
              placeholder="Preferred showroom, questions, or timing note"
            />
          </Field>
        </div>
      </div>

      {serverError ? (
        <div className="mt-5 rounded-2xl border border-[#c1121f]/30 bg-[#c1121f]/10 px-4 py-3 text-sm text-red-100">
          {serverError}
        </div>
      ) : null}

      <button
        type="submit"
        className="gtv-button-primary mt-7 flex w-full items-center justify-center gap-3"
        disabled={isSubmitting}
      >
        {isSubmitting ? (
          <Loader2 className="size-5 animate-spin" />
        ) : (
          <ArrowRight className="size-5" />
        )}
        {isSubmitting ? "Submitting request..." : "Submit Test Drive Request"}
      </button>
      <p className="mt-4 text-sm leading-6 text-zinc-600">
        By submitting, you agree that a GTV sales advisor may contact you about
        your test drive request.
      </p>
    </form>
  );
}

function Field({
  children,
  error,
  label,
}: {
  children: React.ReactNode;
  error?: string;
  label: string;
}) {
  return (
    <label className="grid gap-2">
      <span className="text-sm font-medium text-zinc-300">{label}</span>
      {children}
      {error ? <span className="text-sm text-red-200">{error}</span> : null}
    </label>
  );
}
