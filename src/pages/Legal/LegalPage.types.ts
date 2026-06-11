export type LegalSection = {
  id: string;
  number: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
};

export type LegalPageContent = {
  eyebrow: string;
  title: string;
  lastUpdated: string;
  effective: string;
  draftLabel: string;
  draftText: string;
  sections: LegalSection[];
};
