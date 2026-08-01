import type { PageContent, Program } from "@/lib/types";
import { METHODOLOGY, SITE_STATS, TRUST_LOGOS } from "@/lib/programs";

function LitMark() {
  return (
    <span className="inline-flex flex-col items-center gap-0.5">
      <span className="flex gap-0.5">
        <span className="h-1.5 w-1.5 rounded-[1px]" style={{ backgroundColor: "#FF7A1A" }} />
        <span className="h-1.5 w-1.5 rounded-[1px]" style={{ backgroundColor: "#EC1E7C" }} />
        <span className="h-1.5 w-1.5 rounded-[1px]" style={{ backgroundColor: "#2F7DFF" }} />
      </span>
      <span className="text-lg font-black leading-none tracking-tighter">LIT</span>
    </span>
  );
}

export function Navbar({ accent }: { accent: string }) {
  return (
    <div className="border-b border-white/10 bg-black">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-2 font-bold text-white">
          <LitMark />
          <span className="hidden text-sm text-white/60 sm:inline">School</span>
        </div>
        <a
          href="#lead-form"
          className="rounded-full px-5 py-2 text-sm font-bold text-white shadow-[0_0_0_1px_rgba(255,255,255,0.15)] transition-transform hover:scale-105"
          style={{ backgroundColor: accent }}
        >
          Apply Now! →
        </a>
      </div>
    </div>
  );
}

export function Hero({ content, accent }: { content: PageContent["hero"]; accent: string }) {
  return (
    <section
      className="relative overflow-hidden bg-black"
      style={{
        backgroundImage:
          "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
        backgroundSize: "28px 28px"
      }}
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: `radial-gradient(circle at 50% 15%, ${accent}33, transparent 60%)` }}
      />
      <div className="relative mx-auto max-w-4xl px-6 py-20 text-center">
        <span
          className="mb-5 inline-block rounded-full px-3 py-1 text-xs font-semibold"
          style={{ backgroundColor: `${accent}26`, color: accent }}
        >
          {content.badge}
        </span>
        <h1 className="text-4xl font-black uppercase leading-[1.05] tracking-tight text-white sm:text-6xl">
          {content.headline}
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-white/60">{content.subheadline}</p>
        <div className="mt-9">
          <a
            href="#lead-form"
            className="inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-base font-bold text-white shadow-lg transition-transform hover:scale-105"
            style={{ backgroundColor: accent }}
            data-cta="hero"
          >
            {content.ctaText} <span aria-hidden>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export function LogoBar() {
  return (
    <section className="border-t border-white/10 bg-black py-10">
      <div className="mx-auto max-w-5xl px-6">
        <p className="mb-5 text-center text-xs font-semibold uppercase tracking-widest text-white/40">
          Real Brand Challenges. Real Recruiters.
        </p>
        <div className="flex flex-wrap justify-center gap-2.5">
          {TRUST_LOGOS.map((logo) => (
            <span
              key={logo}
              className="rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-white/70"
            >
              {logo}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export function StatsBar() {
  const stats = [
    { value: SITE_STATS.studentsEnrolled, label: SITE_STATS.studentsEnrolledSub },
    { value: SITE_STATS.brandChallenges, label: SITE_STATS.brandChallengesSub },
    { value: SITE_STATS.partnerships, label: SITE_STATS.partnershipsSub },
    { value: SITE_STATS.highestCtc, label: "highest CTC" }
  ];
  return (
    <section className="bg-black pb-16">
      <div className="mx-auto grid max-w-5xl gap-4 px-6 sm:grid-cols-4">
        {stats.map((s, i) => (
          <div key={i} className="rounded-xl border border-white/10 bg-white/[0.03] p-5 text-center">
            <p className="text-2xl font-black text-white sm:text-3xl">{s.value}</p>
            <p className="mt-1 text-xs text-white/50">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Problem({ content }: { content: PageContent["problem"] }) {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-4xl px-6 py-16">
        <h2 className="text-center text-2xl font-bold text-slate-900 sm:text-3xl">{content.title}</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {content.points.map((p, i) => (
            <div key={i} className="rounded-xl border border-slate-200 bg-slate-50 p-5 text-sm text-slate-700">
              {p}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Methodology() {
  return (
    <section className="bg-slate-50">
      <div className="mx-auto max-w-4xl px-6 py-16">
        <h2 className="text-center text-2xl font-bold text-slate-900 sm:text-3xl">
          The LIT Learning <span className="font-serif italic text-brand-600">Methodology</span>
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-center text-sm text-slate-500">
          A challenge-based learning model anchored in five key principles.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {METHODOLOGY.map((m) => (
            <div key={m.label} className="rounded-xl border-2 bg-white p-5 text-center" style={{ borderColor: `${m.color}40` }}>
              <div
                className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full text-sm font-black text-white"
                style={{ backgroundColor: m.color }}
              >
                {m.label[0]}
              </div>
              <h3 className="text-sm font-bold uppercase tracking-wide text-slate-900">{m.label}</h3>
              <p className="mt-1.5 text-xs text-slate-500">{m.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Benefits({ content, accent }: { content: PageContent["benefits"]; accent: string }) {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-5xl px-6 py-16">
        <h2 className="text-center text-2xl font-bold text-slate-900 sm:text-3xl">{content.title}</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          {content.items.map((item, i) => (
            <div key={i} className="rounded-xl border border-slate-100 bg-slate-50 p-6 shadow-sm">
              <div
                className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg text-sm font-bold text-white"
                style={{ backgroundColor: accent }}
              >
                {i + 1}
              </div>
              <h3 className="font-semibold text-slate-900">{item.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Curriculum({ content, accent }: { content: PageContent["curriculum"]; accent: string }) {
  return (
    <section className="bg-slate-50">
      <div className="mx-auto max-w-4xl px-6 py-16">
        <h2 className="text-center text-2xl font-bold text-slate-900 sm:text-3xl">{content.title}</h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-sm text-slate-600">{content.intro}</p>
        <div className="mt-8 space-y-3">
          {content.modules.map((m, i) => (
            <div key={i} className="flex gap-4 rounded-xl border border-slate-200 bg-white p-4">
              <div
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white"
                style={{ backgroundColor: accent }}
              >
                {i + 1}
              </div>
              <div>
                <h3 className="font-semibold text-slate-900">{m.title}</h3>
                <p className="mt-1 text-sm text-slate-600">{m.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function GuaranteeBanner({ program }: { program: Program }) {
  return (
    <section className="bg-black py-16 text-center text-white">
      <div className="mx-auto max-w-2xl px-6">
        <span
          className="mb-4 inline-block rounded-full px-3 py-1 text-xs font-bold uppercase tracking-widest"
          style={{ backgroundColor: `${program.accent}30`, color: program.accent }}
        >
          The LIT Guarantee
        </span>
        <h2 className="text-2xl font-black sm:text-4xl">{program.guaranteeLabel}</h2>
        <p className="mt-2 text-sm font-semibold text-white/50">
          Not a Promise. <span style={{ color: program.accent }}>A System.</span>
        </p>
        <div className="mx-auto mt-8 max-w-md space-y-2.5 text-left">
          {program.guaranteeSystem.map((line, i) => (
            <div key={i} className="flex items-start gap-2.5 rounded-lg border border-white/10 bg-white/[0.03] p-3 text-sm text-white/80">
              <span className="mt-0.5" style={{ color: program.accent }}>
                ↗
              </span>
              {line}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Projects({ content, accent }: { content: PageContent["projects"]; accent: string }) {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-4xl px-6 py-16">
        <h2 className="text-center text-2xl font-bold text-slate-900 sm:text-3xl">{content.title}</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {content.items.map((item, i) => (
            <div key={i} className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4">
              <span className="text-lg" style={{ color: accent }}>
                ✓
              </span>
              <span className="text-sm font-medium text-slate-800">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Testimonials({ content }: { content: PageContent["testimonials"] }) {
  return (
    <section className="bg-slate-50">
      <div className="mx-auto max-w-5xl px-6 py-16">
        <h2 className="text-center text-2xl font-bold text-slate-900 sm:text-3xl">{content.title}</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          {content.items.map((t, i) => (
            <div key={i} className="flex flex-col rounded-xl border border-slate-200 bg-white p-5">
              <p className="flex-1 text-sm italic text-slate-700">&ldquo;{t.quote}&rdquo;</p>
              <div className="mt-4 border-t border-slate-100 pt-3">
                <p className="text-sm font-semibold text-slate-900">{t.name}</p>
                <p className="text-xs text-slate-500">{t.role}</p>
                <p className="mt-1 text-xs font-medium text-green-600">{t.resultMetric}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PlacementStories({ content, accent }: { content: PageContent["placementStories"]; accent: string }) {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-4xl px-6 py-16">
        <h2 className="text-center text-2xl font-bold text-slate-900 sm:text-3xl">{content.title}</h2>
        <div className="mt-8 space-y-3">
          {content.items.map((item, i) => (
            <div key={i} className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 p-4">
              <span className="font-medium text-slate-900">{item.name}</span>
              <span className="text-sm font-medium" style={{ color: accent }}>
                {item.outcome}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Objections({ content, accent }: { content: PageContent["objections"]; accent: string }) {
  return (
    <section className="bg-slate-50">
      <div className="mx-auto max-w-3xl px-6 py-16">
        <h2 className="text-center text-2xl font-bold text-slate-900 sm:text-3xl">{content.title}</h2>
        <div className="mt-8 space-y-4">
          {content.items.map((item, i) => (
            <div key={i} className="rounded-xl border border-slate-200 bg-white p-5">
              <p className="flex items-start gap-2 text-sm font-semibold text-slate-500">
                <span style={{ color: accent }}>?</span>
                {item.objection}
              </p>
              <p className="mt-2 flex items-start gap-2 text-sm text-slate-700">
                <span className="font-bold" style={{ color: accent }}>
                  →
                </span>
                {item.response}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Faq({ content }: { content: PageContent["faq"] }) {
  return (
    <section className="bg-slate-50">
      <div className="mx-auto max-w-3xl px-6 py-16">
        <h2 className="text-center text-2xl font-bold text-slate-900 sm:text-3xl">{content.title}</h2>
        <div className="mt-8 space-y-3">
          {content.items.map((f, i) => (
            <details key={i} className="group rounded-xl border border-slate-200 bg-white p-4">
              <summary className="cursor-pointer list-none font-medium text-slate-900 marker:content-none">
                {f.question}
              </summary>
              <p className="mt-2 text-sm text-slate-600">{f.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CtaBanner({ content, accent }: { content: PageContent["ctaFinal"]; accent: string }) {
  return (
    <section className="py-16 text-center text-white" style={{ backgroundColor: accent }}>
      <div className="mx-auto max-w-2xl px-6">
        <h2 className="text-2xl font-black sm:text-3xl">{content.title}</h2>
        <p className="mt-3 text-sm opacity-90">{content.subtitle}</p>
        <a
          href="#lead-form"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-8 py-3.5 text-base font-bold shadow-sm transition-transform hover:scale-105"
          style={{ color: accent }}
          data-cta="banner"
        >
          {content.ctaText} <span aria-hidden>→</span>
        </a>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black py-10 text-center text-sm text-white/40">
      <div className="mb-2 flex justify-center">
        <LitMark />
      </div>
      <p>© {new Date().getFullYear()} LIT School. All rights reserved.</p>
      <p className="mt-1 text-xs text-white/25">Generated and brand-validated by the LIT GTM Engine.</p>
    </footer>
  );
}
