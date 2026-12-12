import { Hero } from "@/components/Hero";
import { LetsChat } from "@/components/LetsChat";
import { WorkSection } from "@/components/WorkSection";
import { getCaseStudies } from "@/lib/case-studies";

/** Home (Figma "Homepage", 190:148): Hero → The work → Let's Chat. */
export default function Home() {
  return (
    <main id="main" className="flex-1">
      <Hero />
      <WorkSection studies={getCaseStudies()} className="pt-section" />
      <LetsChat />
    </main>
  );
}
