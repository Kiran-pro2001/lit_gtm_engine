import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { generateCopy } from "@/lib/ai";
import { getProgram, AUDIENCE_LABELS } from "@/lib/programs";
import { validateContent } from "@/lib/brandValidator";
import type { Audience, LandingPage } from "@/lib/types";

const VALID_AUDIENCES: Audience[] = ["student", "professional", "parent", "beginner"];

function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 60);
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { adAnalysisId, programId, variantAudience, variantGeography, variantHook, variantLeadSource } = body;

  const data = db.read();
  const adAnalysis = data.adAnalyses.find((a) => a.id === adAnalysisId);
  if (!adAnalysis) {
    return NextResponse.json({ error: "Ad analysis not found" }, { status: 404 });
  }

  const program = getProgram(programId || adAnalysis.suggestedProgramId);
  const course = data.courses.find((c) => c.id === program.id) || data.courses[0];

  const audience: Audience = VALID_AUDIENCES.includes(variantAudience) ? variantAudience : adAnalysis.extracted.audience;
  const geography: string | undefined = (variantGeography || adAnalysis.geography || "").trim() || undefined;
  const hook: string | undefined = (variantHook || "").trim() || undefined;
  const leadSource: string | undefined = (variantLeadSource || adAnalysis.utm.source || "").trim() || undefined;

  const { content, usedAI } = await generateCopy(
    adAnalysis.extracted,
    program,
    {
      course,
      testimonials: data.testimonials.filter((t) => t.courseId === program.id),
      curriculum: data.curriculum.filter((m) => m.courseId === program.id),
      faqs: data.faqs
    },
    { audience, geography, objective: adAnalysis.objective, hook, leadSource }
  );

  const brandIssues = validateContent(content, data.claims);

  const variantLabel = [AUDIENCE_LABELS[audience], program.shortName, geography, leadSource]
    .filter(Boolean)
    .join(" · ");
  const baseSlug = slugify(`${audience}-${program.shortName}-${geography || ""}-${db.id().slice(0, 5)}`);

  const landingPage: LandingPage = {
    id: db.id("lp"),
    adAnalysisId,
    programId: program.id,
    variantAudience: audience,
    variantGeography: geography,
    variantHook: hook,
    variantLeadSource: leadSource,
    variantLabel,
    slug: baseSlug,
    status: "draft",
    content,
    brandIssues,
    createdAt: new Date().toISOString()
  };

  data.landingPages.push(landingPage);
  db.write(data);

  return NextResponse.json({ landingPage, usedAI });
}
