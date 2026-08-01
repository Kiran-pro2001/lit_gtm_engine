import fs from "fs";
import path from "path";
import type {
  Audience,
  CampaignObjective,
  Course,
  CreativeType,
  CurriculumModule,
  ExtractedIntent,
  FaqItem,
  FunnelStage,
  PageContent,
  Program,
  Testimonial
} from "./types";
import { detectProgram } from "./programs";

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
const OPENAI_MODEL = process.env.OPENAI_MODEL || "gpt-4o-mini";

type ChatContent = string | Array<Record<string, unknown>>;

async function callOpenAI(system: string, userContent: ChatContent): Promise<Record<string, unknown> | null> {
  if (!OPENAI_API_KEY) return null;
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 25000);
    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: OPENAI_MODEL,
        response_format: { type: "json_object" },
        temperature: 0.5,
        messages: [
          { role: "system", content: system },
          { role: "user", content: userContent }
        ]
      }),
      signal: controller.signal
    });
    clearTimeout(timeout);
    if (!res.ok) return null;
    const data = await res.json();
    const text = data.choices?.[0]?.message?.content;
    if (!text) return null;
    return JSON.parse(text);
  } catch {
    return null;
  }
}

function creativeToDataUrl(creativeUrl?: string, creativeType?: CreativeType): string | null {
  if (!creativeUrl || creativeType !== "image") return null;
  if (!creativeUrl.startsWith("/uploads/")) return null;
  try {
    const filePath = path.join(process.cwd(), "public", creativeUrl);
    const buf = fs.readFileSync(filePath);
    const ext = path.extname(filePath).slice(1).toLowerCase();
    const mime = ext === "jpg" ? "jpeg" : ext;
    return `data:image/${mime};base64,${buf.toString("base64")}`;
  } catch {
    return null;
  }
}

// ---------- Intent extraction ----------

const AUDIENCE_KEYWORDS: Record<Audience, string[]> = {
  student: ["student", "college", "campus", "placement", "final year", "graduate", "internship"],
  parent: ["parent", "child", "son", "daughter", "your kid", "future of your", "bba"],
  professional: ["professional", "working", "career switch", "job", "salary", "experience", "promotion", "9 to 5", "corporate", "founder", "startup"],
  beginner: ["beginner", "no coding", "non-tech", "scratch", "never", "zero experience", "new to", "start"]
};

const PAIN_KEYWORDS: Record<string, string> = {
  "no placement": "Struggling to land a placement or job offer",
  "no experience": "Believes they lack the background or experience to start",
  "low salary": "Underpaid or under-recognized relative to their effort",
  "career confusion": "Unsure which career path to commit to",
  "child future": "Wants a secure, future-proof path for their child",
  "no proof": "Has theory but no real, provable portfolio of work"
};

function detectAudience(text: string): Audience {
  const lower = text.toLowerCase();
  let best: Audience = "beginner";
  let bestScore = 0;
  (Object.keys(AUDIENCE_KEYWORDS) as Audience[]).forEach((aud) => {
    const score = AUDIENCE_KEYWORDS[aud].filter((kw) => lower.includes(kw)).length;
    if (score > bestScore) {
      bestScore = score;
      best = aud;
    }
  });
  return best;
}

function detectPainPoint(text: string, audience: Audience): string {
  const lower = text.toLowerCase();
  if (lower.includes("placement") || lower.includes("job offer")) return PAIN_KEYWORDS["no placement"];
  if (lower.includes("pressure") || lower.includes("theory") || lower.includes("textbook")) return PAIN_KEYWORDS["no proof"];
  if (lower.includes("salary") || lower.includes("pay") || lower.includes("hike")) return PAIN_KEYWORDS["low salary"];
  if (lower.includes("future") || lower.includes("safe career")) return PAIN_KEYWORDS["child future"];
  if (lower.includes("experience") || lower.includes("never") || lower.includes("scratch")) return PAIN_KEYWORDS["no experience"];
  const defaults: Record<Audience, string> = {
    student: PAIN_KEYWORDS["no placement"],
    parent: PAIN_KEYWORDS["child future"],
    professional: PAIN_KEYWORDS["no proof"],
    beginner: PAIN_KEYWORDS["no experience"]
  };
  return defaults[audience];
}

function detectStage(text: string): FunnelStage {
  const lower = text.toLowerCase();
  if (lower.includes("apply now") || lower.includes("apply to") || lower.includes("sign up") || lower.includes("join now")) return "decision";
  if (lower.includes("vs") || lower.includes("compare") || lower.includes("proof") || lower.includes("see the")) return "consideration";
  return "awareness";
}

function extractPromiseAndHook(text: string): { promise: string; hook: string } {
  const clean = text.replace(/\s+/g, " ").trim();
  const sentences = clean.split(/(?<=[.!?])\s+/).filter(Boolean);
  const hook = sentences[0] || clean.slice(0, 80);
  const becomeMatch = clean.match(/become an? [a-z ]+/i);
  const promise = becomeMatch ? becomeMatch[0] : hook;
  return { promise, hook };
}

function heuristicAnalyze(adCopy: string): ExtractedIntent {
  const audience = detectAudience(adCopy);
  const painPoint = detectPainPoint(adCopy, audience);
  const stage = detectStage(adCopy);
  const { promise, hook } = extractPromiseAndHook(adCopy);
  const programHint = detectProgram(adCopy, audience);
  return {
    audience,
    painPoint,
    promise,
    hook,
    stage,
    intent: `${audience} motivated by "${painPoint.toLowerCase()}", responding to the promise "${promise}"`,
    programHint,
    confidence: 0.62
  };
}

export async function analyzeAd(input: {
  adCopy: string;
  platform: string;
  creativeUrl?: string;
  creativeType?: CreativeType;
  objective?: CampaignObjective;
  geography?: string;
}): Promise<ExtractedIntent> {
  const heuristic = heuristicAnalyze(input.adCopy);
  const dataUrl = creativeToDataUrl(input.creativeUrl, input.creativeType);

  const system = `You are an ad intent extraction engine for LIT School, an experiential ed-tech company with three real programs: "creator-marketer" (fast job-track marketing program, ₹7 LPA job guarantee, best for students/beginners), "creatorpreneur" (3-year founder/startup program, ₹25L funding guarantee, best for working professionals wanting to build a venture), and "next-gen-business" (3-year Bachelor's degree alternative, best for parents evaluating a safe long-term path for their child).
Given raw ad copy (and optionally the ad creative image), extract structured intent as strict JSON with these exact keys:
audience (one of: "student","professional","parent","beginner"),
painPoint (short phrase, the core pain the ad plays on),
promise (short phrase, the core promise/outcome the ad makes),
hook (the opening hook line of the ad),
stage (one of: "awareness","consideration","decision"),
intent (one sentence summarizing the visitor's likely intent),
programHint (one of: "creator-marketer","creatorpreneur","next-gen-business" — whichever LIT program this ad is most likely promoting),
confidence (0 to 1 float).
Return ONLY the JSON object.`;

  const metaLines = [
    `Platform: ${input.platform}`,
    input.objective ? `Campaign objective: ${input.objective}` : null,
    input.geography ? `Target geography: ${input.geography}` : null
  ]
    .filter(Boolean)
    .join("\n");

  const userText = `${metaLines}\nAd copy: """${input.adCopy}"""`;
  const userContent: ChatContent = dataUrl
    ? [
        { type: "text", text: `${userText}\nAn image of the ad creative is attached — use its visible text and visual framing as additional signal.` },
        { type: "image_url", image_url: { url: dataUrl } }
      ]
    : userText;

  const aiResult = await callOpenAI(system, userContent);

  if (
    aiResult &&
    typeof aiResult.audience === "string" &&
    typeof aiResult.painPoint === "string" &&
    typeof aiResult.promise === "string"
  ) {
    return {
      audience: (["student", "professional", "parent", "beginner"] as string[]).includes(aiResult.audience as string)
        ? (aiResult.audience as Audience)
        : heuristic.audience,
      painPoint: aiResult.painPoint as string,
      promise: aiResult.promise as string,
      hook: (aiResult.hook as string) || heuristic.hook,
      stage: (["awareness", "consideration", "decision"] as string[]).includes(aiResult.stage as string)
        ? (aiResult.stage as FunnelStage)
        : heuristic.stage,
      intent: (aiResult.intent as string) || heuristic.intent,
      programHint: (["creator-marketer", "creatorpreneur", "next-gen-business"] as string[]).includes(
        aiResult.programHint as string
      )
        ? (aiResult.programHint as ExtractedIntent["programHint"])
        : heuristic.programHint,
      confidence: typeof aiResult.confidence === "number" ? (aiResult.confidence as number) : 0.85
    };
  }

  return heuristic;
}

// ---------- Copy generation ----------

interface Library {
  course: Course;
  testimonials: Testimonial[];
  curriculum: CurriculumModule[];
  faqs: FaqItem[];
}

export interface VariantParams {
  audience?: Audience;
  geography?: string;
  objective?: CampaignObjective;
  hook?: string;
  leadSource?: string;
}

const CTA_BY_OBJECTIVE: Record<CampaignObjective, { primary: string; secondary: string }> = {
  "lead-gen": { primary: "Request a Callback", secondary: "Talk to an Advisor" },
  applications: { primary: "Start Your Application", secondary: "See the Proof" },
  awareness: { primary: "Learn More", secondary: "Explore the Program" },
  enrollment: { primary: "Apply Now", secondary: "Talk to an Advisor" }
};

const OBJECTIONS_BY_AUDIENCE: Record<Audience, { objection: string; response: string }[]> = {
  student: [
    { objection: "\"Won't this take time away from my degree / campus placements?\"", response: "The program runs alongside your final years and is built specifically to strengthen — not replace — your placement chances with a live portfolio." },
    { objection: "\"How is this different from a certification course?\"", response: "Every module is a real, live brand challenge judged by the actual brand — not a quiz at the end of a video." },
    { objection: "\"What if I'm not good enough yet?\"", response: "Most learners join with zero portfolio. The first EPICs are built from the fundamentals up, with mentor support at every step." }
  ],
  professional: [
    { objection: "\"I can't quit my job to do this.\"", response: "Creatorpreneur is structured around a founding team model with flexible, mentor-led sessions — built for people transitioning, not people who've already quit." },
    { objection: "\"Is a real revenue-generating startup actually achievable?\"", response: "The ₹25 Lakh Startup Funding Guarantee is a staged system — Proof of Demand, then Scale Capital — with operator-led mentorship and MVP support at each stage." },
    { objection: "\"What if my idea doesn't work?\"", response: "You get access to real customers, experimentation budgets, and testing infrastructure specifically so you can validate or pivot fast, with mentor guidance." }
  ],
  parent: [
    { objection: "\"Is this a recognized, safe alternative to a regular degree?\"", response: "It's a full Bachelor's degree — the difference is the degree is built on 50+ live industry briefs instead of theory-only lectures." },
    { objection: "\"What if my child falls behind or loses motivation?\"", response: "Attendance and performance are tracked continuously, with dedicated mentors — not a self-paced program where a student can quietly disengage." },
    { objection: "\"What happens after graduation — are they actually job-ready?\"", response: "100% life-long placement support, backed by 500+ industry partnerships, with an average graduate CTC of 8 LPA and a highest of 13 LPA." }
  ],
  beginner: [
    { objection: "\"I have literally no experience — will I be lost?\"", response: "Most learners join as absolute beginners. The first EPICs assume zero background and build up from there, with always-on mentor support." },
    { objection: "\"What if I can't keep up with people who already know this stuff?\"", response: "Cohorts are challenge-based, not lecture-paced — you're evaluated on your own progress and portfolio, not against classmates." },
    { objection: "\"Is it really possible to go from zero to a real outcome?\"", response: "Real learners have — from zero video edits to a working creator career, documented and provable, not anecdotal." }
  ]
};

function heuristicCopy(extracted: ExtractedIntent, program: Program, lib: Library, variant: VariantParams): PageContent {
  const audience = variant.audience ?? extracted.audience;
  const geography = variant.geography?.trim();
  const objective = variant.objective;
  // A hook variant re-angles the headline around alternate opening copy, while pain point / proof stay tied to the real ad.
  const promise = variant.hook?.trim() || extracted.promise;

  const audienceTestimonials = lib.testimonials.filter((t) => t.audience.includes(audience)).slice(0, 3);
  const fallbackTestimonials = audienceTestimonials.length ? audienceTestimonials : lib.testimonials.slice(0, 3);

  const audienceFaqs = lib.faqs.filter((f) => f.audience.includes(audience)).slice(0, 5);
  const fallbackFaqs = audienceFaqs.length ? audienceFaqs : lib.faqs.slice(0, 5);

  const headlineByAudience: Record<Audience, string> = {
    student: `${promise} — Before You Even Graduate`,
    professional: `${promise}, On A Real Founding Team`,
    parent: `A Bachelor's Degree That Makes Your Child Do It, Not Just Study It`,
    beginner: `${promise} — Even If You're Starting From Absolute Zero`
  };

  const subheadlineByAudience: Record<Audience, string> = {
    student: `${program.tagline} ${program.durationLabel} of live brand challenges, real EPICs, and a placement system built to back you up.`,
    professional: `${program.tagline} Built for people ready to found something real, not just study it.`,
    parent: `${program.tagline} A structured, mentor-led program with a named placement system — so you can back this decision with confidence.`,
    beginner: `${program.tagline} No prior experience required — the first EPICs are built to take you from zero.`
  };

  const badgeByAudience: Record<Audience, string> = {
    student: "For College Students",
    professional: "For Working Professionals",
    parent: "Trusted by Parents",
    beginner: "For Complete Beginners"
  };

  const benefitsByAudience: Record<Audience, { title: string; desc: string }[]> = {
    student: [
      { title: "Real Brand Challenges, Not Assignments", desc: "Work live briefs from brands like Scapia and GNC — not simulations." },
      { title: program.guaranteeLabel, desc: program.guaranteeSubtitle },
      { title: "Portfolio Judged By The Brand", desc: "Every challenge is validated by real industry leaders, not just a professor." }
    ],
    professional: [
      { title: "Founding-Team Structure", desc: "Build with a team of 2–3 founders, backed by operator-led mentorship." },
      { title: program.guaranteeLabel, desc: program.guaranteeSubtitle },
      { title: "MVP & Investor-Readiness Support", desc: "Tech/design/AI stack support, pitch coaching, and real customer access." }
    ],
    parent: [
      { title: "Structured, Accountable Learning", desc: "Attendance and performance are tracked — not self-paced drift." },
      { title: program.guaranteeLabel, desc: program.guaranteeSubtitle },
      { title: "500+ Industry Partnerships", desc: "A real employer network, not just a placement cell in name." }
    ],
    beginner: [
      { title: "Zero to Portfolio-Ready", desc: "No prior background assumed — EPICs are built from the fundamentals up." },
      { title: program.guaranteeLabel, desc: program.guaranteeSubtitle },
      { title: "Always-On Mentor Support", desc: "In-house mentors with 12+ years of experience guide every challenge." }
    ]
  };

  const placementStoriesByAudience: { name: string; outcome: string }[] = [
    { name: "Robinson Johnson", outcome: "Placed in Founder's Office at Discover Dollar" },
    { name: "Harsh Sathepatil", outcome: "From zero video edits to 17.7K+ followers as a creator" },
    { name: "Divyansh Purohit", outcome: "Grew a startup to 25K+ downloads during the program" }
  ];

  const ctaCopy = objective ? CTA_BY_OBJECTIVE[objective] : null;
  const heroCta = ctaCopy ? ctaCopy.primary : extracted.stage === "decision" ? "Apply Now" : "See the Proof";
  const finalCta = ctaCopy ? ctaCopy.primary : extracted.stage === "decision" ? "Apply Now" : "Talk to an Advisor";

  return {
    hero: {
      badge: geography ? `${badgeByAudience[audience]} · ${geography}` : badgeByAudience[audience],
      headline: headlineByAudience[audience],
      subheadline: subheadlineByAudience[audience],
      ctaText: heroCta
    },
    problem: {
      title: "We know exactly why you're here",
      points: [
        extracted.painPoint,
        `You've seen programs that talk about "real-world skills" but still run on lectures and slides.`,
        `You want proof this works — not just a brochure.`
      ]
    },
    benefits: {
      title: "Why learners choose LIT School",
      items: benefitsByAudience[audience]
    },
    curriculum: {
      title: `Inside ${program.shortName}`,
      intro: `${program.durationLabel}, ${program.stats.liveBriefs} live industry briefs, ${program.stats.epics} EPICs — built on real brand challenges, not textbooks.`,
      modules: lib.curriculum
        .slice()
        .sort((a, b) => a.order - b.order)
        .map((m) => ({ title: m.title, description: m.description }))
    },
    projects: {
      title: "Challenges you'll actually ship",
      items: [
        "Pitch a live campaign strategy directly to a real brand team",
        "Ship content or a product concept that a real brand puts to market",
        "Build a portfolio case study validated by industry judges",
        audience === "professional"
          ? "Build and pitch a real, revenue-generating startup MVP"
          : "Launch a project recruiters can see live in your portfolio"
      ]
    },
    testimonials: {
      title: "Hear from learners like you",
      items: fallbackTestimonials.map((t) => ({
        name: t.name,
        role: t.role,
        quote: t.quote,
        resultMetric: t.resultMetric
      }))
    },
    placementStories: {
      title: "Real outcomes, real learners",
      items: placementStoriesByAudience
    },
    objections: {
      title: "You might be thinking...",
      items: OBJECTIONS_BY_AUDIENCE[audience]
    },
    faq: {
      title: "Questions you might have",
      items: fallbackFaqs.map((f) => ({ question: f.question, answer: f.answer }))
    },
    ctaFinal: {
      title: "Your next chapter starts with one decision",
      subtitle: `${program.guaranteeLabel} — ${program.guaranteeSubtitle}`,
      ctaText: finalCta
    },
    theme: {
      accent: program.accent,
      templateName: program.shortName
    }
  };
}

export async function generateCopy(
  extracted: ExtractedIntent,
  program: Program,
  lib: Library,
  variant: VariantParams = {}
): Promise<{ content: PageContent; usedAI: boolean }> {
  const heuristic = heuristicCopy(extracted, program, lib, variant);
  const audience = variant.audience ?? extracted.audience;

  const aiResult = await callOpenAI(
    `You are a conversion copywriter for LIT School, an experiential ed-tech company ("India's First challenge-based Learning School").
Write landing page copy that continues the story started by an ad, for a specific audience and LIT program.
Rules: never state an unconditional guarantee ("100% placement", "guaranteed salary", "everyone gets a job"). LIT's guarantees are real but conditional/named systems (e.g. "${program.guaranteeLabel}" — ${program.guaranteeSubtitle}, unlocked via: ${program.guaranteeSystem.join("; ")}) — always frame them that way, never as a blanket promise. Be concrete, concise, benefit-led, and specific to the audience's pain point and promise.
Return STRICT JSON with this exact shape (fill every field, keep arrays same length as instructed):
{
 "hero": {"badge": string, "headline": string, "subheadline": string, "ctaText": string},
 "problem": {"title": string, "points": [string, string, string]},
 "benefits": {"title": string, "items": [{"title": string, "desc": string}, {"title": string, "desc": string}, {"title": string, "desc": string}]},
 "projects": {"title": string, "items": [string, string, string, string]},
 "objections": {"title": string, "items": [{"objection": string, "response": string}, {"objection": string, "response": string}, {"objection": string, "response": string}]},
 "ctaFinal": {"title": string, "subtitle": string, "ctaText": string}
}
"objections" must be the top 3 real hesitations this specific audience would have before applying, each paired with a concrete rebuttal grounded in the program's actual guarantee system.
Do not include curriculum, testimonials, placementStories, faq, or theme — those come from the content library.`,
    `Audience segment for this variant: ${audience}\nPain point: ${extracted.painPoint}\nPromise / hook to open with: ${
      variant.hook?.trim() || extracted.promise
    }\nOriginal ad hook: ${extracted.hook}\nFunnel stage: ${extracted.stage}\n${
      variant.geography ? `Target geography: ${variant.geography}\n` : ""
    }${variant.leadSource ? `Lead source: ${variant.leadSource}\n` : ""}${
      variant.objective ? `Campaign objective: ${variant.objective}\n` : ""
    }Program: ${program.name} (${program.durationLabel})\nProgram description: ${program.description}`
  );

  if (
    aiResult &&
    aiResult.hero &&
    aiResult.problem &&
    aiResult.benefits &&
    aiResult.projects &&
    aiResult.ctaFinal
  ) {
    const merged: PageContent = {
      ...heuristic,
      hero: aiResult.hero as PageContent["hero"],
      problem: aiResult.problem as PageContent["problem"],
      benefits: aiResult.benefits as PageContent["benefits"],
      projects: aiResult.projects as PageContent["projects"],
      objections: (aiResult.objections as PageContent["objections"]) || heuristic.objections,
      ctaFinal: aiResult.ctaFinal as PageContent["ctaFinal"]
    };
    return { content: merged, usedAI: true };
  }

  return { content: heuristic, usedAI: false };
}

export const aiConfig = {
  hasApiKey: Boolean(OPENAI_API_KEY),
  model: OPENAI_MODEL
};
