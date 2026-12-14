export type Education = {
  qualification: string;
  field?: string;
  institution: string | null; // TODO(Rithick): college / institute name
  period: string | null; // TODO(Rithick): e.g. "2019 – 2022"
};

export const education: Education[] = [
  { qualification: "Bachelor of Computer Applications (BCA)", institution: null, period: null },
  { qualification: "Diploma in Electronics", institution: null, period: null },
];
