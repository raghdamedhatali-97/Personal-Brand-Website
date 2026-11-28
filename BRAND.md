# Raghda Ali · Brand identity

The single source of truth for how the brand looks and sounds: website, LinkedIn, proposals, decks and email.
Bracketed values are yours to confirm.

1. [Brand overview](#1-brand-overview)
2. [Logo](#2-logo)
3. [Colour](#3-colour)
4. [Typography](#4-typography)
5. [Layout and imagery](#5-layout-and-imagery)
6. [Voice and tone](#6-voice-and-tone)
7. [Applications](#7-applications)
8. [Do's and don'ts](#8-dos-and-donts)

---

## 1. Brand overview

**Name.** Raghda Ali, a personal brand. Founders hire a person they trust with their numbers, so the name is the brand. A studio or product name can come later (for example, for the finance automation offer) without a rebrand.

**Descriptor.** Finance systems for startups.

**Tagline.** Finance that runs. So you can build.

**Positioning.** FP&A and finance automation for startup founders in the Gulf and MENA. I build finance the way engineers build software: tested, documented, traceable, and made to run every month without me.

**Mission.** Give founders numbers they can raise, hire and spend on, every week.

**Vision.** Every early-stage founder in the region knows their runway as well as they know their product.

**Values**
- **Precision.** Every number ties back to an assumption someone owns.
- **Systems over heroics.** Build it once so it runs every month, not rebuild it every quarter.
- **Plain answers.** A founder should understand the model in five minutes.

**Personality.** Sharp · Technical · Direct · Calm.

**Audience**
- *Primary:* startup founders and CEOs, pre-seed to Series B, in Saudi Arabia, the UAE, Egypt and the wider region.
- *Secondary:* investors and operators who refer founders; finance hires who inherit the system.

**Services**
1. Budgeting & forecasting
2. Financial models (fundraising, three-statement, unit economics)
3. Reporting & dashboards
4. Finance automation (an operating system for the finance function)
5. Fractional FP&A & training

---

## 2. Logo

Files: [`site/assets/brand/`](site/assets/brand/). Letters are converted to outlines, so the files need no font installed.

| Version | File | Use |
|---|---|---|
| Wordmark | `wordmark.svg` | Website header, proposals, CV, email signature |
| Wordmark on dark | `wordmark-reversed.svg` | Ink or red backgrounds |
| Mark | `mark.svg` | Favicon, LinkedIn avatar, slide corner |
| Mark, light | `mark-light.svg` | Where an ink square is too heavy |

**The wordmark** is "Raghda Ali" set in Archivo Black (900) with tight tracking, ending in a red square full stop. The full stop is the brand's signature: decisive, finished, nothing left open.

**The mark** is an ink square with a white R and the same red square.

- **Clear space:** the height of the red square on every side.
- **Minimum size:** wordmark 96 px wide; mark 20 px.
- **Don't:** stretch it, recolour the full stop, round its corners, add shadows, or set it on a photo.

---

## 3. Colour

Swiss precision: black and white do the work, one red does the pointing.

| Name | Hex | RGB | Role |
|---|---|---|---|
| Ink | `#0A0A0A` | 10, 10, 10 | Text, rules, dark bands, footer |
| Paper | `#FFFFFF` | 255, 255, 255 | Page background |
| Stone | `#F2F0EB` | 242, 240, 235 | Quiet panels and alternate bands |
| Signal Red | `#D42E12` | 212, 46, 18 | The one accent: buttons, full stops, numbers, the final call-to-action band |
| Graphite | `#5C5C5C` | 92, 92, 92 | Secondary text on white |
| Ash | `#A3A3A3` | 163, 163, 163 | Secondary text on ink |

**In charts:** ink for actuals, graphite for budget or prior period, Signal Red only for the one number the chart is about.

**Accessibility (measured, WCAG 2.1):** Ink on Paper 19.8:1 · Ink on Stone 17.4:1 · Graphite on Paper 6.7:1 · Ash on Ink 7.9:1 · White on Signal Red 5.0:1 · Signal Red on Paper 5.0:1. All pass AA for normal text.

---

## 4. Typography

| Role | Font | Source |
|---|---|---|
| Display, headlines, numbers | **Archivo** (800, 900) | Google Fonts, OFL |
| Body and UI | **Inter** (400, 500, 600, 700) | Google Fonts, OFL |

| Element | Desktop | Mobile | Line height | Tracking |
|---|---|---|---|---|
| Hero headline (Archivo 900) | 104 px | 44 px | 0.92 | −0.045em |
| Section title (Archivo 800) | 60 px | 32 px | 1.02 | −0.035em |
| Big number (Archivo 900) | 76 px | 48 px | 1.0 | −0.045em |
| H3 (Archivo 800) | 26–30 px | 24 px | 1.1 | −0.02em |
| Body (Inter 400) | 17 px | 16 px | 1.6 | 0 |
| Label (Inter 600, caps) | 14 px | 13 px | 1.4 | +0.08em |

Headlines end with a red full stop when they are a statement. Use it once or twice per page, not on every heading.

---

## 5. Layout and imagery

- **Grid.** 12 columns, 56 px outer margin on desktop, 16 px on phones. Content aligns hard left.
- **Rules.** A 2 px ink rule opens every section; 1 px rules separate items inside it. Rules replace boxes and cards.
- **Numbers as images.** A result in giant Archivo is the main illustration. No stock photos of graphs or handshakes.
- **Photography.** One real portrait: natural light, plain background, shoulders up, looking at the camera. Black-and-white or colour, never filtered.
- **Charts.** Flat, ink and graphite with one red highlight. No 3D, gradients or pie charts.
- **Icons.** Avoid them. Numbered labels (01, 02, 03) do the same job and fit the grid.
- **Motion.** Sections fade up 18 px on scroll. Nothing loops or bounces. Respect "reduce motion".

---

## 6. Voice and tone

Our voice is **direct, exact and calm**.

| We are | We are not |
|---|---|
| Specific ("close the month in 3 days") | Vague ("optimise your finance") |
| Confident | Salesy |
| Plain English | Finance jargon |
| Honest about fit | Yes to everything |

| Context | Tone | Example |
|---|---|---|
| Website | Direct, founder-first | "Finance that runs. So you can build." |
| LinkedIn | Teacherly, quick | "Your runway number is only as good as your hiring plan. Model the hires first." |
| Proposal | Clear, scoped | "Fixed fee: [amount]. Delivered in four weeks. Two revision rounds." |
| Email | Warm, short | "Here's the model. The three numbers to watch are on the first tab." |

**Rules:** active voice; sentences under 20 words; numbers over adjectives; only publish numbers you can back up. Run `npm run slop` on website copy before publishing.

---

## 7. Applications

**Email signature**
```
Raghda Ali
Finance systems for startups
[email] · linkedin.com/in/[handle] · [website]
Book a call: [Calendly link]
```

**LinkedIn**
- Profile photo: the portrait (400 × 400), or `mark.svg` exported as PNG.
- Banner (1128 × 191): white, "Finance that runs. So you can build." in Archivo 900 on the left, a thin ink rule and the red square on the right.
- Headline: `Finance systems for startups · FP&A, investor models & finance automation for Gulf founders`
- Posts and carousels: white pages, Archivo headline, one big number per slide, red only for the key figure.

**Proposals and slides:** white background, 2 px ink rule under the title, Archivo action titles, Inter body, numbered sections, the mark bottom-right at 20 px.

---

## 8. Do's and don'ts

**Do**
- Keep pages mostly black and white; let red point at one thing per view.
- Lead with a number wherever you can back it up.
- Use rules and whitespace instead of boxes, shadows and cards.

**Don't**
- Use red for body text or long passages.
- Add a second accent colour, gradients, drop shadows or rounded corners.
- Mix in other fonts.
- Publish an example or unverified number.

---

### Quick reference

```
Colours  Ink #0A0A0A · Paper #FFFFFF · Stone #F2F0EB · Signal Red #D42E12 · Graphite #5C5C5C
Fonts    Archivo 800/900 (display) · Inter 400–700 (body)
Logo     "Raghda Ali" + red square full stop · min 96 px
Tagline  Finance that runs. So you can build.
Voice    direct, exact, calm
```
