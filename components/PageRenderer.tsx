import type { PageContent, Program } from "@/lib/types";
import {
  Navbar,
  Hero,
  LogoBar,
  StatsBar,
  Problem,
  Methodology,
  Benefits,
  Curriculum,
  GuaranteeBanner,
  Projects,
  Testimonials,
  PlacementStories,
  Objections,
  Faq,
  CtaBanner,
  Footer
} from "./sections/Sections";
import { LeadForm } from "./LeadForm";
import { Tracker } from "./Tracker";

export function PageRenderer({
  content,
  program,
  landingPageId,
  preview
}: {
  content: PageContent;
  program: Program;
  landingPageId: string;
  preview?: boolean;
}) {
  const accent = content.theme.accent || program.accent;
  return (
    <div className="bg-white">
      {!preview && <Tracker landingPageId={landingPageId} />}
      <Navbar accent={accent} />
      <Hero content={content.hero} accent={accent} />
      <LogoBar />
      <StatsBar />
      <Problem content={content.problem} />
      <Methodology />
      <Benefits content={content.benefits} accent={accent} />
      <Curriculum content={content.curriculum} accent={accent} />
      <GuaranteeBanner program={program} />
      <Projects content={content.projects} accent={accent} />
      <Testimonials content={content.testimonials} />
      <PlacementStories content={content.placementStories} accent={accent} />
      <Objections content={content.objections} accent={accent} />
      <Faq content={content.faq} />
      <CtaBanner content={content.ctaFinal} accent={accent} />
      <LeadForm landingPageId={landingPageId} accent={accent} ctaText={content.ctaFinal.ctaText} preview={preview} />
      <Footer />
    </div>
  );
}
