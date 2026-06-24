import { z } from "zod";

export const preferredModels = ["GTV KAIN 1.6T", "GTV KAIN 2.0T"] as const;
export const preferredLanguages = ["Khmer", "English", "Chinese"] as const;

export const testDriveRequestSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name."),
  phoneNumber: z.string().trim().min(6, "Please enter a valid phone number."),
  telegramUsername: z.string().trim().optional().or(z.literal("")),
  preferredModel: z.enum(preferredModels),
  preferredDate: z.string().trim().min(1, "Please choose a preferred date."),
  preferredTime: z.string().trim().min(1, "Please choose a preferred time."),
  preferredLanguage: z.enum(preferredLanguages),
  message: z.string().trim().max(500).optional().or(z.literal("")),
});

export type TestDriveRequestInput = z.infer<typeof testDriveRequestSchema>;
