import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { db } from "@/lib/db";
import { getProgram } from "@/lib/programs";
import { PageRenderer } from "@/components/PageRenderer";

export const dynamic = "force-dynamic";

function findPage(slug: string) {
  const data = db.read();
  return data.landingPages.find((p) => p.slug === slug && p.status === "published");
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const page = findPage(params.slug);
  if (!page) return { title: "Page not found" };
  return {
    title: page.content.hero.headline,
    description: page.content.hero.subheadline
  };
}

export default function PublicLandingPage({ params }: { params: { slug: string } }) {
  const page = findPage(params.slug);
  if (!page) notFound();

  return <PageRenderer content={page.content} program={getProgram(page.programId)} landingPageId={page.id} />;
}
