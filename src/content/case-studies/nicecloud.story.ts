import type { CaseStudyFigure, CaseStudyStill, CaseStudyStory } from "@/lib/case-study-story";

function still(file: string, alt: string, frame?: CaseStudyStill["frame"]): CaseStudyFigure {
  return { kind: "images", style: "single", images: [{ file, alt, style: "inset", frame }] };
}

function motion(file: string, durationSeconds: number, alt: string): CaseStudyFigure {
  return { kind: "motion", file, alt, nativeAspect: true, webm: true, durationSeconds };
}

export const nicecloudStory = {
  mediaDirectory: "/case-studies/nicecloud",
  layout: "wide",
  outlineSize: "regular",
  coverDurationSeconds: 11,
  publication: {
    date: "2026-12-13",
    updated: "2026-12-23",
    clientUrl: "https://nicecloud.com",
    shareCover: true,
  },
  sections: [
    {
      anchor: "overview",
      nav: "Overview",
      label: "Overview",
      title: "What is NiceCloud?",
      paragraphs: [
        "NiceCloud is an authorized cloud partner for businesses in China. It opens and tops up official AWS, Google Cloud, Alibaba Cloud, Tencent Cloud, Huawei Cloud, BytePlus and Oracle Cloud accounts, paid in RMB and up to 30% cheaper than buying direct.",
      ],
      blocks: [
        {
          kind: "points",
          points: [
            {
              title: "Two jobs",
              body: "Open a new cloud account, or top up one you already have.",
            },
            {
              title: "Seven clouds",
              body: "Every major provider in one checkout, each with its own page.",
            },
            { title: "No sign-up", body: "Guest checkout: an email or phone number is enough." },
          ],
        },
        still(
          "homepage.webp",
          "NiceCloud homepage: “Global cloud accounts. Pay locally, pay less.” above the quick top-up card",
          {
            width: 900,
            height: 820,
            inset: 24,
            crop: true,
          },
        ),
      ],
    },
    {
      anchor: "problem",
      nav: "The problem",
      label: "The problem",
      title: "Why is buying a global cloud account from China so hard?",
      paragraphs: [
        "Cloud providers bill in US dollars and expect a foreign card. Teams in China borrow cards, wait days for verification, then chase an invoice their finance team can actually file.",
      ],
      blocks: [
        {
          kind: "points",
          points: [
            {
              title: "Foreign cards",
              body: "Sign-up stalls at payment without an international card.",
            },
            {
              title: "No local invoice",
              body: "Finance can’t reconcile cloud spend without a fapiao.",
            },
            {
              title: "Grey-market fear",
              body: "Resellers often hand out shared or sub-accounts you don’t control.",
            },
          ],
        },
      ],
    },
    {
      anchor: "approach",
      nav: "Approach",
      label: "Approach",
      title: "Design the checkout around the questions buyers ask",
      paragraphs: [
        "Before paying, a buyer asks four things: is it official, what will I pay in yuan, how long will it take, and who owns the account. Each question became an element on screen instead of a paragraph.",
      ],
      blocks: [
        {
          kind: "points",
          points: [
            { title: "Price first", body: "The RMB total appears before any form field." },
            { title: "Real UI as proof", body: "Live checkout previews instead of illustrations." },
            {
              title: "Two clear paths",
              body: "Open an account and Top up, side by side everywhere.",
            },
          ],
        },
        {
          kind: "split",
          title: "The price in yuan, before any form",
          body: "The homepage card shows the price you pay next to the credit you receive, bonus included, before checkout. That one change lifted quote-to-payment conversion by 24%.",
          figure: motion(
            "price-in-yuan",
            5.8,
            "Top-up card where choosing $5,000 changes the price to ¥36,000 and the credit to $5,150",
          ),
        },
      ],
    },
    {
      anchor: "website",
      nav: "The website",
      label: "The website",
      title: "A homepage that answers “why not buy direct?”",
      paragraphs: [
        "The page follows the order of a buyer’s doubts: which cloud, what it costs, how it works, whether it’s safe, and who else uses it. Visitors grasp savings of up to 30% in seconds, and presales support questions fell by about a third.",
      ],
      blocks: [
        {
          kind: "split",
          title: "Seven clouds in one picker",
          body: "Each cloud shows its saving, up to 30%, inside the dropdown, so comparing providers takes one click instead of seven tabs.",
          figure: motion(
            "choose-a-cloud",
            8,
            "Cloud picker listing seven providers, where choosing Alibaba Cloud changes the saving from up to 20% to up to 30%",
          ),
        },
        {
          kind: "split",
          title: "Every cloud, one partner",
          body: "One partner replaces seven billing relationships. The connector lights each provider as its line fires.",
          figure: motion(
            "every-cloud",
            5.3,
            "NiceCloud connected to AWS, Google Cloud, Alibaba Cloud, Tencent Cloud, Huawei Cloud, BytePlus and Oracle Cloud",
          ),
        },
        {
          kind: "text",
          title: "Seven clouds, compared in one table",
          body: "Saving, minimum top-up and both actions sit in one row per cloud, so a buyer can decide without a sales call.",
        },
        still(
          "cloud-price-table.webp",
          "Table of seven clouds with the saving, minimum top-up, and open-account and top-up actions for each",
        ),
        {
          kind: "split",
          title: "A page for every cloud",
          body: "Each provider gets its own landing page with its saving, minimum and checkout, written for people who search for that cloud by name.",
          figure: still(
            "aws-page.webp",
            "NiceCloud’s AWS page: “AWS Account Setup & Billing Discounts”",
            {
              width: 440,
              height: 440,
              inset: 28,
            },
          ),
        },
        {
          kind: "split",
          title: "Not sure which cloud?",
          body: "A one-question guide recommends a cloud based on where your users are.",
          figure: still(
            "cloud-guide.webp",
            "One-question cloud guide recommending AWS for users outside mainland China",
            { width: 440, height: 300, inset: 26 },
          ),
        },
        {
          kind: "text",
          title: "Written for the people who sign off",
          body: "Stories from a developer, a finance lead, a startup CTO and a DevOps engineer, each answering the doubt their role has.",
        },
        still(
          "customer-stories.webp",
          "Customer stories from a developer, a finance team, a multi-cloud startup and a gaming company, with the developer’s quote open",
        ),
      ],
    },
    {
      anchor: "open-an-account",
      nav: "Open an account",
      label: "Open an account",
      title: "An official root account in one business day",
      paragraphs: [
        "Opening is free and needs no NiceCloud sign-up. The account is a root account in your name, not a sub-account and not shared.",
      ],
      blocks: [
        {
          kind: "text",
          title: "Three steps, no sign-up",
          body: "Choose your cloud, add an email or phone number, and get your account details within one business day.",
        },
        still(
          "open-account-steps.webp",
          "Three steps to open an account: choose a cloud, add contact details, and get the account",
        ),
        {
          kind: "text",
          title: "A summary that builds as you choose",
          body: "Switch the cloud and the summary header follows. Pick a deposit and the bonus, credit and RMB total recalculate row by row.",
        },
        motion(
          "open-an-account",
          4.6,
          "Open-account form where choosing Google Cloud and a $2,000 deposit updates the summary to ¥13,323.03",
        ),
        {
          kind: "split",
          title: "Company or individual",
          body: "You choose whose name the account is opened in, so it stays yours from day one.",
          figure: still(
            "account-holder.webp",
            "Choice between opening the account for a company or an individual, with a company name field",
            { width: 440, height: 275, inset: 18 },
          ),
        },
      ],
    },
    {
      anchor: "top-up",
      nav: "Top up",
      label: "Top up",
      title: "Top up any account in RMB, credited 1:1",
      paragraphs: [
        "Existing accounts, including ones opened elsewhere, can be topped up by bank transfer, card or PayPal, with a fapiao or Hong Kong invoice on request.",
      ],
      blocks: [
        {
          kind: "text",
          title: "Account ID, amount, pay",
          body: "Enter your account ID, choose an amount and see what you pay before you commit. That’s the whole flow.",
        },
        still(
          "top-up-steps.webp",
          "Three steps to top up: enter an account ID, choose an amount, and pay",
        ),
        {
          kind: "split",
          title: "A missing ID, caught gently",
          body: "Review an empty form and the field shakes once and says what it needs. The error clears on the first keystroke.",
          figure: motion(
            "caught-gently",
            5.2,
            "Account ID field showing “Please fill this in”, cleared as soon as the ID is typed",
          ),
        },
        {
          kind: "text",
          title: "Pay locally, then hand off to a person",
          body: "Bank transfer updates the summary at once. Review turns the order into a recap you send to an advisor, who confirms the final amount before anything is charged.",
        },
        motion(
          "pay-and-finish",
          7.5,
          "Top-up checkout with bank transfer and a fapiao invoice, ending in a “One last step” advisor hand-off",
        ),
      ],
    },
    {
      anchor: "trust",
      nav: "Trust",
      label: "Trust",
      title: "Is it safe to buy a cloud account through a partner?",
      paragraphs: [
        "It is when you can see where the money goes. The safety section shows the whole path, and who owns what at each step.",
      ],
      blocks: [
        still(
          "money-path.webp",
          "Diagram: you pay ¥7,200 locally and NiceCloud credits your own AWS account 1:1 with $1,030",
        ),
        {
          kind: "points",
          points: [
            { title: "Your account, your name", body: "An official account you own and control." },
            { title: "Credited 1:1", body: "Top-ups land straight in your cloud balance." },
            { title: "Hands off your cloud", body: "NiceCloud can’t see your servers or data." },
          ],
        },
        {
          kind: "split",
          title: "Policies in plain language",
          body: "Privacy policy, user agreement and a data-export compliance guide, written to be read rather than skipped.",
          figure: still(
            "policy-cards.webp",
            "Privacy policy, user service agreement and data-export compliance guide cards",
            { width: 440, height: 275, inset: 18 },
          ),
        },
      ],
    },
    {
      anchor: "partners",
      nav: "Partners",
      label: "Partners",
      title: "A console for resellers who bring their own customers",
      paragraphs: [
        "Partners see their customers, orders, commission and payouts in one place, and share referral links without emailing anyone.",
      ],
      blocks: [
        motion(
          "partner-console",
          3.9,
          "Partner console switching from Overview to Commission and payouts",
        ),
      ],
    },
    {
      anchor: "outcome",
      nav: "Impact and learnings",
      label: "Outcome",
      title: "The impact, and what I learned",
      paragraphs: [
        "The redesigned website is live at nicecloud.com, with open-account and top-up checkouts for all seven clouds, designed for desktop, tablet and mobile.",
      ],
      blocks: [
        {
          kind: "impact",
          stats: [
            {
              value: "+24%",
              label:
                "Quote-to-payment conversion, after showing the price paid next to the credit received",
            },
            {
              value: "~1/3 fewer",
              label:
                "Presales support questions, down by about a third once savings and pricing read in seconds",
            },
            {
              value: "Up to 30%",
              label: "Savings made clear before checkout, across seven clouds",
            },
          ],
        },
        {
          kind: "points",
          title: "What I learned",
          points: [
            {
              title: "Price is the hero",
              body: "Showing the RMB total early answered more questions than any headline.",
            },
            {
              title: "Trust is a diagram",
              body: "One money-path picture replaced paragraphs of reassurance.",
            },
            {
              title: "Errors can be kind",
              body: "A gentle shake and one clear line keep people in the checkout.",
            },
          ],
        },
      ],
    },
  ],
} satisfies CaseStudyStory;
