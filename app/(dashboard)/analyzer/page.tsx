"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input, Label, Select, Textarea } from "@/components/ui/Field";
import { CAMPAIGN_OBJECTIVES, type CampaignObjective } from "@/lib/types";

const SAMPLES = [
  {
    label: "Creatorpreneur — \"50 Students, 50 Brand Projects\"",
    campaignName: "Creatorpreneur Launchpad",
    platform: "Meta",
    adCopy:
      "50 students. 50 brand projects. 1 Year. This isn't a Course, it's a Launchpad. See the proof → Apply Now!",
    creativeUrl: "/uploads/sample-creatorpreneur-launchpad.png",
    creativeType: "image" as const,
    objective: "enrollment" as CampaignObjective,
    geography: "Bangalore"
  },
  {
    label: "Next Gen Business — \"A BBA Teaches Business\"",
    campaignName: "Next Gen Business vs BBA",
    platform: "Meta",
    adCopy:
      "A BBA teaches business. LIT makes you do it. Real brands, real projects, real pressure. 3 years. Apply to LIT →",
    creativeUrl: "/uploads/sample-next-gen-business-bba.png",
    creativeType: "image" as const,
    objective: "applications" as CampaignObjective,
    geography: "Mumbai"
  },
  {
    label: "Creator Marketer — campus placement push",
    campaignName: "Campus Placement Push",
    platform: "YouTube",
    adCopy:
      "Still worried about placement season? Skip the theory. Work live brand challenges with real companies and walk into interviews with proof, not just a resume. Apply now.",
    creativeUrl: "",
    creativeType: "image" as const,
    objective: "lead-gen" as CampaignObjective,
    geography: ""
  },
  {
    label: "Creator Marketer — absolute beginner",
    campaignName: "Zero to Creator",
    platform: "Instagram",
    adCopy:
      "Never edited a video in your life? Neither had our student Harsh — now he's a working content creator. No prior experience needed. See the proof.",
    creativeUrl: "",
    creativeType: "image" as const,
    objective: "awareness" as CampaignObjective,
    geography: ""
  }
];

export default function AnalyzerPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState<{
    campaignName: string;
    platform: string;
    adCopy: string;
    creativeUrl: string;
    creativeType: "image" | "video" | "";
    objective: CampaignObjective;
    geography: string;
    utmSource: string;
    utmMedium: string;
    utmCampaign: string;
    utmContent: string;
  }>({
    campaignName: "",
    platform: "Meta",
    adCopy: "",
    creativeUrl: "",
    creativeType: "",
    objective: "lead-gen",
    geography: "",
    utmSource: "meta",
    utmMedium: "cpc",
    utmCampaign: "",
    utmContent: ""
  });

  function loadSample(sample: (typeof SAMPLES)[number]) {
    setForm((f) => ({
      ...f,
      campaignName: sample.campaignName,
      platform: sample.platform,
      adCopy: sample.adCopy,
      creativeUrl: sample.creativeUrl,
      creativeType: sample.creativeUrl ? sample.creativeType : "",
      objective: sample.objective,
      geography: sample.geography,
      utmCampaign: sample.campaignName.toLowerCase().replace(/\s+/g, "-")
    }));
  }

  async function handleFileUpload(file: File) {
    setUploading(true);
    setError("");
    try {
      const body = new FormData();
      body.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Upload failed");
      }
      const { url, type } = await res.json();
      setForm((f) => ({ ...f, creativeUrl: url, creativeType: type }));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          campaignName: form.campaignName || "Untitled Campaign",
          platform: form.platform,
          adCopy: form.adCopy,
          creativeUrl: form.creativeUrl || undefined,
          creativeType: form.creativeType || undefined,
          objective: form.objective,
          geography: form.geography || undefined,
          utm: {
            source: form.utmSource,
            medium: form.utmMedium,
            campaign: form.utmCampaign || form.campaignName,
            content: form.utmContent || undefined
          }
        })
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Failed to analyze ad");
      }
      const { analysis } = await res.json();
      router.push(`/analyzer/${analysis.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-2xl">
      <p className="text-xs font-semibold uppercase tracking-widest text-lit-pink">Step 1 of 3</p>
      <h1 className="mt-1.5 text-3xl font-medium tracking-tight text-white">
        Ad Understanding <span className="font-serif italic text-lit-orange">Engine</span>
      </h1>
      <p className="mt-2 text-sm text-white/45">
        Paste the ad copy, attach the creative, and add metadata. The AI extracts audience, pain point, promise, and which LIT program this ad is selling.
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        {SAMPLES.map((s, i) => (
          <button
            key={s.label}
            type="button"
            onClick={() => loadSample(s)}
            style={{ animationDelay: `${i * 60}ms` }}
            className="animate-fade-in-up rounded-full border border-white/15 bg-white/[0.03] px-3.5 py-1.5 text-xs font-medium text-white/60 transition-all duration-200 hover:-translate-y-0.5 hover:border-lit-pink/40 hover:bg-lit-pink/10 hover:text-white"
          >
            Try: {s.label}
          </button>
        ))}
      </div>

      <Card className="mt-4 animate-fade-in-up animate-delay-150">
        <CardHeader>
          <h2 className="font-semibold text-white">Ad Details</h2>
        </CardHeader>
        <CardBody>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label>Campaign Name</Label>
                <Input
                  required
                  value={form.campaignName}
                  onChange={(e) => setForm({ ...form, campaignName: e.target.value })}
                  placeholder="e.g. Creatorpreneur Launchpad"
                />
              </div>
              <div>
                <Label>Platform</Label>
                <Select value={form.platform} onChange={(e) => setForm({ ...form, platform: e.target.value })}>
                  <option>Meta</option>
                  <option>Google</option>
                  <option>LinkedIn</option>
                  <option>YouTube</option>
                  <option>Instagram</option>
                  <option>Other</option>
                </Select>
              </div>
            </div>

            <div>
              <Label>Ad Copy</Label>
              <Textarea
                required
                rows={5}
                value={form.adCopy}
                onChange={(e) => setForm({ ...form, adCopy: e.target.value })}
                placeholder="Paste the exact ad copy / hook / body text here..."
              />
            </div>

            <div>
              <Label>Ad Creative (image or video)</Label>
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp,image/gif,video/mp4,video/quicktime"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) handleFileUpload(file);
                }}
                className="block w-full text-sm text-white/50 file:mr-3 file:cursor-pointer file:rounded-lg file:border-0 file:bg-white/10 file:px-3 file:py-2 file:text-sm file:font-medium file:text-white file:transition-colors hover:file:bg-lit-pink/20"
              />
              {uploading && (
                <p className="mt-1.5 flex items-center gap-1.5 text-xs text-white/40">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-lit-pink" />
                  Uploading...
                </p>
              )}
              {form.creativeUrl && !uploading && (
                <div className="mt-2 animate-fade-in overflow-hidden rounded-lg border border-white/15 bg-black">
                  {form.creativeType === "video" ? (
                    <video src={form.creativeUrl} controls className="max-h-64 w-full object-contain" />
                  ) : (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={form.creativeUrl} alt="Ad creative preview" className="max-h-64 w-full object-contain" />
                  )}
                </div>
              )}
              {form.creativeType === "image" && (
                <p className="mt-1 text-xs text-white/30">
                  If an OpenAI key is configured, the image is analyzed directly (vision) alongside the ad copy.
                </p>
              )}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label>Campaign Objective</Label>
                <Select
                  value={form.objective}
                  onChange={(e) => setForm({ ...form, objective: e.target.value as CampaignObjective })}
                >
                  {CAMPAIGN_OBJECTIVES.map((o) => (
                    <option key={o.id} value={o.id}>
                      {o.label}
                    </option>
                  ))}
                </Select>
              </div>
              <div>
                <Label>Geography (optional)</Label>
                <Input
                  value={form.geography}
                  onChange={(e) => setForm({ ...form, geography: e.target.value })}
                  placeholder="e.g. Bangalore, Tier 2 cities"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <Label>UTM Source</Label>
                <Input value={form.utmSource} onChange={(e) => setForm({ ...form, utmSource: e.target.value })} />
              </div>
              <div>
                <Label>UTM Medium</Label>
                <Input value={form.utmMedium} onChange={(e) => setForm({ ...form, utmMedium: e.target.value })} />
              </div>
              <div>
                <Label>UTM Campaign</Label>
                <Input value={form.utmCampaign} onChange={(e) => setForm({ ...form, utmCampaign: e.target.value })} />
              </div>
            </div>

            {error && <p className="text-sm text-lit-pink">{error}</p>}

            <Button type="submit" size="lg" disabled={loading || uploading} className="w-full">
              {loading ? "Analyzing..." : "Analyze Ad →"}
            </Button>
          </form>
        </CardBody>
      </Card>
    </div>
  );
}
