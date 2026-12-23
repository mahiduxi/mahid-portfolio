import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { SettleOnScroll } from "@/components/SettleOnScroll";
import { Showreel } from "@/components/Showreel";
import { WorkSection } from "@/components/WorkSection";
import { getPortfolioCaseStudies } from "@/lib/case-studies";
import { pageMetadata, workListSchema } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Product design case studies",
  description:
    "Product design case studies by Mahid Mia: APIONE, an AI gateway, NiceCloud, cloud accounts paid in RMB, and Sumivy, a client profit dashboard for agencies.",
  path: "/work",
});

/** Work (Figma "Work", 190:404): case studies → showreel. */
export default function WorkPage() {
  const studies = getPortfolioCaseStudies();
  return (
    <main
      id="main"
      className="flex flex-1 flex-col gap-section pt-8 pb-section sm:pt-14 lg:gap-35 lg:pt-20 lg:pb-35"
    >
      <JsonLd data={workListSchema(studies)} />
      <WorkSection
        studies={studies}
        headingAs="h1"
        aside="Enjoy a showreel below! ✨"
        priorityFirst
      />
      <Showreel />
      <SettleOnScroll />
    </main>
  );
}
