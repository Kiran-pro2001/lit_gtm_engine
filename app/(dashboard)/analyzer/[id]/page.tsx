import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { AUDIENCE_LABELS, PROGRAMS, getProgram } from "@/lib/programs";
import { GenerateForm } from "@/components/GenerateForm";
import { VariantGenerator } from "@/components/VariantGenerator";
import { CAMPAIGN_OBJECTIVES } from "@/lib/types";

export const dynamic = "force-dynamic";

export default function AnalysisPage({ params }: { params: { id: string } }) {
  const data = db.read();
  const analysis = data.adAnalyses.find((a) => a.id === params.id);
  if (!analysis) notFound();

  const { extracted } = analysis;
  const objectiveLabel = CAMPAIGN_OBJECTIVES.find((o) => o.id === analysis.objective)?.label ?? analysis.objective;

  const variants = data.landingPages
    .filter((lp) => lp.adAnalysisId === analysis.id)
    .slice()
    .reverse()
    .map((lp) => {
      const events = data.events.filter((e) => e.landingPageId === lp.id);
      const views = events.filter((e) => e.type === "view").length;
      const leads = data.leads.filter((l) => l.landingPageId === lp.id).length;
      return { lp, views, leads, program: getProgram(lp.programId) };
    });

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div className="animate-fade-in-up">
        <Badge tone="brand">Step 2 of 3 · Intent Extracted</Badge>
        <h1 className="mt-2.5 text-2xl font-medium tracking-tight text-white">{analysis.campaignName}</h1>
        <p className="text-sm text-white/40">
          {analysis.platform} · utm_source={analysis.utm.source} · utm_campaign={analysis.utm.campaign}
        </p>
      </div>

      <Card className="animate-fade-in-up animate-delay-75">
        <CardHeader>
          <h2 className="font-semibold text-white">Original Ad</h2>
        </CardHeader>
        <CardBody className="space-y-3">
          {analysis.creativeUrl && (
            <div className="overflow-hidden rounded-lg border border-white/15 bg-black">
              {analysis.creativeType === "video" ? (
                <video src={analysis.creativeUrl} controls className="max-h-80 w-full object-contain" />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={analysis.creativeUrl} alt="Ad creative" className="max-h-80 w-full object-contain" />
              )}
            </div>
          )}
          <p className="text-sm italic text-white/60">&ldquo;{analysis.adCopy}&rdquo;</p>
          <div className="flex flex-wrap gap-1.5 pt-1">
            <Badge>{objectiveLabel}</Badge>
            {analysis.geography && <Badge>{analysis.geography}</Badge>}
            <Badge>{analysis.utm.source}</Badge>
          </div>
        </CardBody>
      </Card>

      <Card className="animate-fade-in-up animate-delay-150">
        <CardHeader>
          <h2 className="font-semibold text-white">Extracted Intent</h2>
        </CardHeader>
        <CardBody>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Audience" value={AUDIENCE_LABELS[extracted.audience]} />
            <Field label="Funnel Stage" value={extracted.stage} />
            <Field label="Pain Point" value={extracted.painPoint} />
            <Field label="Promise" value={extracted.promise} />
            <Field label="Hook" value={extracted.hook} />
            <Field label="Likely Program" value={extracted.programHint} />
          </div>
          <div className="mt-5 flex items-center gap-2.5">
            <span className="text-xs font-medium text-white/40">AI confidence</span>
            <div className="h-1.5 flex-1 max-w-[200px] overflow-hidden rounded-full bg-white/10">
              <div
                className="h-1.5 rounded-full bg-gradient-to-r from-lit-orange via-lit-pink to-brand-500 transition-[width] duration-700 ease-out"
                style={{ width: `${Math.round(extracted.confidence * 100)}%` }}
              />
            </div>
            <span className="text-xs font-medium text-white/70">{Math.round(extracted.confidence * 100)}%</span>
          </div>
        </CardBody>
      </Card>

      <Card className="animate-fade-in-up animate-delay-225">
        <CardHeader>
          <h2 className="font-semibold text-white">Quick Generate</h2>
          <p className="mt-1 text-xs text-white/40">
            One page, using this ad&rsquo;s own detected audience. The layout and brand system are fixed — only content is personalized.
          </p>
        </CardHeader>
        <CardBody>
          <GenerateForm adAnalysisId={analysis.id} programs={PROGRAMS} suggestedProgramId={analysis.suggestedProgramId} />
        </CardBody>
      </Card>

      <Card className="animate-fade-in-up animate-delay-300">
        <CardHeader>
          <h2 className="font-semibold text-white">Generate Variants</h2>
          <p className="mt-1 text-xs text-white/40">
            Bulk-generate by audience × geography × hook × lead source. Every variant is brand-checked automatically before it can publish.
          </p>
        </CardHeader>
        <CardBody>
          <VariantGenerator
            adAnalysisId={analysis.id}
            programs={PROGRAMS}
            suggestedProgramId={analysis.suggestedProgramId}
            defaultAudience={extracted.audience}
            defaultGeography={analysis.geography}
            defaultLeadSource={analysis.utm.source}
          />
        </CardBody>
      </Card>

      {variants.length > 0 && (
        <Card className="animate-fade-in-up">
          <CardHeader>
            <h2 className="font-semibold text-white">
              Pages for this Ad <span className="text-white/35">· ad → hook → audience → page</span>
            </h2>
          </CardHeader>
          <CardBody className="space-y-2">
            {variants.map(({ lp, views, leads, program }) => (
              <div
                key={lp.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-white/10 p-3 transition-colors hover:border-white/20"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: program.accent }} />
                    <p className="text-sm font-medium text-white/90">{lp.variantLabel}</p>
                    <Badge tone={lp.status === "published" ? "success" : "default"}>{lp.status}</Badge>
                  </div>
                  <p className="mt-0.5 text-xs text-white/35">
                    {views} views · {leads} leads
                    {lp.variantHook && <span className="italic"> · hook: &ldquo;{lp.variantHook}&rdquo;</span>}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Link href={`/editor/${lp.id}`}>
                    <Button size="sm" variant="secondary">
                      Edit
                    </Button>
                  </Link>
                  {lp.status === "published" && (
                    <Link href={`/p/${lp.slug}`} target="_blank">
                      <Button size="sm" variant="ghost">
                        View ↗
                      </Button>
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </CardBody>
        </Card>
      )}
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs font-medium uppercase tracking-wide text-white/35">{label}</p>
      <p className="mt-0.5 text-sm font-medium text-white/90">{value}</p>
    </div>
  );
}
