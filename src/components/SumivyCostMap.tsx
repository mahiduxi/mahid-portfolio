/**
 * "Where one client's costs land" (Figma Sumivy case study, 616:103).
 * Built in HTML so the vendors, amounts and invoice lines are real text for search and AI tools.
 * Desktop: four cost sources on the left, dashed lines joining into the client invoice.
 * Mobile: the sources stack above the invoice.
 */
const sources = [
  { vendor: "Shutterstock", via: "Email receipt", amount: "$89" },
  { vendor: "Midjourney", via: "Company card, split with Kite & Co", amount: "$30" },
  { vendor: "Uber", via: "Photo of a paper receipt", amount: "$46.20" },
  { vendor: "Figma", via: "Company card, shared by 14 clients", amount: "$540" },
];

const invoice = [
  { label: "Monthly retainer", value: "$9,500", tone: "ink" },
  { label: "Shutterstock, rebillable", value: "Not billed", tone: "alert" },
  { label: "Client margin", value: "Unknown", tone: "muted" },
] as const;

// Card centres in a 304px-tall column of four 64px cards with 16px gaps, joining at its middle.
const joins = [32, 112, 192, 272].map((y) => `M0 ${y} C 74 ${y}, 74 152, 148 152`);

export function SumivyCostMap() {
  return (
    <figure
      aria-label="Brightline’s November costs come from four places, but its invoice only shows the retainer"
      className="rounded-card bg-ink-soft px-4 py-6 sm:px-10 sm:py-9 md:px-[6.2%] md:py-[4.2%]"
    >
      <p className="text-caption font-medium text-ink/70">Brightline’s November costs</p>

      <div className="mt-3 grid items-center gap-4 md:grid-cols-[minmax(0,340fr)_minmax(0,148fr)_minmax(0,300fr)] md:gap-0">
        <ul className="flex flex-col gap-3 md:gap-4">
          {sources.map(({ vendor, via, amount }) => (
            <li
              key={vendor}
              className="flex min-h-16 items-center justify-between gap-4 rounded-control bg-white px-4 py-3"
            >
              <span className="flex min-w-0 flex-col">
                <span className="text-ui font-medium text-ink">{vendor}</span>
                <span className="text-caption text-ink/70">{via}</span>
              </span>
              <span className="text-ui font-medium text-ink">{amount}</span>
            </li>
          ))}
        </ul>

        <svg
          aria-hidden="true"
          viewBox="0 0 148 304"
          preserveAspectRatio="none"
          className="hidden h-76 w-full md:block"
        >
          {joins.map((d) => (
            <path
              key={d}
              d={d}
              fill="none"
              stroke="currentColor"
              strokeDasharray="4 4"
              vectorEffect="non-scaling-stroke"
              className="text-ink/25"
            />
          ))}
        </svg>
        <span
          aria-hidden="true"
          className="mx-auto h-8 border-l border-dashed border-ink/25 md:hidden"
        />

        <div className="rounded-card bg-white px-6 py-5">
          <p className="text-ui font-medium text-ink">Invoice to Brightline</p>
          <p className="text-caption text-ink/70">November 2026</p>
          <dl className="mt-2.5">
            {invoice.map(({ label, value, tone }, index) => (
              <div
                key={label}
                className={`flex items-start justify-between gap-4 py-2.5 text-button ${index > 0 ? "border-t border-line" : ""}`}
              >
                <dt className={tone === "ink" ? "text-ink" : "text-ink/70"}>{label}</dt>
                <dd
                  className={`font-medium ${tone === "alert" ? "text-alert" : tone === "muted" ? "text-ink/70" : "text-ink"}`}
                >
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </figure>
  );
}
