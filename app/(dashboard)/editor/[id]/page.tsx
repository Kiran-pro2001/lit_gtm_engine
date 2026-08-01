import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { Editor } from "@/components/Editor";

export const dynamic = "force-dynamic";

export default function EditorPage({ params }: { params: { id: string } }) {
  const data = db.read();
  const page = data.landingPages.find((p) => p.id === params.id);
  if (!page) notFound();

  return (
    <div>
      <p className="animate-fade-in-up text-xs font-semibold uppercase tracking-widest text-lit-pink">Step 3 of 3</p>
      <h1 className="mb-5 mt-1.5 animate-fade-in-up text-3xl font-medium tracking-tight text-white">
        Landing Page <span className="font-serif italic text-lit-orange">Editor</span>
      </h1>
      <Editor page={page} />
    </div>
  );
}
