export type PreferredModel = "GTV KAIN 1.6T" | "GTV KAIN 2.0T";

export type PreferredLanguage = "Khmer" | "English" | "Chinese";

export type TestDriveRequest = {
  id?: string;
  fullName: string;
  phoneNumber: string;
  telegramUsername?: string;
  preferredModel: PreferredModel;
  preferredDate: string;
  preferredTime: string;
  preferredLanguage: PreferredLanguage;
  message?: string;
  createdAt?: string;
};

export type TestDriveApiResponse =
  | {
      success: true;
      requestId?: string;
      notification: "sent" | "skipped" | "failed";
    }
  | {
      success: false;
      message: string;
    };
