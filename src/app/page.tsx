import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { JsonLd } from "@/components/JsonLd";
import { LetsChat } from "@/components/LetsChat";
import PortfolioLayout from "@/components/PortfolioLayout";
import { SettleOnScroll } from "@/components/SettleOnScroll";
import { WorkSection } from "@/components/WorkSection";
import { getPortfolioCaseStudies } from "@/lib/case-studies";
import { homeSchema, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  description: `${site.tagline} See the APIONE, NiceCloud and Sumivy case studies, from problem to final design.`,
  path: "/",
});

/** Home (Figma "Homepage", 190:148): Hero → The work → Let's Chat. */
export default function Home() {
  return (
    <PortfolioLayout>
      <main id="main" className="flex-1">
        <JsonLd data={homeSchema()} />
        <Hero />
        <WorkSection studies={getPortfolioCaseStudies()} className="pt-section" />
        <LetsChat />
        <SettleOnScroll />
      </main>
    </PortfolioLayout>
  );
}
