# roadbird.app

The Roadbird website: landing pages, Privacy Policy and Terms of Use. Next.js, exported as static files.

```sh
npm install
npm run dev     # http://localhost:3000
npm run build   # static site in out/
```

A push to `main` builds and publishes it to https://roadbird.app (`.github/workflows/deploy.yml`, GitHub Pages).

- `app/`: one folder per page. `content/`: the wording of the Privacy Policy and Terms.

## Blog

`/blog` lists posts and `/blog/<slug>` shows one. Each post is a Markdown file in `content/blog/<slug>.md`, read at build
time (`lib/blog.ts`). The review app in roadbird-blog-news commits these files when a draft is approved and posted, and
the push to `main` publishes them.

```md
---
title: "Hunter 350 vs Rebel 300: which one for you?"
slug: "hunter-350-vs-rebel-300"
description: "Under 155 characters, used as the meta description and on the card."
date: "2026-12-21"
pillar: "comparison"
keyword: "hunter 350 vs rebel 300"
readTimeMin: 5
sources:
  - title: "Article the facts came from"
    name: "Autocar India"
    url: "https://..."
---
# Title (dropped: the page prints the title itself)

Body in Markdown. Tables work; raw HTML is shown as text.
```

Photos chosen in the review app are saved as `public/img/blog/<slug>-<n>.jpg` in the same commit, placed in the body as
`![alt](/img/blog/<slug>-1.jpg)` and listed in the front matter with their credit and licence:

```md
images:
  - src: "/img/blog/hunter-350-vs-rebel-300-1.jpg"
    alt: "Royal Enfield Hunter 350, side view"
    width: 1280
    height: 853
    credit: "Jane Doe"
    creditUrl: "https://commons.wikimedia.org/wiki/File:..."
    license: "CC BY-SA 4.0"
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0"
    source: "wikimedia"
```

Each listed image is shown as a figure with its credit; the first is the card thumbnail and the share image. An image the
front matter doesn't list is shown as its alt text, and a listed file missing from `public/` fails the build.

Values are JSON-quoted; `slug` must match the file name. A file that doesn't fit this shape fails the build with its
name, so the live site keeps the last good version. With no posts, `/blog` says the first posts are on their way.
- `components/screens.tsx`: the phones on the home page, showing the app in its light theme; `components/phone.tsx` is the phone and the pieces lifted out of it.
- `components/scenes.tsx`: the animated scenes. Each one draws itself from its progress (0 to 1); `still` is the moment shown when motion is turned off.

## Community riders' faces

The home page shows made-up riders as letters until real ones are added. To show community riders:

1. Only riders who said yes. Put a square photo of each (about 400 px, JPEG or WebP) in `public/img/riders/`.
2. Add `public/img/riders/riders.json`: `[{ "name": "Priya", "photo": "priya.jpg" }]`, first names only, in the order
   they should appear (the first one hosts the ride and leaves the coffee tip).
3. Build. Their faces and first names replace the letters on the hosted ride, the group map's chips and pins, and
   a "… already ride with us" row at the end. Remove someone from the file and they're gone from the next build.
