import type { TestDriveRequestInput } from "@/lib/validations/test-drive";

type TelegramResult =
  | { status: "sent" }
  | { status: "skipped"; reason: string }
  | { status: "failed"; reason: string };

function getAppUrl() {
  return process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
}

export function formatTestDriveTelegramMessage(
  request: TestDriveRequestInput,
  requestId?: string
) {
  const adminLine = requestId
    ? `\nRequest ID:\n${requestId}`
    : "";

  return [
    "🚗 New GTV Test Drive Request",
    "",
    `Name:\n${request.fullName}`,
    `Phone:\n${request.phoneNumber}`,
    `Telegram:\n${request.telegramUsername || "-"}`,
    `Model:\n${request.preferredModel}`,
    `Date:\n${request.preferredDate}`,
    `Time:\n${request.preferredTime}`,
    `Language:\n${request.preferredLanguage}`,
    `Message:\n${request.message || "-"}`,
    adminLine,
    "",
    `Site:\n${getAppUrl()}`,
  ]
    .filter(Boolean)
    .join("\n");
}

export async function sendTelegramMessage(text: string): Promise<TelegramResult> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    console.warn("Telegram skipped: missing TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID.");
    return { status: "skipped", reason: "Telegram is not configured." };
  }

  try {
    const response = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          chat_id: chatId,
          text,
          disable_web_page_preview: true,
        }),
      }
    );

    const result = (await response.json()) as {
      ok?: boolean;
      description?: string;
    };

    if (!response.ok || !result.ok) {
      console.warn("Telegram failed:", response.status, result.description);
      return {
        status: "failed",
        reason: result.description || "Telegram API returned an error.",
      };
    }

    return { status: "sent" };
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Telegram request failed.";
    console.warn("Telegram failed:", message);
    return { status: "failed", reason: message };
  }
}
