# Exotic Motors Midwest: handoff (updated 2026-12-03)

This file is for picking the work up on another machine. Start a new Claude session in this repo and say: "read HANDOFF.md and continue".

## Two jobs in this repo

### 1. Sell-your-car page: LIVE, do not break
- `index.html` is v1, the dark page, in production at sell.exoticmotorsag.com.
- `v2.html` is the white version in the client's branding. It is noindex, and v1 was chosen instead.
- Preview: https://sigovs.github.io/Exotic-Motors-Midwest-/

### 2. Full brand site: IN PROGRESS (ticket #49515)
- 5 pages, no inventory. The business is auction consignment: the dealership preps the owner's car, documents it and lists it on BaT / Cars & Bids for a fee agreed up front. Buying outright is secondary.
- Brief, with finished copy for every page: https://claude.ai/artifact/5e6NC5Y6T3iUQBGethLZ1q
  - It is another org's artifact. Read it by opening it in Playwright, finding the claudeusercontent iframe src, and navigating to that.
- Pages: Home, How It Works, Why Consign, About / Our Facility, FAQ & Contact (plus the existing Sell Your Car page).

**Status:**

| Item | State |
|---|---|
| Home art direction | DONE, in `direction/home-direction.md` (concept, feeling curve, shot list, peak, rejections) |
| Home wireframe | Superseded by the direction (`wireframes/home.html`, low-fi) |
| Home build | DONE, in `site/index.html`, `site/css/site.css`, `site/js/site.js`. Preview: https://sigovs.github.io/Exotic-Motors-Midwest-/site/ |
| Critics | design, spacing and composition/colour all ran, and the fix pass is applied. Gate 5 (Alex's verdict) is not done yet. |
| Other 4 pages | NOT STARTED. Nav links point to how-it-works.html, why-consign.html, about.html and contact.html. |
| Form backend | NONE. The hand-off point is in the submit handler in `site/js/site.js` (AAN lead endpoint). |

**Home: what it is**
- The direction's concept: "the dealer's $20,000 becomes the owner's money because we do the work".
- Hero: the real building with five cars at its door, and the vertical form on the right.
- §3: inspection sheet (process-photo slots plus the SF90 detail strip).
- §4 peak, "the column that stops":
  - "Your part" (4 lines) sticks in place while "Our part" (14 rows) scrolls past.
  - Our-part rows light up from muted as they are read.
- §5: fee.
- §6: facility, a full-bleed hold with a narrow copy panel.
- §7: make rows that open the drawer with the make prefilled.
- §8: company photo plus a slot for Google reviews.
- §9: centred close with the form.
- Lenis from the first build.
- Page height is ~13.3 screens at 1440, against a 10.2 budget. This overrun is accepted as a stated yield in the direction file, §6.

## Hard rules (from the brief and from Alex)
- No inventory, prices, listings, search or results/sold section.
- One CTA, "Get my valuation", plus the phone (816) 608-8579 in the header.
- No personal names in copy. The man in photo _MG_8626 is never captioned.
- No Corvettes anywhere.
- Reviews only from real Google (4.4★, 17 as of Nov 16). Never hard-code stars.
- CONFIRM items stay visibly marked (neutral dashed tag): the $20,000 figure, the fee, the reviews feed.
- Never generate facility, interior or process photos. Those are slots until the client supplies them.
- Generated studio cars (gen-911, gen-amg, gen-bmwm, gen-gwagon) are disclosed in the footer. Provenance is in `assets/gen-provenance.json`.
  - BMW M and G-Wagon were generated on fal on 2026-12-02 with Alex's approval ($10 budget).
  - Manufacturer press photos are NOT used: they are editorial-only and would imply a dealer affiliation.
- Push only when Alex says so, and always send the preview links after pushing.
- Design system: `/Users/alex/Desktop/WORK/design_dna/TASTE.md`. Load the `design-dna` skill first. Lenis on every project.

## Waiting on the client
- Confirm the $20,000 headline figure. The fallback headline is "Keep what a dealer would make on your car."
- Confirm the fee and the live Google reviews feed.
- Founding year: the brief says 2009, but the client once mentioned a "20th anniversary". It stays 2009 until confirmed.
- Photos to supply:
  - process: lift, paint meter, tread gauge;
  - a driving video;
  - a facility walk-through video;
  - the showroom interior.
- Usage rights for the SF90 shoot (we present it as their own photography).

## Assets
- The client's source photos are NOT in git: `exotic motors midwest photos/` (~50 shots at ~7000px). It is local on the work Mac only, so copy it over if needed.
  - Key set: `SF90 Photos new picts(1)/`.
  - Never use the Ferrari 360 subfolder in "Hi Res iBuy": it is third-party watermarked.
- Web derivatives used by the site are in `site/assets/`.

## Tools (work Mac, macOS 13)
- Awwwards MCP: Playwright 1.65 has no Chromium build for macOS 13. It runs on system Chrome through shim scripts in `~/Library/Caches/ms-playwright/chromium-1255/` and `chromium_headless_shell-1255/`.
- 21st: use the `21st` CLI (logged in as sigovs). The 21st MCP has no API key.
- fal: account "All Auto Network GD2". Model `google/nano-banana-2.1/edit`.

## Picking up on another machine (home)
- `git pull` this repo (github.com/sigovs/Exotic-Motors-Midwest-). Also clone or pull `github.com/Sigovs/design_dna`. The skills expect it at `~/Desktop/WORK/design_dna`; if it lives elsewhere, say where.
- Claude's memory is per-machine and does NOT travel. This file is the memory.
- The client photo originals are not in git. You only need them for new crops; the site runs from `site/assets/`.
- To preview locally, run `python3 -m http.server 8853` in the repo root and open `/site/`.
- Open finding: the impeccable hook flags `site/css/site.css` L107/L119. These are the header height and CTA-reveal transitions ported from v1: a deliberate exception, left as is. It also reports 3 "cramped padding" hits in `site/index.html` without naming the elements. These are unchecked.

## Next steps
1. Alex reviews Home and gives a score out of 10 (Gate 5).
2. Run art-director for How It Works, then Why Consign, About and FAQ & Contact, reusing the Home system.
3. Wire the form to the lead endpoint.
