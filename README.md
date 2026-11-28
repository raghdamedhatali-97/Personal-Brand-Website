# Personal Brand Website

The landing page for **Raghda Ali · Finance systems for startups**: FP&A and finance automation for startup founders in the Gulf. One page that sells five services and ends in a "Book a call" button (Calendly).

Tagline: *Finance that runs. So you can build.* Style: soft product look (pale grey canvas, white cards, violet and orange accents, Inter Tight + Inter), inspired by the layout of a SaaS landing page on Dribbble.

The repo also keeps the animation kit from [ClaudeAnimationBase](https://github.com/JohnHeibel/ClaudeAnimationBase) by John Heibel (MIT). The new landing page doesn't use it.


## What's here

| path | what it is |
|---|---|
| [site/](site/) | **The website.** Plain HTML, CSS and a few lines of JS, no build step. This folder is what gets published. |
| [site/index.html](site/index.html) | All the page content. Search for `EDIT:` and `YOUR-` to find what to personalise. |
| [site/styles.css](site/styles.css) | The look, built from the brand tokens in BRAND.md. |
| [site/main.js](site/main.js) | Footer year and a gentle fade-in as sections scroll into view (off for "reduce motion"). |
| [BRAND.md](BRAND.md) | **The brand identity**: positioning, logo, colour, type, layout, voice and how to apply it to LinkedIn, proposals and email. |
| [site/brand.html](site/brand.html) | A one-page visual brand board (open `/brand.html` on the site). |
| [site/assets/brand/](site/assets/brand/) | Logo files: wordmark, reversed wordmark, mark and light mark (SVG, letters outlined). |
| [tools/deslop.py](tools/deslop.py) | SlopMonster's copy checker. `npm run slop` scores the site's text for AI-writing tells; GitHub runs it on every push. |
| [serve.mjs](serve.mjs) | Local preview server for the site |
| [.github/workflows/pages.yml](.github/workflows/pages.yml) | Publishes `site/` to GitHub Pages |
| [src/](src/), [render.mjs](render.mjs), [studio.html](studio.html), [ANIMATION_GUIDE.md](ANIMATION_GUIDE.md) | The animation kit (not used by the landing page) |

## Before you publish

Open [site/index.html](site/index.html) and:

1. **Replace the example results.** Every figure marked `data-example` ($3M, 10→3, 40 h, 18 mo) is made up. Put in real results, then delete `class="has-examples"` from `<body>` to remove the red draft banner.
2. **Add your Calendly link** in place of every `https://calendly.com/YOUR-LINK`.
3. **Add your email and LinkedIn** (`YOUR-EMAIL`, `YOUR-HANDLE`).
4. **Fill the About section**: years, industries, city, languages (the `[bracketed]` text).
5. **Add your photo** as `site/assets/photo.jpg` (portrait, at least 800 × 1000 px). Until then a grey placeholder shows.
6. Check the tools listed in the FAQ match the ones you use.

Preview: `npm run site`, then open http://localhost:8080. Check the copy: `npm run slop`.

## Publish it (GitHub Pages)

1. Merge into `main`.
2. In the repo on GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Every push to `main` then publishes the `site/` folder to `https://raghdamedhatali-97.github.io/<repo-name>/`. A custom domain can be added on the same Settings page.

## Change the animation

Open the repo in Claude Code and ask, for example:

> Read ANIMATION_GUIDE.md, then change the hero animation in src/scenes/hero.js so Clawd builds a tower of coins instead of watering bars. Keep it an 8-second seamless loop.

Then re-render it into the site:

```bash
npm install
npm run sheet     # contact sheet of the animation → out/check/hero.jpg (look before rendering)
npm run hero      # renders the video and poster into site/assets/
```

You need Node.js, Chrome or Chromium, and ffmpeg. If Chrome isn't found, add `--chrome=<path>` to the commands in package.json or set `CHROME_PATH`. On a machine without a GPU (a laptop with integrated graphics, a cloud container), add `--soft-gl`.

### Lite mode

This repo adds a `--lite` flag to the renderer (and `?lite` to studio.html). It swaps p5.brush's watercolour fills, by far the most expensive mark, for flat translucent washes. Without a GPU that takes a frame from about 30 seconds to about a tenth of a second, at the cost of some pigment texture. The hero scene is painted with washes only, so it looks the same either way. `npm run hero` uses lite mode; drop `--lite` for the full watercolour look on a machine with a GPU.

## Credits

- Animation kit: [ClaudeAnimationBase](https://github.com/JohnHeibel/ClaudeAnimationBase) © 2026 John Heibel, MIT licence (see [LICENSE](LICENSE)). Built on p5.js and p5.brush.
- Copy checker: [SlopMonster](https://github.com/ItsssssJack/SlopMonster) © 2026 Jack Roberts, MIT licence (tools/SLOPMONSTER_LICENSE).
