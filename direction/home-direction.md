# Exotic Motors Midwest — HOME — art direction (ticket #49515)

Directed 2026-12-02 by the art-director agent. No markup. The builder is `designer`; `design-critic` reviews against this file; Gate 5 is Alex's.
Design system: canonical `/Users/alex/Desktop/WORK/design_dna/TASTE.md` (Mac path won; no project-local copy).
Copy: the brief's **Home tab, verbatim** (claude.ai artifact 5e6NC5Y6T3iUQBGethLZ1q, read 2026-12-02). Not a word added beyond the alt text and the disclosure line named below.

---

## 1. Design Read

- **Deliverable / audience / family:** Home of a five-page non-inventory brand site, for a busy Kansas City owner of a $35k–$250k car (doctor, attorney, business owner) who has never consigned. Family: *working-facility dossier* — a dark studio site that shows the place and the method, not glamour.
- **Mandate:** REDESIGN by explicit direction (port the approved v1). Carried through untouched, first:
  ground `#0B0C0E` / studio `#060607` / surface `#131518`; accent `#EB0014` (primary action only); text `#F3F3F1`, muted `#A4A8AE`; Archivo throughout, wide stretch for display; 2px radius; spacing, motion and easing tokens from `index.html :root`; header (logo · nav · phone · red **Get my valuation**); the vertical form card; the offer drawer; the full-bleed sticky photo break (`.vbreak`); the make list (`.buy-list`); the closer.
  **Not carried from v1:** the six reviews (unverified, one names a person); "Recently purchased" rail (a results section, banned); the "Why us" copy naming the owner; the 3-step "How it works" (different business: v1 is buy-outright, Home is auction consignment).
- **Dialect:** brief-derived. No stored dialect. The system is v1's own language, ported as is. `auction-editorial` is **not** used (Alex has not named it). No mono micro-labels, no hairline-spec plates.
- **Dimensionality:** SUPPORT. Only scroll-linked layout (CSS sticky) and v1's entrance tokens. No scene, no scrub, no pin-with-timeline. The page reads complete with JS off and under reduced motion.
- **Grammar (DNA36):** *chaptered argument.* Ten copy sections are set as eight masses, in the client's own order of argument: market changed → the work is the obstacle → we do it → for a known fee. Two full-bleed real photographs are the chapter breaks.
- **Lenis:** mandatory from the first commit. v1 does **not** ship it yet. Use `anchors: true` and do not construct it under reduced motion. Put `data-lenis-prevent` on the drawer and the make-list figure if it scrolls. Use `gsap.ticker` with `autoRaf:false` only if GSAP is present; v1's `motion.js` is plain JS, so stay on Lenis's own RAF.

## 2. Concept

> **The dealer's $20,000 becomes the owner's money because we do the work, so the page shows that work as an inventory of things the owner will never have to touch: theirs ends after four lines, ours keeps going.**

It could be wrong. If the page reads as "luxury cars in a nice building", it has failed. Every section carries the idea:
hero = the real place where the work happens · market = why the work is now worth doing · listing = the work, item by item · easy button = the work changes hands · fee = the price of the work, known · facility = where the car waits while the work is done · who for = whose car · company + reviews = who does the work · close = hand it over.

## 3. Feeling curve (one line per act; no two adjacent acts share a feeling)

| # | Act | Feeling | What on screen causes it |
|---|---|---|---|
| 1 | Hero | *Provoked, then oriented* | "$20,000" in the headline next to a real building with five real cars at its door |
| 2 | Market changed | *Permission* | A black text band with no image, after a loud photo. The quiet is the point |
| 3 | Winning listing | *The weight of it* | Six requirements stacked like an inspection sheet. The instruments (lift, paint meter) take the largest slots |
| 4 | Easy button | **Relief (PEAK)** | The owner's column ends after four lines and stops. Ours keeps scrolling past it for fourteen |
| 5 | The fee | *Control* | One number slot, set as large as a headline: the fee, known before anything starts |
| 6 | Facility | *Safety* | The building itself, full-bleed, held still for a beat; the copy slides over it |
| 7 | Who it is for | *Recognition* | "Porsche" is first on the list. The owner finds their own car before any exotic |
| 8 | Company + reviews | *Trust in people* | A real person at the real door, "since 2009", then what real Google reviewers say |
| 9 | Close | *Ready* | The form, with the type at its quietest. The page stops here |

(Brief sections 8 and 9 are merged into one mass. Taken alone, "the company" and "reviews" give the same assurance twice, which makes one of them filler. Both blocks of copy are kept.)

## 4. Shot list — section by section, with the file for every slot

Paths: `SF90/` = `exotic motors midwest photos/SF90 Photos new picts(1)/`. All the SF90 frames are 6900 px client originals; export at 2400w (desktop) and 1200w (mobile). Only tonal grading is allowed: exposure and contrast. No compositing, no sky replacement, no mirroring, because the EM letters and the address on the glass are real (CP8).

**1 · HERO — shot: REVEAL (wide establishing)**
- Copy: H1 "Why let a dealer make $20,000 on your car?" · lead · text link "See how it works" · "Prefer to talk? (816) 608-8579". The **Get my valuation** submit sits in the form card.
- Image: **`SF90/_MG_8515-3.jpg`** shows the warm low sun, the black walls and five cars at the door: Audi R8, Ferrari SF90, McLaren 750S, and two 911 Turbo cabriolets. It beats `_MG_8493-2` because there is less blown sky and more calm dark wall.
- Why the composition differs from v1: no real frame has v1's "cars grouped left, calm zone for type". The sky is bright and the asphalt busy, so type cannot sit on the plate. The structure holds (cars left, vertical form card right). **Desktop ≥1181:** the H1 (2 lines) and the lead sit top-left on studio black. Below them, the plate runs from the left viewport edge to about 74% of the width, cropped x 0.04–0.94 / y 0.00–0.84, with its lower edge feathered into `#0B0C0E` (no hard edge; U-hard-edge rule). v1's 370px form card stands in the right column, top-aligned with the H1. Eye path: $20,000 → the door → the card. **641–1180:** the plate goes full width at 16:9, with the card below it. **≤640:** H1 and lead on black, then the plate at 4:5 cropped x 0.22–0.75 (gable, SF90 and white 911 centred), then the card. The mobile crop is authored separately, never inherited from desktop.
- **CONFIRM, visible:** the "$20,000" carries a dashed red underline and a small "CONFIRM" tag in the concept build. The fallback H1 is ready in the brief: "Keep what a dealer would make on your car."
- Motion: v1 hero tokens (`--m-hero-*`, 1.7 s budget, the form never waits). The plate gets v1's `--m-drift` on exit only.
- Alt: "Audi R8, Ferrari SF90, McLaren 750S and two Porsche 911 cabriolets outside the Exotic Motors Midwest building in Kansas City."

**2 · THE MARKET CHANGED — shot: INTERRUPTION (cut to black)**
- Copy verbatim. No image (the brief says so). A narrow measure, about 60ch, set off-centre left. The last line, "What owners still need is someone to do it properly.", is set as its own paragraph at lead size: it is the hinge into section 3.
- 0.6 vh. Nothing moves except v1's line-rise.

**3 · WHAT A WINNING LISTING TAKES — shot: MACRO (the instruments)**
- Copy verbatim. Six items, the closing line, and the link "See the full process" (to How It Works).
- **Not six equal photo tiles (CP7).** Five of the six photos do not exist. Build it as an inspection sheet: six numbered rows, two of them with large media slots, and the order changed so the lift and the paint meter lead, as the brief's design note asks.
  - **Undercarriage photos taken on a lift** → large slot, 4:3. **Slot: client to supply** (car on the lift).
  - **Paint meter readings** → large slot, 4:3. **Slot: client to supply** (gauge on a panel). No invented readings anywhere.
  - **Professional photography, and a lot of it** → a contact strip of five real frames from the client's own shoot, small and in sequence, which makes "a lot of it" literal: `SF90/_MG_8143.jpg`, `SF90/_MG_8304.jpg`, `SF90/_MG_7958-2.jpg`, `SF90/_MG_8229.jpg`, `SF90/_MG_7846.jpg`.
  - **Tire wear measurements** → row only, with a small slot. **Slot: client to supply** (tread gauge).
  - **A proper driving video** → row with a 16:9 slot. **Slot: client to supply** (video, muted loop + poster).
  - **Someone answering bidder questions all week** → row only, no image (a human act; a stock picture would be a lie).
- **Fallback (ships without process photos):** the slots collapse and the section becomes six typographic rows plus the SF90 strip. It must read finished in that state. In the concept build, the slots are visible: surface `#131518`, a 1px dashed line, a label "Photo: car on the lift — client to supply".
- 1.4 vh.

**4 · THE EASY BUTTON — shot: DOLLY (tracking past the work) — PEAK + SIGNATURE**
- Section label: "The easy button" (the client's phrase). H2 "Let us handle all of it".
- Two columns, very unequal, as the brief's note asks. Left, **Your part** (4 lines). Right, **Our part**: the brief's list split at its commas into 14 rows: valuation · detailing · service · photography · video · inspection readings · writing the listing · working with the auction platform · answering every bidder · showing the car in person · financing for buyers · title · payment · shipping. This splits the existing sentence; it adds no words.
- **Signature move: "the column that stops."** *Your part* is `position: sticky` and holds still once its four lines are read. *Our part* keeps travelling past it for about 1.2 viewports. The owner feels the imbalance in the scroll instead of reading about it. Lowest method: CSS sticky, no JS.
- Mobile: *Your part* becomes a compact sticky strip under the header (4 items, 2×2, 14px+). *Our part*'s 14 rows scroll beneath it. The strip releases at the section's end.
- Reduced motion: identical. Sticky is layout, not animation.
- Silence before it: section 3 ends on its link, followed by one `--sec-y` of empty ground. Section 4 gets the most scroll on the page.
- 1.8 vh. This is the asset budget: the peak spends scroll, not imagery.

**5 · THE FEE — shot: PUSH-IN (to one number)**
- Copy verbatim. Link "Compare your options" (to Why Consign).
- A figure slot set at display size beside the H2: **"$—"** plus the tag "Fee: CONFIRM" (CP4, unmistakably a placeholder). When the fee is confirmed, it replaces the slot and becomes the strongest line on the page.
- No image. 0.8 vh.

**6 · FACILITY BAND — shot: RELEASE → REVEAL (held frame)**
- Image: **`SF90/_MG_7867.jpg`**. The SF90 is in profile in front of the barn-wood gable with the EM letters, in sun. It is a medium shot, against the wide hero, so the subject distance changes. Use v1's `.vbreak`: full-bleed and sticky for about 0.8 vh, with **no type on the frame** (the centre is the car and the logo). Desktop crop: centred, y 0.05–0.95. Mobile: 4:5, x 0.22–0.78 (gable and the car's cabin to tail; the nose may leave the frame). Authored separately.
- The copy panel (H2 "A 10,000 sq ft showroom built to present and protect your car", body, link "Tour the facility") rises over the held frame on surface `#131518`, offset left, as v1's section-over-vbreak does. Right side of the panel: a **16:9 video slot "Facility walk-through — client to supply"**.
- Interior: **slot: client to supply** (showroom interior). It is not generated: GI3 forbids a generated version of the premises.
- 1.0 vh plus the overlap.

**7 · WHO IT IS FOR — shot: ORBIT (one car per viewpoint, swapped)**
- Copy verbatim. v1's `.buy-list` make rows, with the brief's order, Porsche first. Each row opens the valuation drawer with its make prefilled. Fifth row: "Exotic & collector — Ferrari, Lamborghini, McLaren, Aston Martin, Bentley" (Aston Martin added to match the Home copy).
- Figure: one plate. On row hover or focus it swaps per make, exit before enter (one state at a time). Touch shows the Porsche plate statically.
  - Porsche → `assets/gen-911.jpg` (**generated, disclosed**, existing)
  - Mercedes-AMG → `assets/gen-amg.jpg` (**generated, disclosed**, existing)
  - BMW M → **generate (disclosed)**: same studio, camera height, focal length, floor and light as gen-911/gen-amg (one base). An M3/M4 Competition in a non-signature colour. No plates, no badges legible as text (GI4).
  - G-Wagon / luxury SUV → **generate (disclosed)**: same base. A G 63 in a dark solid colour.
  - Exotic & collector → **`SF90/_MG_8479-2.jpg`** (real: McLaren 750S with the SF90). Grade it into the dark plate; crop it to the McLaren.
- **No Corvette** anywhere, in the images or in the alt text.
- 1.1 vh.

**8 · THE COMPANY + REVIEWS — shot: PUSH-IN (to a person)**
- Left: **`SF90/_MG_8626.jpg`** at 4:5, crop x 0.22–0.78. A team member at the showroom door, by the SF90. **No caption, no name**, not in the alt text or the file name either. Alt: "A member of the Exotic Motors team beside a Ferrari SF90 at the showroom door."
- Right: H2 "In the exotic car business since 2009", body, link "About us". Below that, in the same mass: H3 "What owners say" and a **live Google reviews slot**, real reviews pulled from the profile. No hard-coded star rating. If any figure is shown statically, it reads "4.4 · 17 Google reviews · as of Nov 16" (CP5). In the concept build it is a visible slot: "Google reviews — pulled live — CONFIRM".
- 1.3 vh.

**9 · CLOSE — shot: RELEASE (the page lands)**
- Copy verbatim. H2 "Find out what your car should bring", body, the inline form, "Call (816) 608-8579". The success message comes from the brief.
- No image. This is v1's closer, with the type at its quietest. The footer follows. Its one plain line: "Studio images of the Porsche, Mercedes-AMG, BMW M and G-Wagon are generated artwork."
- 0.8 vh + footer 0.4.

## 5. Peak and signature

- **Peak:** §4, The Easy Button. It takes the most scroll (1.8 vh) and has silence in front of it. It spends no imagery.
- **Signature move:** *the column that stops.* The owner's four-line column pins and goes still while our fourteen items keep travelling past it. It is bespoke to this argument. v1 spent a sticky photo break, left-masked hero lines, staircase step cards, curtain reveals and a rail, and none of those is reused as the signature.

## 6. Budgets (1440×900)

- Per act (vh): 1.0 · 0.6 · 1.4 · **1.8** · 0.8 · 1.0 · 1.1 · 1.3 · 1.2 → **page ≈ 10.2 vh**. Mobile ≈ 16 screens.
- **Stated yield (fix pass, 2026-12-02).** As built and measured at 1440×900: 1.00 · 0.71 · 2.13 · 2.12 · 0.53 · 2.26 · 1.40 · 1.34 · 1.34, footer 0.50 → **page 13.3 vh (11,991 px)**, 3.1 vh over the 10.2 budget. Mobile 390×844: 12,410 px ≈ 14.7 screens, inside the 16. Where it goes:
  - §3 at 2.13 (budget 1.4). The fix pass set the large slots to 16:9 at ~37% width, the video and tread slots to 320 px, and gave the strip both columns (frames 222 × 279). What is left is five rows with real media plus the head; under 1.6 would mean slots smaller than the photos they wait for. Yielded; it reads level with §4 rather than over it.
  - §4 at 2.12 (budget 1.8), and §4 + §5 together 2.65 on one raised ground. The peak is now the longest *reading* block on the page; it is not the longest section by a few pixels over §3, and the §4/§5 ground is shared on purpose so the two read as one act.
  - §6 at 2.26 (budget 1.0). 0.92 vh of that is the frame scrolling in under the header before it can pin, which every full-height sticky band pays; the clean hold is 0.55 vh as directed and the panel is 0.79.
  - §2 0.71 and §5 0.53 came in under budget; §7–§9 are within 0.3 of theirs.
- Hero image: ≤ 380 KB AVIF / ≤ 480 KB JPEG at 2400w; mobile ≤ 220 KB. **LCP ≤ 2.5 s** on 4G (the hero plate is the LCP element, preloaded).
- Largest asset: the facility band at 2800w, ≤ 450 KB AVIF.
- First load ≤ 1.5 MB; everything below the hero is lazy. Page total ≤ 3.5 MB, excluding the future walk-through video, which is streamed with a poster and never autoplays sound.

## 7. Technique offers (offers for Alex, not choices)

1. **CSS scroll-driven "done" state on Our part** (`animation-timeline: view()`). Each of the 14 rows turns from muted to full text as it crosses the reading line, so the work visibly gets done as you scroll. Serves the clause "ours keeps going". Cost: about 20 lines of CSS, progressive (Safari falls back to full text). Reduced motion: all rows full text. Mobile: same.
2. **Facility walk-through as a muted loop in the §6 panel slot**, once the client supplies it. Serves "where the car waits". Watch it as a plain loop first (MJ12); if the footage is weak, use a still. Cost: one ≤ 4 MB H.264/AV1 file with a poster. Reduced motion: the poster only. Mobile: the poster plus a tap to play.

## 8. Rejected, and why

- **v1's generated studio trio as the Home hero.** It is approved and composed for the layout, but it is the sell page's image, and it says "a car buyer". The brief says the site must feel like a working facility, and that the building is the advantage. The real building wins the first screen.
- **A generated showroom, lift or paint-meter scene.** GI3: the premises and the process must be real. These are slots, and the page survives without them.
- **Six equal photo tiles in §3.** CP7: the grid would demand five photos that do not exist. Changed to a sheet with two large slots.
- **Type over the hero photo, or a scrim to force it.** The real frame has no calm zone. Moving the type onto black is honest; a heavy scrim would grey out the building.
- **Type centred on the facility band (v1 vbreak style).** It would cover the car and the EM letters. The copy rises over the frame instead.
- **Porting v1's reviews, "Recently purchased" rail and "Why us".** Unverified reviews, a banned results section, and a named person.
- **Equal-width Your/Our columns, or icons per item.** The imbalance is the message. Icons would add a voice and make the 14 items look like features.
- **A results counter, "cars sold", star badge or trust-pill row.** These are banned, unsourced, or both.
- **auction-editorial furniture** (mono labels, spec plates, hairline catalogue). Alex has not named it, and v1 does not use it.
- **Pinned GSAP timelines or scrubbed sequences.** No material earns them, and sticky does the peak's job at the lowest method.

## 9. Open items needing a call (facts, not taste)

- `$20,000` headline: client to confirm, or switch to the brief's fallback.
- Fee figure: client to confirm (§5 slot).
- Google reviews: wire the live feed. No static rating without its date.
- Process photos (lift, paint meter, tread gauge, studio), the driving video, the facility walk-through and the showroom interior: client to supply.
- BMW M and G-Wagon generations: per GI1 these need Alex's go-ahead before any fal spend. Prompt from the gen-911/gen-amg recipe (`assets/gen-provenance.json`) so the four share one base.
- SF90 shoot: confirm that Exotic Motors commissioned it and holds the usage rights, because §3 presents it as "our photography".
- Founding year: the copy uses 2009, as the brief does. The client's "20th anniversary" remark conflicts and stays out.
