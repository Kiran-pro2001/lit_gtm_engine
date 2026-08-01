import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(req: NextRequest) {
  const adAnalysisId = req.nextUrl.searchParams.get("adAnalysisId");
  const data = db.read();
  const pages = data.landingPages
    .slice()
    .reverse()
    .filter((lp) => (adAnalysisId ? lp.adAnalysisId === adAnalysisId : true))
    .map((lp) => {
      const ad = data.adAnalyses.find((a) => a.id === lp.adAnalysisId);
      return { ...lp, adAnalysis: ad };
    });
  return NextResponse.json({ pages });
}
