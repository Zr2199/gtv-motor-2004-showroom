export type PreferredModel =
  | "GTV JETTA VS"
  | "GTV KAIN PHEV Option 4"
  | "GTV KAIN PHEV Option 5"
  | "GTV REAHU PHEV A8 Option 1"
  | "GTV REAHU PHEV A8 Option 2"
  | "GTV REACHSEY 212 Gasoline"
  | "GTV REACHSEY 212 Diesel";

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
