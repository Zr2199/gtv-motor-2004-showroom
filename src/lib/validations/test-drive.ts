import { z } from "zod";

export const preferredModels = [
  "GTV JETTA VS",
  "GTV KAIN PHEV Option 4",
  "GTV KAIN PHEV Option 5",
  "GTV REAHU PHEV A8 Option 1",
  "GTV REAHU PHEV A8 Option 2",
  "GTV REACHSEY 212 Gasoline",
  "GTV REACHSEY 212 Diesel",
] as const;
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
