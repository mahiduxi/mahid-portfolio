import type { CaseStudyStory } from "@/lib/case-study-story";

// Copy and section order from the final APIONE case study design.
export const apioneStory = {
  mediaDirectory: "/case-studies/apione",
  collaborators: "2 Engineers",
  sections: [
    {
      anchor: "overview",
      label: "Overview",
      title: "What is APIONE?",
      paragraphs: [
        "APIONE is an AI gateway: one account and one API for 131 models from 10 providers, including Claude, GPT, Gemini, Veo and Kling. People chat, create images and video, or build on the API, and pay what the providers charge.",
        "I designed both sides of it: the marketing website that explains the product, and the workspace where people use it.",
      ],
      blocks: [
        {
          kind: "points",
          points: [
            {
              title: "Two surfaces",
              body: "A marketing site and a product workspace on one design system.",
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
              alt: "APIONE landing page, with the model picker and chat composer",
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
              alt: "Model and provider choices grouped in the APIONE composer",
              style: "inset",
            },
          ],
        },
        {
          kind: "text",
          title: "Low prices weren’t the story",
          body: "The client’s first draft led with “official price, zero markup”. OpenRouter and Vercel AI Gateway already promise the same. The site had to prove something harder: one account for everything, with nothing lost when you switch.",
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
        "I reviewed the client’s demo, close competitors such as Poe and OpenRouter, and the references they admired: Stripe, Linear, Vercel and OpenAI. One idea kept surfacing. If a single composer can switch models, make media and call the API, it can replace the feature list.",
      ],
      blocks: [
        {
          kind: "points",
          points: [
            {
              title: "Show, don’t list",
              body: "Each section demos a real interaction instead of an icon grid.",
            },
            {
              title: "One black per area",
              body: "A single dominant action keeps every view calm.",
            },
            {
              title: "Short copy",
              body: "Headlines under six words and one sentence of body.",
            },
          ],
        },
        {
          kind: "motion",
          file: "w1",
          label: "One box, every model",
          alt: "The APIONE composer switches between AI models and creation modes",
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
            label: "One line changes",
            alt: "A code comparison highlights the base URL change",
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
            label: "Failover",
            alt: "A request switches to a secondary provider after a timeout",
          },
        },
        {
          kind: "split",
          title: "Claude Code in two lines",
          body: "The Claude API page gets developers running with two environment variables and one command, with the token kept masked.",
          figure: {
            kind: "motion",
            file: "w4",
            label: "Claude Code",
            alt: "The Claude Code setup instructions and copy interaction",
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
          kind: "motion",
          file: "w5",
          label: "Models catalog",
          alt: "Search and filters narrow the APIONE model catalog",
        },
        {
          kind: "split",
          title: "Choose a price tier per model",
          body: "Each model page compares access tiers by price and uptime, so people pick a route with the numbers in front of them.",
          figure: {
            kind: "motion",
            file: "w6",
            label: "Access tiers",
            alt: "A model detail page compares routing tiers",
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
              alt: "APIONE pricing options and their included features",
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
                alt: "Product menu with Chat, Image & Video, API and Console links",
                style: "menu",
              },
            ],
          },
        },
        {
          kind: "text",
          title: "Built for every screen",
          body: "Every page was designed and checked at desktop, tablet and mobile widths.",
        },
        {
          kind: "images",
          style: "responsive",
          images: [
            {
              file: "website-tablet.png",
              alt: "The APIONE landing page at tablet width",
              style: "tablet",
            },
            {
              file: "website-mobile.png",
              alt: "The APIONE landing page at phone width",
              style: "phone",
            },
          ],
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
                alt: "APIONE sign-in with Google, GitHub and email options",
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
          label: "Ask, then answer",
          alt: "A prompt is sent from the composer and an answer streams into the conversation",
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
            label: "Switch models",
            alt: "A user switches models and continues the same conversation",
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
              alt: "Mobile conversation showing the generating state",
              style: "inset",
            },
            {
              file: "state-failed.png",
              alt: "Mobile conversation showing the failed generation state",
              style: "inset",
            },
            {
              file: "state-preview.png",
              alt: "Mobile conversation showing the preview state",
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
          label: "One prompt, three models",
          alt: "Three media results from the same prompt appear side by side",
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
            label: "API key",
            alt: "The workspace creates a demo API key and updates the list",
          },
        },
        {
          kind: "text",
          title: "One base URL per protocol",
          body: "The API keys page opens with the base URL for each protocol, OpenAI, Anthropic or Google, ready to copy. Pair it with a key and an existing app is connected.",
        },
        {
          kind: "images",
          style: "single",
          images: [
            {
              file: "base-urls.png",
              alt: "The API console lists base URLs for OpenAI, Anthropic and Google protocols",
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
              alt: "A routing-tier setting and catalog pricing links in API Keys",
              style: "inset",
            },
          ],
        },
        {
          kind: "text",
          title: "Spend, explained",
          body: "Usage filters by range and source, breaks requests down by day, and keeps a full request log.",
        },
        {
          kind: "motion",
          file: "p6",
          label: "Usage",
          alt: "The usage screen filters requests and shows spend and the request log",
        },
        {
          kind: "split",
          title: "Top up in seconds",
          body: "Pick a preset or type an amount. The balance updates as soon as checkout completes.",
          figure: {
            kind: "motion",
            file: "p7",
            label: "Top up",
            alt: "A billing dialog demonstrates adding credit to the APIONE balance",
          },
        },
      ],
    },
    {
      anchor: "outcome",
      label: "Outcome",
      title: "What shipped, and what I learned",
      paragraphs: [
        "The redesigned website is live at apione.ai, and all seven workspace screens are designed and checked at desktop, tablet and mobile widths.",
      ],
      blocks: [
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
