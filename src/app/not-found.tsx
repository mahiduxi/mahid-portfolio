import type { Metadata } from "next";
import { ButtonPill } from "@/components/ButtonPill";
import PortfolioLayout from "@/components/PortfolioLayout";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <PortfolioLayout>
      <main id="main" className="container-page flex flex-1 flex-col justify-center py-section">
        <p className="text-heading-lg font-semibold text-subtext">404</p>
        <h1 className="mt-4 max-w-[16ch] text-display font-semibold">
          This page took a different flow.
        </h1>
        <p className="mt-6 max-w-prose text-body text-ink/80">
          The link may be broken, or the page may have moved. The work is still right where you left
          it.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonPill href="/" variant="dark">
            Back to home
          </ButtonPill>
          <ButtonPill href="/work" variant="outline" className="py-3 text-button text-ink">
            See the work
          </ButtonPill>
        </div>
      </main>
    </PortfolioLayout>
  );
}
