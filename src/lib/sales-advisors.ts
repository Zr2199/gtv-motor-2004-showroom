export type SalesAdvisor = {
  id: string;
  name: string;
  role: string;
  languages: string;
  specialty: string;
  availability: string;
  initials: string;
  imageSrc?: string;
  isFallback?: boolean;
};

export const defaultSalesAdvisor: SalesAdvisor = {
  id: "no-preference",
  name: "No preference — assign me an advisor",
  role: "Showroom Team",
  languages: "Khmer / English",
  specialty: "We will match you with the best available advisor.",
  availability: "Available Today",
  initials: "GTV",
  isFallback: true,
};

export const salesAdvisors: SalesAdvisor[] = [
  defaultSalesAdvisor,
  {
    id: "heng-kimsros",
    name: "Heng Kimsros",
    role: "Sales Advisor",
    languages: "Khmer / English",
    specialty: "Test Drive & Price Consultation",
    availability: "Available Today",
    imageSrc: "/team/heng-kimsros.png",
    initials: "HK",
  },
  {
    id: "leang-mary",
    name: "Leang Mary",
    role: "Sales Advisor",
    languages: "Khmer / English",
    specialty: "Family SUV Consultation",
    availability: "Available Today",
    imageSrc: "/team/leang-mary.png",
    initials: "LM",
  },
  {
    id: "rorn-heng",
    name: "Rorn Heng",
    role: "Sales Advisor",
    languages: "Khmer / English",
    specialty: "Showroom Visit & Vehicle Consultation",
    availability: "Available Today",
    imageSrc: "/team/rorn-heng.png",
    initials: "RH",
  },
  {
    id: "som-soksayorn",
    name: "Som Soksayorn",
    role: "Sales Advisor",
    languages: "Khmer / English",
    specialty: "Booking Support",
    availability: "Available Today",
    imageSrc: "/team/som-soksayorn.png",
    initials: "SS",
  },
];

export const defaultSalesAdvisorId = defaultSalesAdvisor.id;

export function getSalesAdvisorById(advisorId: string): SalesAdvisor {
  return salesAdvisors.find((advisor) => advisor.id === advisorId) ?? defaultSalesAdvisor;
}

export function formatAdvisorSubmission(advisor: SalesAdvisor) {
  if (advisor.isFallback) {
    return `Preferred Sales Advisor: ${advisor.name}`;
  }

  return [
    `Preferred Sales Advisor: ${advisor.name}`,
    `Advisor Languages: ${advisor.languages}`,
    `Advisor Specialty: ${advisor.specialty}`,
  ].join("\n");
}
