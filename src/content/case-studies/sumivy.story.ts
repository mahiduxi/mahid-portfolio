import type { CaseStudyFigure, CaseStudyStory } from "@/lib/case-study-story";

// Copy, order and alt text from the Figma "Sumivy - Case Study" frame (604:1804) and its
// "SEO, AEO and GEO spec" frame (608:101). Static mockups are exported whole, including their panel.

function still(file: string, alt: string, width: number, height: number): CaseStudyFigure {
  return {
    kind: "images",
    style: "single",
    images: [{ file, alt, style: "inset", frame: { width, height, inset: 0 } }],
  };
}

function motion(
  file: string,
  durationSeconds: number,
  alt: string,
  square = false,
): CaseStudyFigure {
  return { kind: "motion", file, alt, square, nativeAspect: true, webm: true, durationSeconds };
}

export const sumivyStory = {
  mediaDirectory: "/case-studies/sumivy",
  layout: "wide",
  outlineSize: "regular",
  coverAspect: "3 / 2",
  coverDurationSeconds: 11,
  publication: {
    date: "2026-12-21",
    updated: "2026-12-23",
    clientUrl: "https://sumivy.vercel.app",
    shareCover: true,
    aboutType: "SoftwareApplication",
  },
  sections: [
    {
      anchor: "overview",
      nav: "What is Sumivy",
      label: "Overview",
      title: "What is Sumivy?",
      paragraphs: [
        "Sumivy is a cost intelligence dashboard for client service agencies of 5 to 25 people. It ties every software, AI, contractor and pass-through cost to the client it served, then shows each client’s real margin, what was never billed, and which tools to cut.",
      ],
      blocks: [
        {
          kind: "points",
          points: [
            {
              title: "Built for founders",
              body: "Agencies too big to track costs from memory and too small for a finance team.",
            },
            {
              title: "Three answers a month",
              body: "Which clients make money, what wasn’t billed, and what to cut.",
            },
            {
              title: "A working product",
              body: "Every screen in the spec, live at sumivy.vercel.app with a demo agency.",
            },
          ],
        },
        still(
          "home.webp",
          "Sumivy Home: revenue $48,200, client margin $8,850, net profit $5,450 and unbilled costs $2,140, with net profit by month and upcoming renewals",
          900,
          580.5,
        ),
      ],
    },
    {
      anchor: "problem",
      nav: "The problem",
      label: "The problem",
      title: "Why can’t a small agency see what each client costs?",
      paragraphs: [
        "Revenue lives on one invoice. Costs land in five other places, so profit per client becomes a month-end guess, if anyone checks at all.",
      ],
      blocks: [
        { kind: "visual", name: "sumivy-cost-map" },
        {
          kind: "stats",
          stats: [
            { value: "13%", label: "Average net margin of a digital agency in 2025", source: 0 },
            { value: "12%", label: "Net margin for agencies of 10 to 24 people", source: 0 },
            {
              value: "$2,408",
              label: "A month for 16 tools at an 8-person agency, before AI",
              source: 1,
            },
          ],
          sources: [
            {
              label: "Promethean Research, State of Digital Services 2026, via BSS Commerce",
              url: "https://bsscommerce.com/services/blog/average-profit-margin-for-marketing-agency/",
            },
            {
              label: "Agency Software Cost Index, The Stack Insiders, July 2026",
              url: "https://www.thestackinsiders.com/tools/agency-software-cost-index",
            },
          ],
        },
      ],
    },
    {
      anchor: "approach",
      nav: "Approach",
      label: "Approach",
      title: "Three rules before the first screen",
      paragraphs: [
        "Desk research only: 2025 and 2026 surveys, benchmark reports and nine competitors’ product pages. With no interviews yet, each rule is an assumption the build has to prove.",
      ],
      blocks: [
        {
          kind: "points",
          points: [
            {
              title: "Read only",
              body: "Sumivy never moves money. The only thing it sends out is a draft invoice line.",
            },
            {
              title: "One confirm, not one form",
              body: "Every cost arrives pre-filled. The job is to check, not to type.",
            },
            {
              title: "Explain every number",
              body: "Each figure opens its receipts and rules, and names what’s missing.",
            },
          ],
        },
      ],
    },
    {
      anchor: "capture",
      nav: "One confirm, not a form",
      label: "Capture",
      title: "Every cost arrives pre-filled",
      paragraphs: [
        "Receipts come in by email forwarding, upload or CSV, and card transactions sync daily. Sumivy reads each one, suggests the client, and leaves one decision: confirm.",
      ],
      blocks: [
        {
          kind: "split",
          title: "From receipt to row",
          body: "A forwarded receipt is read and becomes a row with the vendor, amount, date and a suggested client. Nothing to type.",
          figure: motion(
            "receipt-to-row",
            5.2,
            "A receipt turns into a Cost inbox row with vendor, date, amount and a suggested client",
          ),
        },
        {
          kind: "text",
          title: "Add a cost from any screen",
          body: "Add cost sits at the top of the sidebar on every screen: upload a receipt, import a CSV, or copy the forwarding address.",
        },
        motion(
          "add-a-cost",
          7,
          "Add cost menu in the sidebar, then a PDF dropped onto Upload receipt raises the Cost inbox count from 8 to 9",
        ),
        {
          kind: "text",
          title: "Confirm one, or confirm three",
          body: "Rows stay light: one title, one grey line, one amount. Confirm appears on hover, and ticking rows brings up a floating bar that confirms them together.",
        },
        motion(
          "clear-the-inbox",
          6,
          "Three costs ticked in the Cost inbox and confirmed together from the floating selection bar",
        ),
        {
          kind: "text",
          title: "Open a cost only when it needs you",
          body: "The side panel shows the receipt beside its fields, client, rule and markup. Remember for vendor is on by default, so the next receipt arrives already right.",
        },
        motion(
          "check-a-receipt",
          5.4,
          "A cost opened in the side panel beside its receipt, then confirmed",
        ),
        {
          kind: "split",
          title: "Uncertainty gets one soft flag",
          body: "When the reading isn’t certain, a soft lime flag names the one field to check, such as the amount. Everything else stays quiet.",
          figure: still(
            "low-confidence-panel.webp",
            "Envato Elements receipt panel with a soft lime “Check the amount” flag on $33.00",
            440,
            440,
          ),
        },
        {
          kind: "text",
          title: "One row, five states",
          body: "Default, needs a check, split between clients, hover and selected. The row never grows a second line of buttons.",
        },
        still(
          "row-states.webp",
          "One inbox row in five states: default, needs a check, split between clients, hover and selected",
          900,
          389.61,
        ),
        {
          kind: "text",
          title: "Inbox zero says what happens next",
          body: "Counts are grey text, not badges. An empty inbox says what arrives next and offers the forwarding address.",
        },
        still(
          "tabs-empty-inbox.webp",
          "Inbox tabs with grey counts above an empty inbox reading “All caught up”",
          900,
          344,
        ),
      ],
    },
    {
      anchor: "home",
      nav: "Numbers that explain",
      label: "Home",
      title: "Are we making money? One screen answers it",
      paragraphs: [
        "Home leads with four numbers: revenue, client margin, net profit and unbilled costs. There are no tiles or icons, and every number opens the receipts behind it.",
      ],
      blocks: [
        {
          kind: "text",
          title: "Compare without changing the screen",
          body: "Turning on Compare to last month adds one line under each figure. Nothing else moves.",
        },
        motion(
          "compare-to-last-month",
          4.9,
          "Compare to last month switched on, adding a change line under each of the four figures",
        ),
        {
          kind: "text",
          title: "Missing data is named, not hidden",
          body: "A note beside the period says what is incomplete, such as 8 receipts to confirm or team cost not entered.",
        },
        still(
          "period-notes.webp",
          "Page header notes reading “8 receipts to confirm” and “Team cost not entered”",
          900,
          237.12,
        ),
        {
          kind: "text",
          title: "The chart waits instead of guessing",
          body: "Net profit by month shows actuals only. Without team cost it says what it needs, instead of drawing a wrong bar.",
        },
        still(
          "net-profit-by-month.webp",
          "Net profit by month with November in lime, beside the same chart waiting for team cost",
          900,
          346.66,
        ),
        {
          kind: "split",
          title: "Where November went",
          body: "The revenue split shows team cost, then costs and overhead, then profit in lime. The blocks always add up to revenue.",
          figure: motion(
            "where-november-went",
            4.4,
            "November revenue split into team cost, costs and overhead, and $5,450 profit in lime",
            true,
          ),
        },
      ],
    },
    {
      anchor: "client-health",
      nav: "Client health",
      label: "Client health",
      title: "Which clients actually make money?",
      paragraphs: [
        "Each client has a fee, a cost to serve and a margin. Health is a 6 px dot and a grey word, never coloured text, so a list of 14 clients stays calm.",
      ],
      blocks: [
        {
          kind: "text",
          title: "Lowest margin first",
          body: "The client list sorts by margin, so the clients that need attention rise to the top.",
        },
        motion(
          "sort-clients",
          5,
          "The Clients list sorted by lowest margin first, then switched to highest margin first",
        ),
        {
          kind: "text",
          title: "Why is this margin 14%?",
          body: "Client detail answers it on one screen: revenue, cost to serve, margin, where the cost goes and the month’s costs, each linked to its receipt.",
        },
        still(
          "brightline.webp",
          "Brightline client detail: $9,500 revenue, $8,170 cost to serve, 14% margin, At risk",
          900,
          580.5,
        ),
        {
          kind: "text",
          title: "Every cost traced to its source",
          body: "Team, direct and shared costs each show their share and where the number came from, such as “Split by hours from Harvest”.",
        },
        still(
          "cost-goes-margin-month.webp",
          "Brightline’s team, direct and shared costs with their sources, beside margin by month",
          900,
          359.34,
        ),
        {
          kind: "text",
          title: "See the margin before you save",
          body: "Editing a client’s fee previews the new margin and health level as you type.",
        },
        motion(
          "fee-to-health",
          6.9,
          "Brightline’s fee raised in the edit panel, moving its health from At risk to Healthy before saving",
        ),
        {
          kind: "split",
          title: "Three levels, two thresholds",
          body: "Healthy while cost to serve stays under 75% of the fee, Watch from 75%, At risk from 80%. The same levels appear on Home, Clients and in notifications.",
          figure: still(
            "margin-preview.webp",
            "Margin preview at three fees: $1,630 · 17% At risk, $2,330 · 22% Watch, $3,330 · 29% Healthy",
            440,
            440,
          ),
        },
      ],
    },
    {
      anchor: "rebilling",
      nav: "Bill it back",
      label: "Rebilling",
      title: "Bill clients for what you paid on their behalf",
      paragraphs: [
        "Costs marked rebillable gather on one screen, grouped by client with the markup applied. In the demo agency that is $2,140 waiting to be billed across 5 clients.",
      ],
      blocks: [
        {
          kind: "text",
          title: "Push to Xero as draft lines",
          body: "One confirm sends a client’s lines to Xero, QuickBooks or Stripe as draft invoice lines. The invoice is still reviewed and sent there, because Sumivy never moves money.",
        },
        motion(
          "push-to-xero",
          5.4,
          "Juniper Health’s four rebillable lines, $618.00, pushed to Xero as draft invoice lines",
        ),
      ],
    },
    {
      anchor: "spend",
      nav: "Cut the waste",
      label: "Spend",
      title: "Where do software and AI money go?",
      paragraphs: [
        "Software stack and AI spend show what the agency pays for, who uses it and which client carries the cost. The demo agency spends $2,425 a month on subscriptions and $677 on AI.",
      ],
      blocks: [
        {
          kind: "text",
          title: "One page for the whole stack",
          body: "Monthly cost, what renews in the next 14 days, and every subscription with its seats and allocation.",
        },
        still(
          "stack.webp",
          "Software stack: monthly cost, Worth a look, subscriptions and renewals in the next 14 days",
          900,
          580.5,
        ),
        {
          kind: "split",
          title: "Find the waste",
          body: "Worth a look lists idle seats, duplicate tools and price increases, with the saving beside each: up to $188 a month here.",
          figure: motion(
            "find-the-waste",
            2.4,
            "Worth a look listing Adobe Creative Cloud idle seats, a Zoom duplicate and a Midjourney price increase",
            true,
          ),
        },
        {
          kind: "split",
          title: "Idle seats, priced",
          body: "Adobe Creative Cloud: 3 of 8 seats unused for 30 days, $157.50 a month to save, and a reminder before the Dec 9 renewal.",
          figure: still(
            "subscription-panel.webp",
            "Adobe Creative Cloud panel: $420.00 a month, 3 idle seats, renewal on Dec 9",
            440,
            440,
          ),
        },
        {
          kind: "split",
          title: "One rule per vendor",
          body: "Direct, split evenly, fixed %, by hours or overhead. Set it once, and every new cost from that vendor follows it.",
          figure: still(
            "allocation-rule-panel.webp",
            "Allocation rule for Adobe Creative Cloud with Split evenly selected",
            440,
            440,
          ),
        },
        {
          kind: "text",
          title: "AI spend by vendor and by client",
          body: "Seats against usage, spend by month, and the client each vendor’s cost lands on.",
        },
        still(
          "ai-spend.webp",
          "AI spend: $677 across five vendors, seats against usage and spend by month",
          900,
          580.5,
        ),
        {
          kind: "split",
          title: "Every API key linked to a client",
          body: "Usage APIs break spend down by key. Link a key once and its future usage follows the rule; an unlinked key gets a soft flag.",
          figure: still(
            "ai-vendor-panel.webp",
            "Anthropic API panel: $283.00 this month across 5 keys, with six months of cost history and usage by key",
            440,
            440,
          ),
        },
      ],
    },
    {
      anchor: "first-run",
      nav: "First run",
      label: "First run",
      title: "From an empty workspace to the first profit",
      paragraphs: [
        "A new workspace leads with a setup checklist and the forwarding address. Until there is data, each figure says “Connect a card to see this”, then fills in place.",
      ],
      blocks: [
        {
          kind: "text",
          title: "The same Home, filling in",
          body: "Connect a card and forward receipts: each step ticks off while the figures appear in the layout they will always have.",
        },
        motion(
          "day0-to-first-profit",
          6.6,
          "Home on day 0 with the setup checklist, filling in to the month’s first figures",
        ),
        {
          kind: "split",
          title: "Sign in with a code",
          body: "No passwords: a six-digit code by email, focus moving box to box, and a clear reason when a code is wrong.",
          figure: motion(
            "sign-in-with-a-code",
            6.7,
            "A six-digit email code typed into the sign-in boxes, then the setup checklist",
            true,
          ),
        },
        {
          kind: "text",
          title: "Five short onboarding steps",
          body: "Workspace, bank or card, clients, team cost and receipts. Each can be skipped, and Home opens in the matching state.",
        },
        still(
          "onboarding.webp",
          "Onboarding step 2 of 5: connect a business bank or card",
          900,
          580.5,
        ),
        {
          kind: "text",
          title: "Notes, not alarms",
          body: "Report day, an incomplete report and a failed sync each get one line and one action. Alerts go to notifications; screens show only a count or a note.",
        },
        still(
          "notes-banners.webp",
          "One-line notes: November report ready, 8 receipts unconfirmed, Xero sync failed with Retry",
          900,
          261.28,
        ),
        {
          kind: "text",
          title: "The month closes itself",
          body: "On the 1st the profit report is ready: client margins, then overhead and team cost, then net profit against last month, with notes on what may still change.",
        },
        still(
          "reports.webp",
          "November profit report with client margins, a completeness note and past reports",
          900,
          580.5,
        ),
      ],
    },
    {
      anchor: "learned",
      nav: "What I learned",
      label: "Reflection",
      title: "What I learned",
      paragraphs: [
        "Sumivy is a working prototype with every screen in the spec, running on demo data. Real sign-in and bank feeds are the next phase.",
      ],
      blocks: [
        {
          kind: "points",
          points: [
            {
              title: "Calm beats complete",
              body: "Fewer colours, no tiles and one note per gap made a dense finance product readable.",
            },
            {
              title: "Write the rules first",
              body: "Defining every metric before drawing it removed whole rounds of rework.",
            },
            {
              title: "Next: real agencies",
              body: "Put it in front of agency founders and see whether they find a forgotten cost in the first week.",
            },
          ],
        },
      ],
    },
  ],
} satisfies CaseStudyStory;
