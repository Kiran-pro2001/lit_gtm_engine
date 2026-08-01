"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import clsx from "clsx";
import { Button } from "@/components/ui/Button";
import type { Program } from "@/lib/types";

export function GenerateForm({
  adAnalysisId,
  programs,
  suggestedProgramId
}: {
  adAnalysisId: string;
  programs: Program[];
  suggestedProgramId: string;
}) {
  const router = useRouter();
  const [programId, setProgramId] = useState(suggestedProgramId);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleGenerate() {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ adAnalysisId, programId })
      });
      if (!res.ok) throw new Error("Failed to generate landing page");
      const { landingPage } = await res.json();
      router.push(`/editor/${landingPage.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setLoading(false);
    }
  }

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-1">
        {programs.map((p, i) => {
          const selected = p.id === programId;
          const suggested = p.id === suggestedProgramId;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => setProgramId(p.id)}
              style={{
                animationDelay: `${i * 70}ms`,
                borderColor: selected ? p.accent : undefined,
                boxShadow: selected ? `0 0 0 1px ${p.accent}55, 0 8px 24px -8px ${p.accent}55` : undefined
              }}
              className={clsx(
                "relative animate-fade-in-up rounded-xl border-2 p-4 text-left transition-all duration-200 hover:-translate-y-0.5",
                selected ? "bg-white/[0.06]" : "border-white/10 bg-white/[0.02] hover:border-white/25 hover:bg-white/[0.04]"
              )}
            >
              {suggested && (
                <span
                  className="absolute -top-2 right-3 animate-pulse rounded-full px-2 py-0.5 text-[10px] font-semibold text-white"
                  style={{ backgroundColor: p.accent }}
                >
                  AI SUGGESTED
                </span>
              )}
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full" style={{ backgroundColor: p.accent }} />
                <h3 className="font-semibold text-white">{p.shortName}</h3>
                <span className="text-xs text-white/35">· {p.durationLabel}</span>
              </div>
              <p className="mt-1 text-xs text-white/50">{p.tagline}</p>
              <p className="mt-1 text-[11px] font-medium" style={{ color: p.accent }}>
                {p.guaranteeLabel}
              </p>
            </button>
          );
        })}
      </div>

      {error && <p className="text-sm text-lit-pink">{error}</p>}

      <Button size="lg" className="w-full" onClick={handleGenerate} disabled={loading}>
        {loading ? "Generating personalized copy..." : "Generate Landing Page →"}
      </Button>
    </div>
  );
}
