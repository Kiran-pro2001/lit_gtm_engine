import { PROGRAMS, AUDIENCE_LABELS } from "@/lib/programs";
import { Card, CardBody } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

export default function TemplatesPage() {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-widest text-lit-pink">Brand System</p>
      <h1 className="mt-1.5 text-3xl font-medium tracking-tight text-white">
        Program <span className="font-serif italic text-lit-orange">Templates</span>
      </h1>
      <p className="mt-2 max-w-xl text-sm text-white/45">
        One brand-approved landing page template per real LIT program. Layout and brand system never change — only content is personalized per ad.
      </p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        {PROGRAMS.map((p, i) => (
          <Card
            key={p.id}
            className="animate-fade-in-up overflow-hidden transition-all duration-300 hover:-translate-y-1"
            style={{ animationDelay: `${i * 90}ms` }}
          >
            <div
              className="h-1.5 transition-all duration-300"
              style={{ backgroundColor: p.accent, boxShadow: `0 0 16px ${p.accent}80` }}
            />
            <CardBody>
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-white">{p.shortName}</h2>
                <Badge tone="brand">{p.durationLabel}</Badge>
              </div>
              <p className="mt-2 text-sm italic text-white/45">&ldquo;{p.tagline}&rdquo;</p>
              <p className="mt-2 text-sm text-white/55">{p.description}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {p.bestFitAudiences.map((a) => (
                  <Badge key={a}>{AUDIENCE_LABELS[a]}</Badge>
                ))}
              </div>
              <div
                className="mt-3 rounded-lg p-2.5 text-xs font-semibold transition-colors"
                style={{ backgroundColor: `${p.accent}18`, color: p.accent }}
              >
                {p.guaranteeLabel} — {p.guaranteeSubtitle}
              </div>
              <div className="mt-4 space-y-1 text-xs text-white/30">
                <p>Navbar → Hero → Logo Bar → Stats → Problem → Methodology</p>
                <p>→ Curriculum (EPICs) → Guarantee → Projects → Testimonials</p>
                <p>→ Placement Stories → FAQ → CTA → Lead Form → Footer</p>
              </div>
            </CardBody>
          </Card>
        ))}
      </div>
    </div>
  );
}
