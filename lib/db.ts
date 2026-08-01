import fs from "fs";
import path from "path";
import { nanoid } from "nanoid";
import type {
  AdAnalysis,
  AnalyticsEvent,
  Campaign,
  Course,
  CurriculumModule,
  FaqItem,
  ForbiddenClaim,
  LandingPage,
  Lead,
  Testimonial
} from "./types";

interface DbShape {
  campaigns: Campaign[];
  adAnalyses: AdAnalysis[];
  landingPages: LandingPage[];
  events: AnalyticsEvent[];
  leads: Lead[];
  courses: Course[];
  testimonials: Testimonial[];
  curriculum: CurriculumModule[];
  faqs: FaqItem[];
  claims: ForbiddenClaim[];
}

const DB_PATH = path.join(process.cwd(), "data", "db.json");

function seed(): DbShape {
  return {
    campaigns: [],
    adAnalyses: [],
    landingPages: [],
    events: [],
    leads: [],
    courses: [
      {
        id: "creator-marketer",
        name: "The Creator Marketer Program",
        slug: "creator-marketer",
        description: "12+3 months. 50+ live industry briefs. The min. ₹7 LPA Job Guarantee.",
        durationWeeks: 52,
        level: "12th pass / early career"
      },
      {
        id: "creatorpreneur",
        name: "Creatorpreneur",
        slug: "creatorpreneur",
        description: "24+12 months. Bachelor's degree. The ₹25 Lakh Startup Funding Guarantee.",
        durationWeeks: 156,
        level: "12th pass, UG Bachelor's"
      },
      {
        id: "next-gen-business",
        name: "Bachelor's Degree in Next Gen Business",
        slug: "next-gen-business",
        description: "24+12 months. Bachelor's degree. 100% life-long placement support.",
        durationWeeks: 156,
        level: "12th pass, UG Bachelor's"
      }
    ],
    // Real testimonials sourced from LIT School's official prospectus.
    testimonials: [
      {
        id: nanoid(8),
        name: "Robinson Johnson",
        role: "Founder's Office, Discover Dollar",
        quote:
          "LIT was a transformative milestone, bringing my ideas to life & giving me a platform to showcase my abilities. Its hands-on approach gave invaluable insights into modern marketing & running an agency, from pitching to delivering projects.",
        audience: ["professional"],
        resultMetric: "Placed in Founder's Office",
        courseId: "creatorpreneur"
      },
      {
        id: nanoid(8),
        name: "Harsh Sathepatil",
        role: "Content Creator, WLDD",
        quote:
          "I joined LIT as an absolute beginner, with only one video edit ever to my name. I was skeptical at first, but LIT surprised me by helping me develop both skills and character. I ended up giving a 30-minute presentation by the end of the course.",
        audience: ["beginner", "student"],
        resultMetric: "17.7K+ followers as a creator",
        courseId: "creator-marketer"
      },
      {
        id: nanoid(8),
        name: "Divyansh Purohit",
        role: "Creative Strategist, Not Funny",
        quote:
          "Before LIT, I was a software engineer with no marketing skills and a fear of being on camera. LIT taught me marketing, content creation, and the metrics that matter. The challenges trained me to execute fast, helping me grow a startup to 25K+ downloads.",
        audience: ["professional", "beginner"],
        resultMetric: "Grew a startup to 25K+ downloads",
        courseId: "creatorpreneur"
      },
      {
        id: nanoid(8),
        name: "Paridhi Asija",
        role: "Marketing Associate, KSHM",
        quote:
          "Even after college, I had no clarity about my strengths and no solid answer to 'Why should we hire you?' At LIT, through practical, consistent work, I discovered my strengths and gained the clarity and confidence to stand out in interviews.",
        audience: ["student", "parent"],
        resultMetric: "Placed as Marketing Associate",
        courseId: "creator-marketer"
      },
      {
        id: nanoid(8),
        name: "Krutvik",
        role: "Founder's Office, KraftedX",
        quote:
          "I chose the Creator Marketer course at LIT, and it transformed my knowledge of marketing. I learned about content creation, funnel building, and reaching potential clients. The frameworks and mentor guidance were a game-changer.",
        audience: ["student"],
        resultMetric: "Founder's Office, KraftedX",
        courseId: "creator-marketer"
      },
      {
        id: nanoid(8),
        name: "Harsh Pardikar",
        role: "Social Media Associate, Median App",
        quote:
          "LIT was a pivotal point in my life. While education is vital, there were times when educators didn't care much about student growth. At LIT, people cared. I found a community that pushed me to grow, dream bigger, and believe in myself.",
        audience: ["parent", "student"],
        resultMetric: "Placed as Social Media Associate",
        courseId: "next-gen-business"
      }
    ],
    // Real EPIC / brand-challenge curriculum drawn from the prospectus (Scapia, GNC live challenges).
    curriculum: [
      {
        id: nanoid(8),
        courseId: "creator-marketer",
        title: "Learn Arena — Social Media Maverick EPIC",
        description: "Real industry briefs on moment marketing & trendjacking, taught directly by industry experts.",
        order: 1
      },
      {
        id: nanoid(8),
        courseId: "creator-marketer",
        title: "Innovate Arena — Live Brand Challenge with Scapia",
        description: "Strategize and execute a 4–5 reel content campaign with in-house mentors (12+ years experience).",
        order: 2
      },
      {
        id: nanoid(8),
        courseId: "creator-marketer",
        title: "Transform Arena — Pitch to the Brand",
        description: "Top teams won ₹50,000 in cash prizes and had their work featured on the brand's own Instagram.",
        order: 3
      },
      {
        id: nanoid(8),
        courseId: "creatorpreneur",
        title: "Learn Arena — Business Baron EPIC",
        description: "Theory on consumer behaviour, category positioning, and go-to-market, taught by industry-led mentors.",
        order: 1
      },
      {
        id: nanoid(8),
        courseId: "creatorpreneur",
        title: "Innovate Arena — Live Brand Challenge with GNC",
        description: "Transform a real product line into new concepts — approaching real customers and refining through founder feedback.",
        order: 2
      },
      {
        id: nanoid(8),
        courseId: "creatorpreneur",
        title: "Build & Earn — Paid Contracts",
        description: "Top student teams onboarded real accounts and secured paid contracts to manage the collaboration.",
        order: 3
      },
      {
        id: nanoid(8),
        courseId: "next-gen-business",
        title: "Program",
        description: "Master the full LIT curriculum through structured, hands-on learning built on the LIT Learning Methodology.",
        order: 1
      },
      {
        id: nanoid(8),
        courseId: "next-gen-business",
        title: "Gigs",
        description: "Apply your skills in the real world through gigs matched to your level, building your professional portfolio.",
        order: 2
      },
      {
        id: nanoid(8),
        courseId: "next-gen-business",
        title: "Case Studies",
        description: "Break down real-world brand, business, and creator cases to understand how strategies are executed in the market.",
        order: 3
      }
    ],
    faqs: [
      {
        id: nanoid(8),
        question: "Do I need prior experience to join?",
        answer:
          "No. Many LIT students join as absolute beginners with zero prior content or business experience — the first EPICs are built to take you from zero.",
        audience: ["beginner", "student", "parent"]
      },
      {
        id: nanoid(8),
        question: "Can this work if I'm already working full-time?",
        answer:
          "Creatorpreneur is built for builders — you form a founding team, work on live brand challenges, and can unlock the ₹25 Lakh Startup Funding Guarantee while transitioning out of your current role.",
        audience: ["professional"]
      },
      {
        id: nanoid(8),
        question: "What placement support is provided?",
        answer:
          "100% life-long placement support, backed by 500+ industry partnerships. Average CTC across LIT graduates is 8 LPA, with a highest of 13 LPA.",
        audience: ["student", "parent", "professional"]
      },
      {
        id: nanoid(8),
        question: "Is this a safe, long-term path?",
        answer:
          "LIT is India's first challenge-based learning school — a Bachelor's degree built on 50+ live industry briefs and real brand integrations instead of theory alone, backed by 100% life-long placement support.",
        audience: ["parent"]
      },
      {
        id: nanoid(8),
        question: "Is the guarantee a real promise?",
        answer:
          "It's not a blanket promise — it's a system. Job and funding guarantees unlock when you maintain 75%+ performance, 75%+ attendance, and deliver on real-world projects.",
        audience: ["student", "professional", "parent", "beginner"]
      }
    ],
    claims: [
      { id: nanoid(8), phrase: "100% placement", reason: "Unverifiable absolute placement statistic — LIT's real claim is conditional (75%+ performance/attendance) placement support, not a blanket guarantee.", suggestion: "life-long placement support" },
      { id: nanoid(8), phrase: "guaranteed salary", reason: "Cannot guarantee compensation outcomes for individual learners outside the named, conditional guarantee system.", suggestion: "strong earning potential" },
      { id: nanoid(8), phrase: "become a millionaire", reason: "Unsubstantiated financial outcome claim.", suggestion: "build a high-growth career" },
      { id: nanoid(8), phrase: "no effort required", reason: "Misleading — undersells the actual work needed to unlock LIT's guarantee system.", suggestion: "structured, guided effort" },
      { id: nanoid(8), phrase: "overnight success", reason: "Sets unrealistic expectations about timelines.", suggestion: "fast-tracked, structured learning" },
      { id: nanoid(8), phrase: "best in the world", reason: "Unverifiable superlative claim.", suggestion: "industry-recognized" },
      { id: nanoid(8), phrase: "everyone gets a job", reason: "Contradicts LIT's actual conditional guarantee system (75%+ performance/attendance to unlock).", suggestion: "our Job Guarantee system" }
    ]
  };
}

function ensureDb(): DbShape {
  const dir = path.dirname(DB_PATH);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  if (!fs.existsSync(DB_PATH)) {
    const initial = seed();
    fs.writeFileSync(DB_PATH, JSON.stringify(initial, null, 2));
    return initial;
  }
  const raw = fs.readFileSync(DB_PATH, "utf-8");
  try {
    return JSON.parse(raw) as DbShape;
  } catch {
    const initial = seed();
    fs.writeFileSync(DB_PATH, JSON.stringify(initial, null, 2));
    return initial;
  }
}

function save(data: DbShape) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
}

export const db = {
  read(): DbShape {
    return ensureDb();
  },
  write(data: DbShape) {
    save(data);
  },
  id(prefix?: string): string {
    return prefix ? `${prefix}_${nanoid(10)}` : nanoid(10);
  }
};

export type { DbShape };
