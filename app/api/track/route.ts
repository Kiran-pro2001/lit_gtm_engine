import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import type { EventType } from "@/lib/types";

const VALID_TYPES: EventType[] = ["view", "scroll_50", "scroll_90", "cta_click", "form_submit"];

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { landingPageId, type, meta } = body;

  if (!landingPageId || !VALID_TYPES.includes(type)) {
    return NextResponse.json({ error: "Invalid event" }, { status: 400 });
  }

  const data = db.read();
  data.events.push({
    id: db.id("evt"),
    landingPageId,
    type,
    ts: new Date().toISOString(),
    meta: meta || undefined
  });
  db.write(data);

  return NextResponse.json({ ok: true });
}
