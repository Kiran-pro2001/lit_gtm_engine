export type Audience = "student" | "professional" | "parent" | "beginner";

export type FunnelStage = "awareness" | "consideration" | "decision";

export type CampaignObjective = "lead-gen" | "applications" | "awareness" | "enrollment";

export const CAMPAIGN_OBJECTIVES: { id: CampaignObjective; label: string }[] = [
  { id: "lead-gen", label: "Lead Generation" },
  { id: "applications", label: "Applications" },
  { id: "awareness", label: "Brand Awareness" },
  { id: "enrollment", label: "Enrollment" }
];

export type ProgramId = "creator-marketer" | "creatorpreneur" | "next-gen-business";

export interface Program {
  id: ProgramId;
  name: string;
  shortName: string;
  tagline: string;
  durationLabel: string;
  accent: string;
  description: string;
  bestFitAudiences: Audience[];
  guaranteeLabel: string;
  guaranteeSubtitle: string;
  guaranteeSystem: string[];
  stats: {
    liveBriefs: string;
    brandIntegrations: string;
    epics: string;
    placementSupport: string;
  };
}

export interface Course {
  id: ProgramId;
  name: string;
  slug: string;
  description: string;
  durationWeeks: number;
  level: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  audience: Audience[];
  resultMetric: string;
  courseId: ProgramId;
}

export interface CurriculumModule {
  id: string;
  courseId: ProgramId;
  title: string;
  description: string;
  order: number;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  audience: Audience[];
}

export interface ForbiddenClaim {
  id: string;
  phrase: string;
  reason: string;
  suggestion: string;
}

export interface Campaign {
  id: string;
  name: string;
  platform: string;
  createdAt: string;
}

export interface UtmParams {
  source: string;
  medium: string;
  campaign: string;
  content?: string;
}

export interface ExtractedIntent {
  audience: Audience;
  painPoint: string;
  promise: string;
  hook: string;
  stage: FunnelStage;
  intent: string;
  programHint: ProgramId;
  confidence: number;
}

export type CreativeType = "image" | "video";

export interface AdAnalysis {
  id: string;
  campaignName: string;
  platform: string;
  adCopy: string;
  creativeUrl?: string;
  creativeType?: CreativeType;
  objective: CampaignObjective;
  geography?: string;
  utm: UtmParams;
  extracted: ExtractedIntent;
  suggestedProgramId: ProgramId;
  createdAt: string;
}

export interface BrandIssue {
  field: string;
  original: string;
  matchedPhrase: string;
  reason: string;
  suggestion: string;
  resolved: boolean;
}

export interface PageContent {
  hero: {
    badge: string;
    headline: string;
    subheadline: string;
    ctaText: string;
  };
  problem: {
    title: string;
    points: string[];
  };
  benefits: {
    title: string;
    items: { title: string; desc: string }[];
  };
  curriculum: {
    title: string;
    intro: string;
    modules: { title: string; description: string }[];
  };
  projects: {
    title: string;
    items: string[];
  };
  testimonials: {
    title: string;
    items: { name: string; role: string; quote: string; resultMetric: string }[];
  };
  placementStories: {
    title: string;
    items: { name: string; outcome: string }[];
  };
  objections: {
    title: string;
    items: { objection: string; response: string }[];
  };
  faq: {
    title: string;
    items: { question: string; answer: string }[];
  };
  ctaFinal: {
    title: string;
    subtitle: string;
    ctaText: string;
  };
  theme: {
    accent: string;
    templateName: string;
  };
}

export type PageStatus = "draft" | "published";

export interface LandingPage {
  id: string;
  adAnalysisId: string;
  programId: ProgramId;
  variantAudience: Audience;
  variantGeography?: string;
  variantHook?: string;
  variantLeadSource?: string;
  variantLabel: string;
  slug: string;
  status: PageStatus;
  content: PageContent;
  brandIssues: BrandIssue[];
  createdAt: string;
  publishedAt?: string;
}

export type EventType = "view" | "scroll_50" | "scroll_90" | "cta_click" | "form_submit";

export interface AnalyticsEvent {
  id: string;
  landingPageId: string;
  type: EventType;
  ts: string;
  meta?: Record<string, string>;
}

export interface Lead {
  id: string;
  landingPageId: string;
  name: string;
  email: string;
  phone: string;
  createdAt: string;
}
