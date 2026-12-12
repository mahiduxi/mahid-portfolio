import type { Metadata } from "next";

export const metadata: Metadata = { title: "About", alternates: { canonical: "/about" } };

/** Placeholder — the real page is built in Phase 3. */
export default function AboutPage() {
  return (
    <main id="main" className="container-page flex-1 py-section">
      <h1 className="text-heading-lg font-semibold">About</h1>
      <p className="mt-4 text-body text-ink/70">This page is built in Phase 3.</p>
    </main>
  );
}
