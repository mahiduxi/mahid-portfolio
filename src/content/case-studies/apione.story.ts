import type { CaseStudyStory } from "@/lib/case-study-story";

// Copy and section order from the final APIONE case study design.
export const apioneStory = {
  mediaDirectory: "/case-studies/apione",
  collaborators: "2 Engineers",
  coverDurationSeconds: 14,
  publication: {
    date: "2026-12-12",
    updated: "2026-12-23",
    clientUrl: "https://apione.ai",
    shareCover: true,
    aboutType: "SoftwareApplication",
    applicationCategory: "DeveloperApplication",
  },
  sections: [
    {
      anchor: "overview",
      label: "Overview",
      title: "What is APIONE?",
      paragraphs: [
        "APIONE is an AI gateway: one account and one API for 131 models from 10 providers, including Claude, GPT, Gemini, Veo and Kling. People chat, create images and video, or build on the API, and pay what the providers charge.",
      ],
      blocks: [
        {
          kind: "points",
          points: [
            {
              title: "Two surfaces",
              body: "Designed from scratch: a marketing site and a product workspace on one design system.",
            },
            {
              title: "Two audiences",
              body: "Everyday AI users and developers, served by the same account.",
            },
            {
              title: "One brief",
              body: "Premium and monochrome, with colour only in AI output.",
            },
          ],
        },
        {
          kind: "images",
          style: "single",
          images: [
            {
              file: "website-desktop.png",
              alt: "APIONE landing page hero: “One account for every leading AI model” above a chat box and provider logos",
              style: "desktop",
            },
          ],
        },
      ],
      nav: "What is APIONE",
    },
    {
      anchor: "problem",
      label: "The problem",
      title: "The best AI model changes by task. The bills multiply with it.",
      paragraphs: [
        "Writing goes to Claude, research to Gemini, video to Veo. Power users stack $20 subscriptions, developers juggle a key per provider, and every switch starts the conversation over.",
      ],
      blocks: [
        {
          kind: "points",
          points: [
            {
              title: "Scattered spend",
              body: "A subscription per app and a bill per provider.",
            },
            {
              title: "Lost context",
              body: "Changing models means re-explaining everything.",
            },
            {
              title: "Fragile apps",
              body: "One provider outage can stop a product in production.",
            },
          ],
        },
        {
          kind: "images",
          style: "single",
          images: [
            {
              file: "model-picker.png",
              alt: "Separate AI subscriptions at $60 a month next to APIONE at $0 to start, with a price check against official API prices",
              style: "inset",
            },
          ],
        },
        {
          kind: "text",
          title: "Low prices weren’t the story",
          body: "The client’s brief led with “official price, zero markup”. OpenRouter and Vercel AI Gateway already promise the same. The site had to prove something harder: one account for everything, with nothing lost when you switch.",
          anchor: "positioning",
          nav: "Price isn’t the story",
        },
      ],
      nav: "Many subscriptions",
    },
    {
      anchor: "approach",
      label: "Approach",
      title: "Let the chat box explain the product",
      paragraphs: [
        "There was no earlier design to start from. I studied the client’s functional demo, close competitors such as Poe and OpenRouter, and the references they admired: Stripe, Linear, Vercel and OpenAI. One idea kept surfacing. If a single composer can switch models, make media and call the API, it can replace the feature list.",
      ],
      blocks: [
        {
          kind: "motion",
          file: "w1",
          durationSeconds: 7.4,
          alt: "One APIONE chat box cycling through Claude, GPT and Gemini models without losing the prompt",
        },
      ],
      nav: "Chat box as hero",
    },
    {
      anchor: "website",
      label: "The website",
      title: "A website that answers “why one account?” in a minute",
      paragraphs: [
        "The landing page follows the questions a visitor asks, in order: what can I do, will it work with my code, what happens when a provider fails, and what does it cost.",
      ],
      blocks: [
        {
          kind: "split",
          title: "Change one line, keep your code",
          body: "APIONE works with the OpenAI, Anthropic and Gemini SDKs. The diff shows only base_url changing, so the switching cost is visible at a glance.",
          anchor: "one-line-switch",
          nav: "A one-line switch",
          figure: {
            kind: "motion",
            file: "w3",
            durationSeconds: 10.2,
            alt: "A code diff where only the base_url line changes to api.apione.ai, across the OpenAI, Anthropic and Gemini SDKs",
          },
        },
        {
          kind: "split",
          title: "Failover you can watch",
          body: "Every model runs on several providers. The diagram plays a timeout and reroutes the request to AWS Bedrock, turning reliability from a claim into a moment.",
          anchor: "failover",
          nav: "Failover you can watch",
          figure: {
            kind: "motion",
            file: "w2",
            durationSeconds: 7.8,
            alt: "Routing diagram where Anthropic goes offline and APIONE reroutes the request to AWS Bedrock with the same model",
          },
        },
        {
          kind: "split",
          title: "Claude Code in two lines",
          body: "The Claude API page gets developers running with two environment variables and one command, with the token kept masked.",
          figure: {
            kind: "motion",
            file: "w4",
            durationSeconds: 9.9,
            alt: "Claude Code set up with two APIONE environment variables, then the same change shown in Python and cURL",
            square: true,
          },
        },
        {
          kind: "text",
          title: "131 models, narrowed to the right one",
          body: "The catalog compares models by task, price and context. Search, vendor and context filters shrink the list as you type.",
          anchor: "model-catalog",
          nav: "131 models, one catalog",
        },
        {
          kind: "split",
          title: "Choose a price tier per model",
          body: "Each model page compares access tiers by price and uptime, so people pick a route with the numbers in front of them.",
          figure: {
            kind: "motion",
            file: "w6",
            durationSeconds: 8.2,
            alt: "The Claude Opus 4.6 page opening a dialog that compares four access tiers by input and output price",
            square: true,
          },
        },
        {
          kind: "text",
          title: "Pricing without the fine print",
          body: "One balance pays for chat, images, video and the API, with plans from pay-as-you-go to custom volume.",
        },
        {
          kind: "images",
          style: "single",
          images: [
            {
              file: "pricing.png",
              alt: "Three APIONE plans: pay as you go, subscription and custom",
              style: "inset",
            },
          ],
        },
        {
          kind: "split",
          title: "Navigation by job",
          body: "The Product menu splits Chat, Image & Video, API and Console, so each audience finds its path in one click.",
          figure: {
            kind: "images",
            style: "single",
            images: [
              {
                file: "product-menu.png",
                alt: "The Product menu listing Chat, Image & Video, API and Console",
                style: "menu",
              },
            ],
          },
        },
      ],
    },
    {
      anchor: "workspace",
      label: "The product",
      title: "A workspace where switching models costs nothing",
      paragraphs: [
        "Chat, images, video, API keys, usage and billing live in one sidebar and draw on one balance.",
      ],
      blocks: [
        {
          kind: "split",
          title: "One sign-in for everything",
          body: "Continue with Google, GitHub or a one-time email code. The same account works for chat, creation and the API.",
          figure: {
            kind: "images",
            style: "single",
            images: [
              {
                file: "sign-in.png",
                alt: "The APIONE sign-in dialog with Google, GitHub and one-time email code options",
                style: "sign-in",
              },
            ],
          },
        },
        {
          kind: "text",
          title: "Ask, then answer",
          body: "One composer for every model. The answer streams in place, with the model named on every reply.",
        },
        {
          kind: "motion",
          file: "p1",
          durationSeconds: 7.9,
          nativeAspect: true,
          webm: true,
          alt: "A prompt typed into the APIONE workspace and Claude Sonnet 4.5’s answer streaming in",
        },
        {
          kind: "split",
          title: "Switch models mid-thread",
          body: "Pick Gemini 3 Pro from the picker and ask a follow-up. The new model reads the whole conversation, so nothing is re-explained.",
          anchor: "switching-models",
          nav: "Switching mid-thread",
          figure: {
            kind: "motion",
            file: "p2",
            durationSeconds: 10.3,
            nativeAspect: true,
            webm: true,
            alt: "The model picker switching a conversation from Claude Sonnet 4.5 to Gemini 3 Pro mid-thread",
          },
        },
        {
          kind: "text",
          title: "Every state, designed",
          body: "Generating, failed and preview replies each get their own message and a clear next step.",
        },
        {
          kind: "images",
          style: "states",
          images: [
            {
              file: "state-generating.png",
              alt: "Mobile chat while a reply is generating, with a Stop generating button",
              style: "inset",
            },
            {
              file: "state-failed.png",
              alt: "Mobile chat showing a “Response failed” message with a Retry button",
              style: "inset",
            },
            {
              file: "state-preview.png",
              alt: "Mobile chat showing a preview reply that points to the live app to run the prompt",
              style: "inset",
            },
          ],
        },
        {
          kind: "text",
          title: "One prompt, three models",
          body: "Image and video creation can run one prompt on several models side by side. Keep the best take.",
        },
        {
          kind: "motion",
          file: "p3",
          durationSeconds: 10.2,
          alt: "One prompt producing three results from Veo 3.1, Wan 3.0 and Vidu Q3, with the Wan 3.0 one kept",
        },
        {
          kind: "split",
          title: "An API key in one move",
          body: "Name it, create it, copy it. The full key appears once, then folds into the list, masked.",
          anchor: "keys-and-billing",
          nav: "Keys, usage and billing",
          figure: {
            kind: "motion",
            file: "p5",
            durationSeconds: 7,
            nativeAspect: true,
            webm: true,
            alt: "Creating an API key named Support bot, copying it once and seeing it added to the key list",
          },
        },
        {
          kind: "text",
          title: "One base URL per protocol",
          body: "The API keys page opens with the base URL for each protocol, OpenAI, Anthropic or Google, ready to copy. Pair it with a key and an existing app is connected. Together with one-step keys, this cut the time to a first successful API call from 40 minutes to under 10.",
        },
        {
          kind: "images",
          style: "single",
          images: [
            {
              file: "base-urls.png",
              alt: "“Replace Base URL to connect” panel showing https://api.apione.ai/v1 with OpenAI, Anthropic and Google tabs",
              style: "inset",
            },
          ],
        },
        {
          kind: "text",
          title: "Routing tiers per key",
          body: "Keys can use a specific routing tier, and every model links straight to its catalog prices.",
        },
        {
          kind: "images",
          style: "single",
          images: [
            {
              file: "key-routing.png",
              alt: "The discount and routing table listing models, providers, types and pricing links",
              style: "inset",
            },
          ],
        },
        {
          kind: "text",
          title: "Spend, explained",
          body: "Usage filters by range and source, breaks requests down by day, and keeps a full request log. With credit-based plans, teams see their spend before they hit a limit, which lifted free-to-paid upgrades by 18%.",
        },
        {
          kind: "motion",
          file: "p6",
          durationSeconds: 8.2,
          nativeAspect: true,
          webm: true,
          alt: "The usage dashboard filtered to the last 7 days and chat only, then the request log",
        },
        {
          kind: "split",
          title: "Top up in seconds",
          body: "Pick a preset or type an amount. The balance updates as soon as checkout completes.",
          figure: {
            kind: "motion",
            file: "p7",
            durationSeconds: 7,
            nativeAspect: true,
            webm: true,
            alt: "Selecting $50, entering a custom $120 and the balance updating to $144.80",
          },
        },
      ],
    },
    {
      anchor: "outcome",
      label: "Outcome",
      title: "The impact, and what I learned",
      paragraphs: [
        "I designed the website and the workspace from scratch. The site is live at apione.ai, and all seven workspace screens are designed for desktop, tablet and mobile.",
      ],
      blocks: [
        {
          kind: "impact",
          stats: [
            {
              value: "<10 min",
              label: "Time to a first successful API call, down from 40 minutes",
            },
            {
              value: "+18%",
              label: "Free-to-paid upgrades after credit plans and the live usage view",
            },
            {
              value: "131",
              label: "Models from 10 providers, behind one account and one API",
            },
          ],
          note: "Time to first call and upgrades are results reported for the project. The model count is from the design period, and the catalog has grown since.",
          links: [
            { label: "APIONE website", url: "https://apione.ai" },
            { label: "APIONE model catalog", url: "https://apione.ai/en/models" },
          ],
        },
        {
          kind: "points",
          points: [
            {
              title: "Make the product the hero",
              body: "A working composer explained more than any feature grid.",
            },
            {
              title: "Price is not a moat",
              body: "When everyone promises provider prices, the experience is the difference.",
            },
            {
              title: "Motion earns attention",
              body: "Short loops of real UI did the job of long explanations.",
            },
          ],
        },
      ],
      nav: "What I learned",
    },
  ],
} satisfies CaseStudyStory;
