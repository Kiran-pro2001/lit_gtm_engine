import Link from "next/link";
import { db } from "@/lib/db";
import { Card, CardBody } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { getProgram } from "@/lib/programs";

export const dynamic = "force-dynamic";

export default function DashboardPage() {
  const data = db.read();
  const pages = data.landingPages.slice().reverse();
  const published = pages.filter((p) => p.status === "published").length;
  const totalLeads = data.leads.length;
  const totalViews = data.events.filter((e) => e.type === "view").length;

  return (
    <div className="space-y-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-lit-pink">Campaign Library</p>
          <h1 className="mt-1.5 text-3xl font-medium tracking-tight text-white">
            Every ad, its own <span className="font-serif italic text-lit-orange">page</span>.
          </h1>
          <p className="mt-2 max-w-xl text-sm text-white/45">
            Ad → Intent Analysis → Program Selection → Personalized Page → Brand Validation → Publish → Analytics
          </p>
        </div>
        <Link href="/analyzer">
          <Button size="lg">+ New Ad → Landing Page</Button>
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-4">
        <Stat label="Landing Pages" value={pages.length} delay="" />
        <Stat label="Published" value={published} delay="animate-delay-75" />
        <Stat label="Total Views" value={totalViews} delay="animate-delay-150" />
        <Stat label="Leads Captured" value={totalLeads} accent delay="animate-delay-225" />
      </div>

      <div>
        <h2 className="mb-4 text-sm font-semibold uppercase tracking-widest text-white/35">Recent Landing Pages</h2>
        {pages.length === 0 ? (
          <Card>
            <CardBody className="py-16 text-center">
              <p className="text-sm text-white/45">No landing pages yet. Start by analyzing an ad.</p>
              <div className="mt-5">
                <Link href="/analyzer">
                  <Button>Analyze Your First Ad</Button>
                </Link>
              </div>
            </CardBody>
          </Card>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {pages.map((p, i) => {
              const ad = data.adAnalyses.find((a) => a.id === p.adAnalysisId);
              const program = getProgram(p.programId);
              return (
                <Card
                  key={p.id}
                  className="group animate-fade-in-up transition-transform duration-300 hover:-translate-y-1 hover:shadow-glow"
                  style={{ animationDelay: `${Math.min(i, 6) * 60}ms` }}
                >
                  <CardBody>
                    <div className="mb-3 flex items-center justify-between">
                      <Badge tone={p.status === "published" ? "success" : "default"}>{p.status}</Badge>
                      <span className="flex items-center gap-1.5 text-xs font-medium text-white/40">
                        <span
                          className="h-1.5 w-1.5 rounded-full transition-transform duration-300 group-hover:scale-125"
                          style={{ backgroundColor: program.accent }}
                        />
                        {program.shortName}
                      </span>
                    </div>
                    <h3 className="line-clamp-2 text-[15px] font-medium leading-snug text-white/90">
                      {p.content.hero.headline}
                    </h3>
                    <p className="mt-1.5 text-xs text-white/35">
                      {p.variantLabel} · {ad?.campaignName}
                    </p>
                    <div className="mt-4 flex gap-2">
                      <Link href={`/editor/${p.id}`}>
                        <Button variant="secondary" size="sm">
                          Edit
                        </Button>
                      </Link>
                      {p.status === "published" && (
                        <Link href={`/p/${p.slug}`} target="_blank">
                          <Button variant="ghost" size="sm">
                            View Live ↗
                          </Button>
                        </Link>
                      )}
                    </div>
                  </CardBody>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

function Stat({ label, value, accent, delay }: { label: string; value: number; accent?: boolean; delay: string }) {
  return (
    <Card className={`animate-fade-in-up ${delay} relative overflow-hidden`}>
      <CardBody>
        <p className="text-xs font-medium uppercase tracking-wide text-white/40">{label}</p>
        <p className={`mt-1.5 text-3xl font-medium tracking-tight ${accent ? "text-lit-pink" : "text-white"}`}>
          {value}
        </p>
      </CardBody>
    </Card>
  );
}
