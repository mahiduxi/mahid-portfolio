"use client";

import { buttonPillClasses } from "@/components/ButtonPill";

/** Opens the browser's print dialog; "Save as PDF" there produces the resume PDF. */
export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className={buttonPillClasses("outline", "py-3 text-button text-ink print:hidden")}
    >
      Print or save as PDF
    </button>
  );
}
