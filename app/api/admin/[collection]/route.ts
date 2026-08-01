import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

const ALLOWED = ["testimonials", "curriculum", "faqs", "claims"] as const;
type Collection = (typeof ALLOWED)[number];

function isAllowed(c: string): c is Collection {
  return (ALLOWED as readonly string[]).includes(c);
}

export async function GET(_req: NextRequest, { params }: { params: { collection: string } }) {
  if (!isAllowed(params.collection)) return NextResponse.json({ error: "Unknown collection" }, { status: 400 });
  const data = db.read();
  return NextResponse.json({ items: data[params.collection] });
}

export async function POST(req: NextRequest, { params }: { params: { collection: string } }) {
  if (!isAllowed(params.collection)) return NextResponse.json({ error: "Unknown collection" }, { status: 400 });
  const body = await req.json();
  const data = db.read();
  const prefix = params.collection.slice(0, 4);
  const item = { id: db.id(prefix), ...body };
  (data[params.collection] as unknown[]).push(item);
  db.write(data);
  return NextResponse.json({ item });
}
