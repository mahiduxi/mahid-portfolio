---
# HOW TO ADD A CASE STUDY
# 1. Copy this file to src/content/case-studies/<slug>.mdx (the file name becomes the URL: /work/<slug>).
# 2. Put media in public/case-studies/<slug>/: cover.jpg (required), cover.mp4 + cover.webm (optional loop).
# To make the loop files from any video:  npm run media:loop -- path/to/video.mov <slug>
# 3. Run:  npm run media   (records image sizes and blur placeholders in src/content/media.json)
# 4. Set draft: false when it's ready to go live. Drafts only show while SITE_LIVE is not "true".
# Files starting with "_" are ignored.
#
title: "One-line headline of the result"
client: "Client name"
cardLine: "Four or five words after the name on the card" # optional; the title is used without it
clientLogo: "/case-studies/<slug>/logo.svg"
status: "Shipped" # Shipped | Concept | Handed Off
year: 2026
role: "Product Designer"
timeline: "2026 Q1 – Q2"
platform: "Web app"
summary: "One to two sentences: the problem, what you did, and the result. Used for search results, cards and llms.txt."
outcomes: ["-30% time to complete X", "Shipped to 10k users"] # optional
cover:
  image: "/case-studies/<slug>/cover.jpg"
  alt: "Describe what the cover shows"
  focus: "50% 50%" # optional: which part of the image stays in view when cropped
  video: "/case-studies/<slug>/cover.mp4" # optional
  videoWebm: "/case-studies/<slug>/cover.webm" # optional
cardTint: "panel" # optional: panel | panel-light
order: 1
draft: true
---

## TL;DR

…

## Overview

…
