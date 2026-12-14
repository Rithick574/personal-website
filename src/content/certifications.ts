export type Certification = {
  title: string;
  issuer: string;
  issued: string;
  logo: string | null;
  credentialId?: string;
  url?: string;
};

export const certifications: Certification[] = [
  {
    title: "Cyber Security Cadet – Ethical Hacking",
    issuer: "Udemy",
    issued: "Mar 2024",
    logo: null,
    credentialId: "UC-df0d73df-2c76-4fd6-a098-682df07769f9",
    url: "https://www.udemy.com/certificate/UC-df0d73df-2c76-4fd6-a098-682df07769f9/",
  },
  {
    title: "NISM Equities and Derivatives",
    issuer: "National Institute of Securities Markets (NISM)",
    issued: "Aug 2022",
    logo: null,
  },
];
