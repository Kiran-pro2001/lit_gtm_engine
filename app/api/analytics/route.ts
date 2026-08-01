import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  const data = db.read();

  const rows = data.landingPages.map((lp) => {
    const events = data.events.filter((e) => e.landingPageId === lp.id);
    const views = events.filter((e) => e.type === "view").length;
    const scroll50 = events.filter((e) => e.type === "scroll_50").length;
    const scroll90 = events.filter((e) => e.type === "scroll_90").length;
    const ctaClicks = events.filter((e) => e.type === "cta_click").length;
    const leads = data.leads.filter((l) => l.landingPageId === lp.id).length;
    const ad = data.adAnalyses.find((a) => a.id === lp.adAnalysisId);

    const bounceRate = views > 0 ? Math.max(0, 1 - scroll50 / views) : 0;
    const conversionRate = views > 0 ? leads / views : 0;

    return {
      landingPageId: lp.id,
      slug: lp.slug,
      status: lp.status,
      programId: lp.programId,
      variantLabel: lp.variantLabel,
      variantAudience: lp.variantAudience,
      variantGeography: lp.variantGeography,
      campaignName: ad?.campaignName || "Unknown",
      platform: ad?.platform || "unknown",
      hook: ad?.extracted.hook || "",
      audience: ad?.extracted.audience || "unknown",
      views,
      scroll50,
      scroll90,
      ctaClicks,
      leads,
      bounceRate,
      conversionRate
    };
  });

  const totals = rows.reduce(
    (acc, r) => {
      acc.views += r.views;
      acc.leads += r.leads;
      acc.ctaClicks += r.ctaClicks;
      return acc;
    },
    { views: 0, leads: 0, ctaClicks: 0 }
  );

  return NextResponse.json({ rows, totals });
}
