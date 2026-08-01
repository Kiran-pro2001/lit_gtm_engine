import type { Audience, Program, ProgramId } from "./types";

export const PROGRAMS: Program[] = [
  {
    id: "creator-marketer",
    name: "The Creator Marketer Program",
    shortName: "Creator Marketer",
    tagline: "Turn content into a career — become the marketer every brand is trying to hire.",
    durationLabel: "12+3 months",
    accent: "#EC1E7C",
    description:
      "50+ live industry briefs and 6 EPICs across a 12-month program with 3 months of on-the-job training — built for the fastest, most provable path into a marketing career.",
    bestFitAudiences: ["student", "beginner"],
    guaranteeLabel: "The min. ₹7 LPA Job Guarantee",
    guaranteeSubtitle: "Not a Promise. A System.",
    guaranteeSystem: [
      "Maintain 75%+ Performance",
      "Maintain 75%+ Attendance",
      "Deliver on real-world projects",
      "Clear final placement benchmarks"
    ],
    stats: { liveBriefs: "50+", brandIntegrations: "50+", epics: "06", placementSupport: "100%" }
  },
  {
    id: "creatorpreneur",
    name: "Creatorpreneur",
    shortName: "Creatorpreneur",
    tagline: "This isn't a course. It's a launchpad for your own brand.",
    durationLabel: "24+12 months",
    accent: "#FF7A1A",
    description:
      "A 3-year Bachelor's program — 24 months of incubation plus 12 months of on-the-job training — for builders who want to leave with a real, revenue-generating startup, not just a degree.",
    bestFitAudiences: ["professional"],
    guaranteeLabel: "The ₹25 Lakh Startup Funding Guarantee",
    guaranteeSubtitle: "Not a Promise. A System.",
    guaranteeSystem: [
      "Every founder maintains 75%+ Performance",
      "Every founder maintains 75%+ Attendance",
      "You build a real, revenue-generating startup",
      "For teams of 2–3 founders"
    ],
    stats: { liveBriefs: "50+", brandIntegrations: "50+", epics: "12", placementSupport: "100%" }
  },
  {
    id: "next-gen-business",
    name: "Bachelor's Degree in Next Gen Business",
    shortName: "Next Gen Business",
    tagline: "A BBA teaches business. LIT makes you do it.",
    durationLabel: "24+12 months",
    accent: "#7C5CFF",
    description:
      "A 3-year Bachelor's degree alternative built on live industry briefs instead of textbooks — for families who want the safety of a degree with the proof of real work.",
    bestFitAudiences: ["parent"],
    guaranteeLabel: "100% Life-long Placement Support",
    guaranteeSubtitle: "Backed by 500+ industry partnerships.",
    guaranteeSystem: [
      "50+ live industry briefs across the degree",
      "50+ real brand integrations",
      "12 EPICs mapped to employable skills",
      "Life-long placement support, not just at graduation"
    ],
    stats: { liveBriefs: "50+", brandIntegrations: "50+", epics: "12", placementSupport: "100%" }
  }
];

export function getProgram(id: string): Program {
  return PROGRAMS.find((p) => p.id === id) ?? PROGRAMS[0];
}

const PROGRAM_KEYWORDS: Record<ProgramId, string[]> = {
  "creator-marketer": ["job", "placement", "marketer", "hire", "resume", "recruiter", "content creator", "campus"],
  creatorpreneur: ["startup", "founder", "funding", "launchpad", "entrepreneur", "venture", "raise", "build your own", "own brand"],
  "next-gen-business": ["degree", "bba", "college", "3 year", "three year", "bachelor", "graduate", "next gen business"]
};

export function detectProgram(adCopy: string, audience: Audience): ProgramId {
  const lower = adCopy.toLowerCase();
  let best: ProgramId | null = null;
  let bestScore = 0;
  (Object.keys(PROGRAM_KEYWORDS) as ProgramId[]).forEach((id) => {
    const score = PROGRAM_KEYWORDS[id].filter((kw) => lower.includes(kw)).length;
    if (score > bestScore) {
      bestScore = score;
      best = id;
    }
  });
  if (best) return best;
  const byAudience = PROGRAMS.find((p) => p.bestFitAudiences.includes(audience));
  return (byAudience ?? PROGRAMS[0]).id;
}

export const AUDIENCE_LABELS: Record<Audience, string> = {
  student: "College Student",
  professional: "Working Professional",
  parent: "Parent",
  beginner: "Beginner"
};

export const METHODOLOGY = [
  { label: "Learn", color: "#2F7DFF", description: "Real-life industry briefs, taught by industry experts." },
  { label: "Innovate", color: "#EC1E7C", description: "Hands-on application with live mentor doubt-solving." },
  { label: "Transform", color: "#16C784", description: "Pitch to real brand judges. Every challenge builds your portfolio." },
  { label: "Build & Earn", color: "#FF7A1A", description: "Take on paid freelance work and client projects before you graduate." },
  { label: "Career Capital", color: "#7C5CFF", description: "Leave with a portfolio of real client outcomes, not just a certificate." }
];

export const TRUST_LOGOS = [
  "Shopsy", "Rapido", "AngelOne", "Bumble", "Philips", "Scapia", "GNC", "ScoopWhoop",
  "Think School", "Zepto", "SBI", "Meesho", "GrowthX", "Zero1", "Tata Play", "Ather",
  "Coinbase", "Oben", "Stable Money", "Boldfit", "Urban Vault", "WLDD"
];

export const SITE_STATS = {
  studentsEnrolled: "200+",
  studentsEnrolledSub: "students enrolled in 24 months",
  brandChallenges: "30–70",
  brandChallengesSub: "real brand challenges across marketing, content, and product",
  partnerships: "500+",
  partnershipsSub: "industry partnerships with top startups, creators, and agencies",
  highestCtc: "13 LPA",
  averageCtc: "8 LPA"
};
