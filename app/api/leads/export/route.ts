import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getProgram } from "@/lib/programs";

function csvEscape(value: string) {
  if (/[",\n]/.test(value)) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

export async function GET() {
  const data = db.read();

  const header = [
    "name",
    "email",
    "phone",
    "createdAt",
    "campaign",
    "program",
    "variant",
    "audience",
    "geography",
    "hook",
    "leadSource",
    "platform",
    "utmSource",
    "utmMedium",
    "utmCampaign",
    "landingPageUrl"
  ];

  const rows = data.leads.map((lead) => {
    const lp = data.landingPages.find((p) => p.id === lead.landingPageId);
    const ad = lp ? data.adAnalyses.find((a) => a.id === lp.adAnalysisId) : undefined;
    const program = lp ? getProgram(lp.programId) : undefined;

    return [
      lead.name,
      lead.email,
      lead.phone,
      lead.createdAt,
      ad?.campaignName || "",
      program?.shortName || "",
      lp?.variantLabel || "",
      lp?.variantAudience || "",
      lp?.variantGeography || "",
      lp?.variantHook || "",
      lp?.variantLeadSource || "",
      ad?.platform || "",
      ad?.utm.source || "",
      ad?.utm.medium || "",
      ad?.utm.campaign || "",
      lp ? `/p/${lp.slug}` : ""
    ]
      .map((v) => csvEscape(String(v)))
      .join(",");
  });

  const csv = [header.join(","), ...rows].join("\n");

  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="lit-gtm-leads-${new Date().toISOString().slice(0, 10)}.csv"`
    }
  });
}
