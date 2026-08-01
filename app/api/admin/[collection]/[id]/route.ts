import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

const ALLOWED = ["testimonials", "curriculum", "faqs", "claims"] as const;
type Collection = (typeof ALLOWED)[number];

function isAllowed(c: string): c is Collection {
  return (ALLOWED as readonly string[]).includes(c);
}

export async function DELETE(_req: NextRequest, { params }: { params: { collection: string; id: string } }) {
  if (!isAllowed(params.collection)) return NextResponse.json({ error: "Unknown collection" }, { status: 400 });
  const data = db.read();
  const list = data[params.collection] as { id: string }[];
  data[params.collection] = list.filter((item) => item.id !== params.id) as never;
  db.write(data);
  return NextResponse.json({ ok: true });
}
