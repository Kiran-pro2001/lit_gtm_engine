import { db } from "@/lib/db";
import { Card, CardBody } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { getProgram } from "@/lib/programs";

export const dynamic = "force-dynamic";

function pct(n: number) {
  return `${(n * 100).toFixed(1)}%`;
}

export default function AnalyticsPage() {
  const data = db.read();

  const rows = data.landingPages.map((lp) => {
    const events = data.events.filter((e) => e.landingPageId === lp.id);
    const views = events.filter((e) => e.type === "view").length;
    const scroll50 = events.filter((e) => e.type === "scroll_50").length;
    const ctaClicks = events.filter((e) => e.type === "cta_click").length;
    const leads = data.leads.filter((l) => l.landingPageId === lp.id).length;
    const ad = data.adAnalyses.find((a) => a.id === lp.adAnalysisId);
    const bounceRate = views > 0 ? Math.max(0, 1 - scroll50 / views) : 0;
    const conversionRate = views > 0 ? leads / views : 0;
    return { lp, ad, views, scroll50, ctaClicks, leads, bounceRate, conversionRate };
  });

  const totals = rows.reduce(
    (acc, r) => {
      acc.views += r.views;
      acc.leads += r.leads;
      acc.ctaClicks += r.ctaClicks;
      return acc;
    },
    { views: 0, leads: 0, ctaClicks: 0 }
  );

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-lit-pink">Performance</p>
          <h1 className="mt-1.5 text-3xl font-medium tracking-tight text-white">
            Analytics <span className="font-serif italic text-lit-orange">Dashboard</span>
          </h1>
          <p className="mt-2 text-sm text-white/45">
            Performance for every ad → hook → audience → page combination.
          </p>
        </div>
        <a href="/api/leads/export">
          <Button variant="secondary" size="sm">
            Export Leads CSV ↓
          </Button>
        </a>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-4">
        <Stat label="Total Views" value={totals.views} delay="" />
        <Stat label="CTA Clicks" value={totals.ctaClicks} delay="animate-delay-75" />
        <Stat label="Leads" value={totals.leads} delay="animate-delay-150" />
        <Stat
          label="Overall Conversion"
          value={totals.views > 0 ? pct(totals.leads / totals.views) : "—"}
          delay="animate-delay-225"
          accent
        />
      </div>

      <Card className="mt-6 animate-fade-in-up overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-white/[0.03] text-left text-xs uppercase tracking-wide text-white/40">
              <tr>
                <th className="px-4 py-3">Campaign</th>
                <th className="px-4 py-3">Hook</th>
                <th className="px-4 py-3">Variant (Audience · Program · Geo)</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Views</th>
                <th className="px-4 py-3 text-right">CTA Clicks</th>
                <th className="px-4 py-3 text-right">Leads</th>
                <th className="px-4 py-3 text-right">Bounce Rate</th>
                <th className="px-4 py-3 text-right">Conversion</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(({ lp, ad, views, ctaClicks, leads, bounceRate, conversionRate }) => {
                const program = getProgram(lp.programId);
                return (
                  <tr key={lp.id} className="border-t border-white/10 transition-colors hover:bg-white/[0.03]">
                    <td className="px-4 py-3 font-medium text-white/90">{ad?.campaignName || "Unknown"}</td>
                    <td className="max-w-[220px] truncate px-4 py-3 text-white/45" title={ad?.extracted.hook}>
                      {ad?.extracted.hook || "—"}
                    </td>
                    <td className="px-4 py-3 text-white/55">
                      <span className="flex items-center gap-1.5">
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: program.accent }} />
                        {lp.variantLabel}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <Badge tone={lp.status === "published" ? "success" : "default"}>{lp.status}</Badge>
                    </td>
                    <td className="px-4 py-3 text-right text-white/70">{views}</td>
                    <td className="px-4 py-3 text-right text-white/70">{ctaClicks}</td>
                    <td className="px-4 py-3 text-right font-semibold text-white">{leads}</td>
                    <td className="px-4 py-3 text-right text-white/70">{views > 0 ? pct(bounceRate) : "—"}</td>
                    <td className="px-4 py-3 text-right font-semibold text-lit-green">
                      {views > 0 ? pct(conversionRate) : "—"}
                    </td>
                  </tr>
                );
              })}
              {rows.length === 0 && (
                <tr>
                  <td colSpan={9} className="px-4 py-10 text-center text-white/30">
                    No landing pages published yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

function Stat({ label, value, delay, accent }: { label: string; value: number | string; delay: string; accent?: boolean }) {
  return (
    <Card className={`animate-fade-in-up ${delay}`}>
      <CardBody>
        <p className="text-xs font-medium uppercase tracking-wide text-white/40">{label}</p>
        <p className={`mt-1 text-2xl font-medium ${accent ? "text-lit-green" : "text-white"}`}>{value}</p>
      </CardBody>
    </Card>
  );
}
