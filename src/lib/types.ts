export type UpdateType = "case" | "news" | "publication";

export type Update = {
  slug: string;
  title: string;
  titleZh?: string;
  type: UpdateType;
  date: string;
  excerpt: string;
  excerptZh?: string;
  body: string;
  bodyZh?: string;
  expertise?: string[];
  members?: string[];
  published: boolean;
  /** Homepage case-outcome fields */
  court?: string;
  courtZh?: string;
  procedure?: string;
  procedureZh?: string;
  resultLine?: string;
  resultLineZh?: string;
};

export type Member = {
  slug: string;
  name: string;
  nameZh?: string;
  callYear: number;
  seniority: "Senior Counsel" | "Counsel" | "Door Tenant";
  areas: string[];
  bio: string;
  bioZh?: string;
  bioLong?: string;
  bioLongZh?: string;
};

export type ExpertiseFaq = { question: string; answer: string };

export type ExpertiseArea = {
  slug: string;
  name: string;
  nameZh: string;
  group: "civil" | "criminal";
  summary: string;
  summaryZh?: string;
  body?: string;
  bodyZh?: string;
  bullets?: string[];
  bulletsZh?: string[];
  faqs?: ExpertiseFaq[];
  faqsZh?: ExpertiseFaq[];
};
