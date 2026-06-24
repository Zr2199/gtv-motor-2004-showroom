import { NextResponse } from "next/server";
import {
  formatTestDriveTelegramMessage,
  sendTelegramMessage,
} from "@/lib/services/telegram-service";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { testDriveRequestSchema } from "@/lib/validations/test-drive";
import type { TestDriveApiResponse } from "@/types";

function getValidationMessage(error: unknown) {
  if (
    error &&
    typeof error === "object" &&
    "issues" in error &&
    Array.isArray(error.issues)
  ) {
    const issue = error.issues[0];
    const field = Array.isArray(issue?.path) ? issue.path[0] : null;
    const fieldMessages: Record<string, string> = {
      fullName: "Please enter your full name.",
      phoneNumber: "Please enter a valid phone number.",
      preferredModel: "Please choose a preferred model.",
      preferredDate: "Please choose a preferred date.",
      preferredTime: "Please choose a preferred time.",
      preferredLanguage: "Please choose a preferred language.",
    };

    if (typeof field === "string" && fieldMessages[field]) {
      return fieldMessages[field];
    }

    return issue?.message ?? "Invalid test drive request.";
  }

  return "Invalid test drive request.";
}

export async function POST(request: Request) {
  try {
    const payload = testDriveRequestSchema.parse(await request.json());
    const supabase = createSupabaseAdminClient();
    let requestId: string | undefined;

    if (supabase) {
      const { data, error } = await supabase
        .from("test_drive_requests")
        .insert({
          full_name: payload.fullName,
          phone_number: payload.phoneNumber,
          telegram_username: payload.telegramUsername || null,
          preferred_model: payload.preferredModel,
          preferred_date: payload.preferredDate,
          preferred_time: payload.preferredTime,
          preferred_language: payload.preferredLanguage,
          message: payload.message || null,
        })
        .select("id")
        .single();

      if (error) {
        console.warn("Supabase test drive insert failed:", error.message);
        return NextResponse.json<TestDriveApiResponse>(
          {
            success: false,
            message: "Unable to save your request. Please try again.",
          },
          { status: 500 }
        );
      }

      requestId = data?.id;
    } else {
      console.warn("Supabase skipped: missing URL or service role key.");
    }

    const notification = await sendTelegramMessage(
      formatTestDriveTelegramMessage(payload, requestId)
    );

    return NextResponse.json<TestDriveApiResponse>({
      success: true,
      requestId,
      notification:
        notification.status === "sent"
          ? "sent"
          : notification.status === "skipped"
            ? "skipped"
            : "failed",
    });
  } catch (error) {
    return NextResponse.json<TestDriveApiResponse>(
      {
        success: false,
        message: getValidationMessage(error),
      },
      { status: 400 }
    );
  }
}
