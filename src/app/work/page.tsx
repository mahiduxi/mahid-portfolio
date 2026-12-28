import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { SettleOnScroll } from "@/components/SettleOnScroll";
import { WorkSection } from "@/components/WorkSection";
import { getPortfolioCaseStudies } from "@/lib/case-studies";
import { pageMetadata, workListSchema } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Product design case studies",
  description:
    "Product design case studies by Mahid Mia: APIONE, an AI gateway, NiceCloud, cloud accounts paid in RMB, and Sumivy, a client profit dashboard for agencies.",
  path: "/work",
});

/** Work (Figma "Work - Updated", 677:344): case studies. */
export default function WorkPage() {
  const studies = getPortfolioCaseStudies();
  return (
    <main id="main" className="flex-1 pt-10 pb-section sm:pt-14 md:pt-20 lg:pt-35 lg:pb-20">
      <JsonLd data={workListSchema(studies)} />
      <WorkSection
        studies={studies}
        heading={`Product design case studies by ${site.name}`}
        headingAs="h1"
      />
      <SettleOnScroll />
    </main>
  );
}
