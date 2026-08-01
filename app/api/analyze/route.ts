import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { analyzeAd } from "@/lib/ai";
import { detectProgram } from "@/lib/programs";
import type { AdAnalysis, CampaignObjective, CreativeType } from "@/lib/types";

const VALID_OBJECTIVES: CampaignObjective[] = ["lead-gen", "applications", "awareness", "enrollment"];

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { campaignName, platform, adCopy, creativeUrl, creativeType, objective, geography, utm } = body;

  if (!adCopy || typeof adCopy !== "string" || !adCopy.trim()) {
    return NextResponse.json({ error: "adCopy is required" }, { status: 400 });
  }

  const resolvedObjective: CampaignObjective = VALID_OBJECTIVES.includes(objective) ? objective : "lead-gen";

  const extracted = await analyzeAd({
    adCopy,
    platform: platform || "unknown",
    creativeUrl,
    creativeType: creativeType as CreativeType | undefined,
    objective: resolvedObjective,
    geography: geography || undefined
  });
  const suggestedProgramId = extracted.programHint || detectProgram(adCopy, extracted.audience);

  const data = db.read();
  const analysis: AdAnalysis = {
    id: db.id("ad"),
    campaignName: campaignName || "Untitled Campaign",
    platform: platform || "unknown",
    adCopy,
    creativeUrl: creativeUrl || undefined,
    creativeType: creativeUrl ? (creativeType as CreativeType | undefined) : undefined,
    objective: resolvedObjective,
    geography: geography || undefined,
    utm: {
      source: utm?.source || "unknown",
      medium: utm?.medium || "cpc",
      campaign: utm?.campaign || "untitled",
      content: utm?.content || undefined
    },
    extracted,
    suggestedProgramId,
    createdAt: new Date().toISOString()
  };
  data.adAnalyses.push(analysis);
  db.write(data);

  return NextResponse.json({ analysis });
}

export async function GET() {
  const data = db.read();
  return NextResponse.json({ analyses: data.adAnalyses.slice().reverse() });
}
