"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Input, Label, Textarea } from "@/components/ui/Field";
import { PageRenderer } from "@/components/PageRenderer";
import { applyAutoFix } from "@/lib/brandValidator";
import { getProgram } from "@/lib/programs";
import type { BrandIssue, LandingPage, PageContent } from "@/lib/types";

export function Editor({ page: initialPage }: { page: LandingPage }) {
  const program = getProgram(initialPage.programId);
  const [content, setContent] = useState<PageContent>(initialPage.content);
  const [issues, setIssues] = useState<BrandIssue[]>(initialPage.brandIssues);
  const [status, setStatus] = useState(initialPage.status);
  const [slug, setSlug] = useState(initialPage.slug);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const unresolvedCount = useMemo(() => issues.filter((i) => !i.resolved).length, [issues]);

  function update<K extends keyof PageContent>(key: K, value: PageContent[K]) {
    setContent((c) => ({ ...c, [key]: value }));
    setSaved(false);
  }

  function fixIssue(issue: BrandIssue) {
    const fixed = applyAutoFix(content, issue);
    setContent(fixed);
    setIssues((prev) => prev.map((i) => (i === issue ? { ...i, resolved: true } : i)));
    setSaved(false);
  }

  function dismissIssue(issue: BrandIssue) {
    setIssues((prev) => prev.map((i) => (i === issue ? { ...i, resolved: true } : i)));
  }

  async function save(publish?: boolean) {
    setSaving(true);
    const res = await fetch(`/api/pages/${initialPage.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        content,
        brandIssues: issues,
        slug,
        ...(publish ? { status: "published" } : {})
      })
    });
    if (res.ok) {
      const { page } = await res.json();
      setStatus(page.status);
      setSlug(page.slug);
      setSaved(true);
    }
    setSaving(false);
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[420px_1fr]">
      <div className="space-y-4">
        <Card>
          <CardBody className="space-y-3">
            <div className="flex items-center justify-between">
              <Badge tone={status === "published" ? "success" : "default"}>{status}</Badge>
              {status === "published" && (
                <Link href={`/p/${slug}`} target="_blank" className="text-xs font-medium text-lit-pink hover:underline">
                  View Live ↗
                </Link>
              )}
            </div>
            <div>
              <Label>URL Slug</Label>
              <div className="flex items-center gap-1 text-xs text-white/45">
                <span>/p/</span>
                <Input value={slug} onChange={(e) => setSlug(e.target.value)} className="text-xs" />
              </div>
            </div>
            <div className="flex gap-2 pt-1">
              <Button variant="secondary" size="sm" onClick={() => save(false)} disabled={saving} className="flex-1">
                {saving ? "Saving..." : "Save Draft"}
              </Button>
              <Button size="sm" onClick={() => save(true)} disabled={saving} className="flex-1">
                {unresolvedCount > 0 ? "Publish Anyway" : "Publish"}
              </Button>
            </div>
            {saved && (
              <p className="animate-fade-in-up text-center text-xs text-lit-green">✓ Saved</p>
            )}
          </CardBody>
        </Card>

        <Card>
          <CardHeader className="flex items-center justify-between">
            <h2 className="font-semibold text-white">Brand Compliance</h2>
            <Badge tone={unresolvedCount > 0 ? "danger" : "success"}>
              {unresolvedCount > 0 ? `${unresolvedCount} issue${unresolvedCount > 1 ? "s" : ""}` : "Clean"}
            </Badge>
          </CardHeader>
          <CardBody className="space-y-3">
            {issues.length === 0 && <p className="text-sm text-white/45">No compliance issues detected.</p>}
            {issues.map((issue, i) => (
              <div
                key={i}
                style={{ animationDelay: `${i * 60}ms` }}
                className={`animate-fade-in-up rounded-lg border p-3 text-xs transition-all duration-300 ${
                  issue.resolved
                    ? "border-white/10 bg-white/[0.02] opacity-50"
                    : "border-lit-pink/30 bg-lit-pink/[0.06] hover:border-lit-pink/50"
                }`}
              >
                <p className="font-semibold text-white/80">
                  Flagged: <span className="text-lit-pink">&ldquo;{issue.matchedPhrase}&rdquo;</span> in {issue.field}
                </p>
                <p className="mt-1 text-white/55">{issue.reason}</p>
                {!issue.resolved && (
                  <div className="mt-2 flex gap-2">
                    <Button size="sm" variant="secondary" onClick={() => fixIssue(issue)}>
                      Replace with &ldquo;{issue.suggestion}&rdquo;
                    </Button>
                    <Button size="sm" variant="ghost" onClick={() => dismissIssue(issue)}>
                      Dismiss
                    </Button>
                  </div>
                )}
              </div>
            ))}
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <h2 className="font-semibold text-white">Hero</h2>
          </CardHeader>
          <CardBody className="space-y-3">
            <div>
              <Label>Badge</Label>
              <Input value={content.hero.badge} onChange={(e) => update("hero", { ...content.hero, badge: e.target.value })} />
            </div>
            <div>
              <Label>Headline</Label>
              <Textarea
                rows={2}
                value={content.hero.headline}
                onChange={(e) => update("hero", { ...content.hero, headline: e.target.value })}
              />
            </div>
            <div>
              <Label>Subheadline</Label>
              <Textarea
                rows={3}
                value={content.hero.subheadline}
                onChange={(e) => update("hero", { ...content.hero, subheadline: e.target.value })}
              />
            </div>
            <div>
              <Label>CTA Text</Label>
              <Input value={content.hero.ctaText} onChange={(e) => update("hero", { ...content.hero, ctaText: e.target.value })} />
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <h2 className="font-semibold text-white">Problem</h2>
          </CardHeader>
          <CardBody className="space-y-3">
            <div>
              <Label>Title</Label>
              <Input value={content.problem.title} onChange={(e) => update("problem", { ...content.problem, title: e.target.value })} />
            </div>
            {content.problem.points.map((p, i) => (
              <div key={i}>
                <Label>Point {i + 1}</Label>
                <Textarea
                  rows={2}
                  value={p}
                  onChange={(e) => {
                    const points = [...content.problem.points];
                    points[i] = e.target.value;
                    update("problem", { ...content.problem, points });
                  }}
                />
              </div>
            ))}
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <h2 className="font-semibold text-white">Benefits</h2>
          </CardHeader>
          <CardBody className="space-y-4">
            <div>
              <Label>Title</Label>
              <Input value={content.benefits.title} onChange={(e) => update("benefits", { ...content.benefits, title: e.target.value })} />
            </div>
            {content.benefits.items.map((item, i) => (
              <div key={i} className="rounded-lg border border-white/10 p-2 space-y-2">
                <Input
                  value={item.title}
                  placeholder="Title"
                  onChange={(e) => {
                    const items = [...content.benefits.items];
                    items[i] = { ...items[i], title: e.target.value };
                    update("benefits", { ...content.benefits, items });
                  }}
                />
                <Textarea
                  rows={2}
                  value={item.desc}
                  placeholder="Description"
                  onChange={(e) => {
                    const items = [...content.benefits.items];
                    items[i] = { ...items[i], desc: e.target.value };
                    update("benefits", { ...content.benefits, items });
                  }}
                />
              </div>
            ))}
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <h2 className="font-semibold text-white">Objection Handling</h2>
          </CardHeader>
          <CardBody className="space-y-4">
            <div>
              <Label>Title</Label>
              <Input
                value={content.objections.title}
                onChange={(e) => update("objections", { ...content.objections, title: e.target.value })}
              />
            </div>
            {content.objections.items.map((item, i) => (
              <div key={i} className="rounded-lg border border-white/10 p-2 space-y-2">
                <Textarea
                  rows={2}
                  value={item.objection}
                  placeholder="Objection"
                  onChange={(e) => {
                    const items = [...content.objections.items];
                    items[i] = { ...items[i], objection: e.target.value };
                    update("objections", { ...content.objections, items });
                  }}
                />
                <Textarea
                  rows={2}
                  value={item.response}
                  placeholder="Response"
                  onChange={(e) => {
                    const items = [...content.objections.items];
                    items[i] = { ...items[i], response: e.target.value };
                    update("objections", { ...content.objections, items });
                  }}
                />
              </div>
            ))}
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <h2 className="font-semibold text-white">Final CTA</h2>
          </CardHeader>
          <CardBody className="space-y-3">
            <Input value={content.ctaFinal.title} onChange={(e) => update("ctaFinal", { ...content.ctaFinal, title: e.target.value })} />
            <Textarea
              rows={2}
              value={content.ctaFinal.subtitle}
              onChange={(e) => update("ctaFinal", { ...content.ctaFinal, subtitle: e.target.value })}
            />
            <Input value={content.ctaFinal.ctaText} onChange={(e) => update("ctaFinal", { ...content.ctaFinal, ctaText: e.target.value })} />
          </CardBody>
        </Card>

        <p className="text-xs text-white/35">
          Curriculum, testimonials, placement stories, and FAQ are sourced from the shared content library. Manage them in{" "}
          <Link href="/admin" className="underline">
            Admin
          </Link>
          .
        </p>
      </div>

      <div className="lg:sticky lg:top-20 lg:self-start">
        <p className="mb-2 text-xs font-medium uppercase tracking-wide text-white/35">Live Preview</p>
        <div className="max-h-[calc(100vh-140px)] overflow-y-auto rounded-xl border border-white/15 shadow-sm">
          <PageRenderer content={content} program={program} landingPageId={initialPage.id} preview />
        </div>
      </div>
    </div>
  );
}
