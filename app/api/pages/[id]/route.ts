import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  const data = db.read();
  const page = data.landingPages.find((p) => p.id === params.id);
  if (!page) return NextResponse.json({ error: "Not found" }, { status: 404 });
  const ad = data.adAnalyses.find((a) => a.id === page.adAnalysisId);
  return NextResponse.json({ page: { ...page, adAnalysis: ad } });
}

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  const body = await req.json();
  const data = db.read();
  const idx = data.landingPages.findIndex((p) => p.id === params.id);
  if (idx === -1) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const page = data.landingPages[idx];
  if (body.content) page.content = body.content;
  if (body.brandIssues) page.brandIssues = body.brandIssues;
  if (body.status === "published" && page.status !== "published") {
    page.status = "published";
    page.publishedAt = new Date().toISOString();
  }
  if (body.slug && typeof body.slug === "string") {
    const taken = data.landingPages.some((p) => p.slug === body.slug && p.id !== page.id);
    if (!taken) page.slug = body.slug;
  }

  data.landingPages[idx] = page;
  db.write(data);
  return NextResponse.json({ page });
}

export async function DELETE(_req: NextRequest, { params }: { params: { id: string } }) {
  const data = db.read();
  data.landingPages = data.landingPages.filter((p) => p.id !== params.id);
  db.write(data);
  return NextResponse.json({ ok: true });
}
