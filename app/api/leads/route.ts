import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { landingPageId, name, email, phone } = body;

  if (!landingPageId || !name || !email || !phone) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }

  const data = db.read();
  data.leads.push({
    id: db.id("lead"),
    landingPageId,
    name,
    email,
    phone,
    createdAt: new Date().toISOString()
  });
  data.events.push({
    id: db.id("evt"),
    landingPageId,
    type: "form_submit",
    ts: new Date().toISOString()
  });
  db.write(data);

  return NextResponse.json({ ok: true });
}

export async function GET() {
  const data = db.read();
  return NextResponse.json({ leads: data.leads.slice().reverse() });
}
