"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import clsx from "clsx";
import { Button } from "@/components/ui/Button";
import { Input, Label, Textarea } from "@/components/ui/Field";
import { AUDIENCE_LABELS } from "@/lib/programs";
import type { Audience, Program } from "@/lib/types";

const ALL_AUDIENCES: Audience[] = ["student", "professional", "parent", "beginner"];
const MAX_COMBOS = 24;

function splitList(value: string, separator: RegExp) {
  return value
    .split(separator)
    .map((v) => v.trim())
    .filter(Boolean);
}

export function VariantGenerator({
  adAnalysisId,
  programs,
  suggestedProgramId,
  defaultAudience,
  defaultGeography,
  defaultLeadSource
}: {
  adAnalysisId: string;
  programs: Program[];
  suggestedProgramId: string;
  defaultAudience: Audience;
  defaultGeography?: string;
  defaultLeadSource?: string;
}) {
  const router = useRouter();
  const [programId, setProgramId] = useState(suggestedProgramId);
  const [audiences, setAudiences] = useState<Audience[]>([defaultAudience]);
  const [geographyInput, setGeographyInput] = useState(defaultGeography || "");
  const [hookInput, setHookInput] = useState("");
  const [leadSourceInput, setLeadSourceInput] = useState(defaultLeadSource || "");
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState({ done: 0, total: 0 });
  const [error, setError] = useState("");
  const [results, setResults] = useState<{ id: string; label: string }[]>([]);

  function toggleAudience(a: Audience) {
    setAudiences((prev) => (prev.includes(a) ? prev.filter((x) => x !== a) : [...prev, a]));
  }

  const geographies = splitList(geographyInput, /,/);
  const hooks = splitList(hookInput, /\n/);
  const leadSources = splitList(leadSourceInput, /,/);

  const comboCount =
    (audiences.length || 0) *
    Math.max(geographies.length, 1) *
    Math.max(hooks.length, 1) *
    Math.max(leadSources.length, 1);

  async function handleGenerate() {
    if (audiences.length === 0) {
      setError("Pick at least one audience segment.");
      return;
    }
    if (comboCount > MAX_COMBOS) {
      setError(`That's ${comboCount} combinations — narrow your selection to ${MAX_COMBOS} or fewer per batch.`);
      return;
    }
    setError("");
    setResults([]);

    const geoList = geographies.length > 0 ? geographies : [undefined];
    const hookList = hooks.length > 0 ? hooks : [undefined];
    const sourceList = leadSources.length > 0 ? leadSources : [undefined];

    const combos: { audience: Audience; geography?: string; hook?: string; leadSource?: string }[] = [];
    for (const a of audiences) {
      for (const g of geoList) {
        for (const h of hookList) {
          for (const s of sourceList) {
            combos.push({ audience: a, geography: g, hook: h, leadSource: s });
          }
        }
      }
    }

    setLoading(true);
    setProgress({ done: 0, total: combos.length });
    const created: { id: string; label: string }[] = [];

    for (const combo of combos) {
      try {
        const res = await fetch("/api/generate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            adAnalysisId,
            programId,
            variantAudience: combo.audience,
            variantGeography: combo.geography,
            variantHook: combo.hook,
            variantLeadSource: combo.leadSource
          })
        });
        if (res.ok) {
          const { landingPage } = await res.json();
          created.push({ id: landingPage.id, label: landingPage.variantLabel });
        }
      } catch {
        // continue generating remaining variants even if one fails
      }
      setProgress((p) => ({ ...p, done: p.done + 1 }));
    }

    setResults(created);
    setLoading(false);
    router.refresh();
  }

  return (
    <div className="space-y-4">
      <div>
        <Label>Program (programme interest)</Label>
        <div className="flex flex-wrap gap-2">
          {programs.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setProgramId(p.id)}
              className={clsx(
                "rounded-full border px-3 py-1.5 text-xs font-medium transition-all duration-200",
                programId === p.id ? "text-white" : "border-white/15 bg-white/[0.02] text-white/50 hover:border-white/25"
              )}
              style={programId === p.id ? { borderColor: p.accent, backgroundColor: `${p.accent}20`, color: p.accent } : undefined}
            >
              {p.shortName}
            </button>
          ))}
        </div>
      </div>

      <div>
        <Label>Audience Segments (age / education level / parent-vs-student / career goal)</Label>
        <div className="flex flex-wrap gap-2">
          {ALL_AUDIENCES.map((a) => (
            <button
              key={a}
              type="button"
              onClick={() => toggleAudience(a)}
              className={clsx(
                "rounded-full border px-3 py-1.5 text-xs font-medium transition-all duration-200",
                audiences.includes(a)
                  ? "border-lit-pink/50 bg-lit-pink/15 text-lit-pink"
                  : "border-white/15 bg-white/[0.02] text-white/50 hover:border-white/25"
              )}
            >
              {AUDIENCE_LABELS[a]}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label>Geography (comma-separated, optional)</Label>
          <Input value={geographyInput} onChange={(e) => setGeographyInput(e.target.value)} placeholder="Bangalore, Mumbai, Tier 2 Cities" />
        </div>
        <div>
          <Label>Lead Source (comma-separated, optional)</Label>
          <Input
            value={leadSourceInput}
            onChange={(e) => setLeadSourceInput(e.target.value)}
            placeholder="meta, google, organic, referral"
          />
        </div>
      </div>

      <div>
        <Label>Alternate Hooks (one per line, optional — re-angles the headline)</Label>
        <Textarea
          rows={2}
          value={hookInput}
          onChange={(e) => setHookInput(e.target.value)}
          placeholder={"Become an AI-powered marketer in 12 months\nLand your first brand deal before you graduate"}
        />
      </div>

      <p className={clsx("text-xs", comboCount > MAX_COMBOS ? "text-lit-pink" : "text-white/35")}>
        Will generate{" "}
        <span className="font-semibold text-white/60">
          {audiences.length} audience × {Math.max(geographies.length, 1)} geo × {Math.max(hooks.length, 1)} hook ×{" "}
          {Math.max(leadSources.length, 1)} source = {comboCount}
        </span>{" "}
        page variant(s), each brand-checked automatically. Max {MAX_COMBOS} per batch.
      </p>

      {error && <p className="text-sm text-lit-pink">{error}</p>}

      <Button className="w-full" onClick={handleGenerate} disabled={loading}>
        {loading ? `Generating ${progress.done}/${progress.total}...` : "Generate Variants →"}
      </Button>

      {results.length > 0 && (
        <div className="animate-fade-in-up space-y-1.5 rounded-lg border border-lit-green/25 bg-lit-green/[0.06] p-3">
          <p className="text-xs font-semibold text-lit-green">✓ {results.length} variant(s) created</p>
          {results.map((r) => (
            <a
              key={r.id}
              href={`/editor/${r.id}`}
              className="block text-xs text-white/60 underline decoration-white/20 underline-offset-2 hover:text-white"
            >
              {r.label} → open in editor
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
