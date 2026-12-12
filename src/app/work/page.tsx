import type { Metadata } from "next";
import { Showreel } from "@/components/Showreel";
import { WorkSection } from "@/components/WorkSection";
import { getCaseStudies } from "@/lib/case-studies";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected product design case studies by Mahid Mia: SaaS, analytics and fintech products.",
  alternates: { canonical: "/work" },
};

/** Work (Figma "Work", 190:404): case studies → showreel. */
export default function WorkPage() {
  return (
    <main
      id="main"
      className="flex flex-1 flex-col gap-section pt-10 pb-section sm:pt-14 lg:gap-35 lg:pt-20 lg:pb-35"
    >
      <WorkSection
        studies={getCaseStudies()}
        headingAs="h1"
        aside="Enjoy a showreel below! ✨"
        priorityFirst
      />
      <Showreel />
    </main>
  );
}
