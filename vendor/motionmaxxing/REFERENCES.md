# motionmaxxing — semua berkas referensi asli digabung

UPSTREAM-SKILL.md merujuk path seperti `references/x.md`; cari `## FILE: references/x.md` di sini.
Kode (scripts, engine, kit) tidak dibundel: ambil dengan `scripts/fetch-upstream.ps1 -Only <repo>`.


---

## FILE: references/brand.md

# Brand: turning a website into a film system

See also: idea.md (the inventory below feeds the idea; PAGE; cover-the-logo), judgment.md (what good is), world.md (grounds, light, surfaces), director.md (film system and storyboard), layout.md (type sizes, lockups, page chrome), type.md (weights, copy voice and number rules), close.md (logo reveals), tools.md (`scripts/fetch_logo.mjs` for official marks).

`node scripts/brand.mjs <url> [outDir]` captures a site into `brand.json`, `BRAND.md`, `board.png`, `logo/`, `fonts/`, `screens/` and `media/`. Capture is not design. This file is how to DECIDE from those files: what becomes ground, ink and accent; which type; whether to use the site's real UI or rebuild it; what the carrier object is; which copy lines survive. The output is a **film system**: a short list of fixed decisions every beat then obeys (see director.md section 4). IDs such as (M913) are reference moments from the study corpus, cited as evidence only.

Rules are written WHEN situation, DO decision with numbers, *because* what it buys. Positions are frame fractions, type is % of frame height H, widths % of W, time in frames at 30 fps with seconds in brackets.

Use only the brand the user supplied. Never carry a reference film's names, colours or logos into a new film.

---

## 0. Order of work

1. Open `BRAND.md` and **look at** `board.png` (palette, type, logo on one sheet). Read the hero headline, subhead, button labels and stats in `BRAND.md`.
1b. **Fill the inventory (section 0.5).** What does this brand already own? It is the source of the idea (idea.md); do it before system decisions, because the idea decides what the ground, carrier and type are *for*.
2. Decide ground / ink / accent and the accent's meaning (section 1).
3. Decide type (section 2).
4. Decide UI strategy per beat: real fragment, rebuilt UI, or type-only (section 3).
5. Decide the carrier object from `logo/` and the product (section 4).
6. Pull and compress copy (section 5).
7. Fill the checklist (section 8), then go to director.md for the storyboard.

**Verify the guesses.** `brand.json` ink and accent are heuristics. Look at `board.png` before you trust them: the headline ink (what the H1 is actually set in) is usually not the body-copy grey the capture reports as `ink`; the accent should be a colour you can SEE on the primary button or in the product imagery (a status dot, a chart), not the most frequent saturated pixel (links, borders, a cookie banner). Sample it from `screens/` and write the hex you chose, and where it came from, in the storyboard header.

If a capture field is missing or looks wrong (a gradient reported as one colour, a font that failed to download), say so in the storyboard and choose by hand; do not guess silently.

---

## 0.5 Inventory: what does this brand own?

Before you have an idea, list what is already there. The idea is usually hiding in this table, and it feeds `references/idea.md` (write the first idea, then at least two of different kinds, then cover the logo). Fill every row from `BRAND.md`, `board.png`, `screens/` and `media/`; write "none" rather than guessing.

| Row | Ask | Fill from |
|---|---|---|
| **Logo shape** | What product object or gesture does it resemble? (a pill is a toggle; a ring is a progress loop; three bars are sound.) Could it *become* that? | `logo/` |
| **Core control** | What is the one thing a user touches: a play button, a search bar, a slider, a send arrow, a toggle, the cursor in a text field? | `screens/`, hero section |
| **Signature material** | What does the product's screen fill with: gradients, listings, maps, code, photos, receipts, waveforms, paper? | `screens/`, `media/` |
| **Key verb** | What does the product *do*: split, play, find, ship, verify, mix, track, capture? Can motion perform that verb? | H1, buttons |
| **Success moment** | What is on screen when it works: the ride arriving, the payment landing, the tests going green, a scattered thought becoming a page? | docs, changelog, product shots |
| **Voice** | Read the site's H1s and buttons out loud. Deadpan, warm, cocky, technical? Your copy and your timing should sound like that. | `BRAND.md` copy |
| **Colour logic** | Which colour means "on", "yours", "new", "error"? Colour in the film keeps those meanings. | `screens/`, primary button |
| **Type** | Geometric, grotesk, humanist, serif? Big tight display or small careful UI? Their type sets your rhythm. | `fonts/` |
| **What they would never do** | A calm brand does not glitch; a playful one does not do black-tie chrome. Respect the edges. | tone of the whole site |

How to use it:
- In every film that worked, the best moment was where the brand's own shape or control turned into the product's action (a pill-shaped icon that was the same shape as the product's toggle, so the logo *became* the switch). Look for that one.
- A pun on the name is the weakest form of ownership. The brand's material, behaviour and voice are the strongest.
- **Keep literal** the logo (never redraw it), the typeface, the colour values and their meanings, the real UI and the real copy. **Invent** the stage, the camera, the light, the metaphor, the choreography, the sound. Keep the invention on-brand by drawing it in the brand's grammar: its corner radius, stroke weight, type and pace.
- **Give the logo a job** (the button, the toggle, the cursor, a word in the sentence) rather than a sticker at the end.
- **Use what was captured.** `media/` and `screens/` hold the brand's real photos, signature graphic and product screens. A test film took the hex codes and fonts and ignored all nine captured files, then built generic cards; the user's verdict on thin films was "it should use the animations, the fonts, the logos". Use the capture as the picture (section 3).

---

## 1. Colour: ground, ink, accent

The corpus never uses more than one saturated hue per film plus, at most, one semantic signal colour. Everything else is neutral (M913-M974).

**WHEN** choosing the film's **main ground** **DO** follow the site's own dominant theme: a near-white (#FDFDFD, #F7F7F7, #ECEEEB, warm paper #F8F5EF) for light sites, or a near-black (#000, #110F14, #120F13, warm brown #1E1212) for dark ones; never flat mid-grey. A dark ground may be a diagonal charcoal gradient from near-black to #242B2E (M916-M920) **because** a single theme makes the cut-in product fragments belong to the film, and a gradient keeps a dark ground from reading as dead black.

**WHEN** the capture contains photography, a signature graphic or product screens (look in `media/` and `screens/`) **DO** build every ground of the film from them at least once (crop, blur, tint, push in), and use a flat hex only for a flood or a dive of under 1 s **because** a hex-only film is a deck of swatches (the user's verdict: "too sparse, richer surfaces"). Write the source file of each act's ground in the storyboard header (director.md section 4 item 8).

**WHEN** the film has several acts **DO** alternate the ground by act, flipping only at a hard cut or with a growing object: light, dark, light (M921-M924); dark bookends around a light middle (M930-M932); light "user data" world, brand-colour claim ground, near-black sign-off (M925-M929) **because** the flip marks act boundaries without a word of copy. A "ground" here is a surface (plate, screen, material, lit gradient), not a swatch. Use the brand's primary or a pale tint of it as a *claim ground* (a 0.3-0.7 s ramp between a light world and the brand colour, M926) when the brand colour is too pale to carry text as an accent.

**WHEN** choosing **ink** **DO** use a warm or cool charcoal in the ground's hue family (#383837 on #FDFDFD, #575756 or #5D5E5C on near-white) for statements, and keep pure black only for the one hero figure or the wordmark (M936-M938, M947-M949). On dark, use white or an off-white (#FAF9F6), with secondary text at #808086 to #A6A09E **because** charcoal is less harsh at headline size (7-11% H) and the black figure becomes the loudest thing without being bolder.

**WHEN** choosing the **single accent** **DO** pick the one saturated hue that is already most associated with the brand: the colour of the site's primary button, link or logo. If several compete, take the button. If the site is monochrome, derive one hue from the logo or choose a calm one (lavender #BCAEF5, indigo #6259EC, coral, teal #4D8296; M914, M922, M933, M936) **because** the accent will stand for something specific, so it should be recognisable as the brand. If the brand colour is pale (under about 3:1 against the ground; *practice, not from the corpus*), use it as a ground wash or halo (M947 washes, M925) and take a darker tint of the same hue as the accent.

**WHEN** assigning the accent a **meaning** **DO** choose exactly one and write it in the storyboard header:

| Meaning | Spent on | Never on | Evidence |
|---|---|---|---|
| "the AI is acting" | typing text, caret, scan band, shimmer sweep, halo (no click rings, ui-demo.md 3.4) | static labels, decoration | M913, M914, M916-M920 |
| "this is arriving" | a new word's first 6 f to 0.3 s, decaying to ink; one-time colour flash per word | words at rest | M966, M967, M973, M974 |
| "ON" / "result" (two hues) | switch ON state / authorised badges | anything else | M933-M935 |
| "the argument noun" | the one word per line that carries the claim | whole lines | M936-M938 |
| "event" | the drag, drop, one highlighted word | ambient elements | M930-M932 |
| "brand only" | the brand's own number, mark, link; every other logo grey or black | third-party marks | M945-M946 |

**WHEN** the film needs a second signal colour **DO** add one semantic hue only, usually green: "done" (M916-M920) or "gain" (M921-M924), never on the same object as the accent at the same moment **because** hue becomes meaning, and two meanings in one hue make both unreadable.

**WHEN** drawing UI surfaces **DO** keep them neutral and separate from the accent: on black, panels #141414 / #171717 / #202020-#232323 with a 1-1.5 px border #262627-#292929; on light, white or #F8F8F8 with a 1 px hairline #D6D6D6 and no heavy shadow (M913, M914, M931, M945) **because** a neutral product surface makes the one hue read as the machine's act.

**WHEN** a hue must also work at text size **DO** check contrast of ink on ground (target at least 4.5:1) and accent on ground for words at 7-11% H (target at least 3:1) (*practice, not from the corpus*).

---

## 2. Type

**WHEN** choosing type **DO** follow the brand's own type: the heading and text faces its site actually loads (`fonts/`), whatever their class (grotesk, humanist, serif). Only when the brand has no face of its own use one neo-grotesk, which is the measured default (the corpus is all Inter-class). Keep the corpus's discipline either way: one family, weights 400-650 (400 for statements and UI, 450-550 for hero words and numerals, 600 on the wordmark only, 650 on one word, pill or UI label), no bold display faces, sentence case or lowercase, no tracked-caps labels (layout.md section 0), tracking -1.5 to -5% em at display sizes and normal at small sizes (M913-M974: weights 400-650; display tracking -1 to -6 px at 82-154 px) **because** scale gives hierarchy without bold, bold type is the template tell, and a brand's own face is the cheapest way for a film to look like the brand.

**WHEN** the site's own font is in `fonts/` **DO** use it for the film's text and headlines. If the site pairs a decorative display, rounded or script face with a plainer text face, keep the decorative one for the wordmark or one hero word and set everything else in the brand's text face **because** a quirky face over a whole film becomes the subject (*practice, not from the corpus*).

**WHEN** the brand's heading face is a serif **DO** use it as the film's headline voice in that role everywhere (every claim line), with the product UI in the brand's UI face **because** the serif is the brand speaking, not an accent. **WHEN** the brand is a sans brand and you want a serif **DO** treat it as a deliberate second voice for one emotional claim line per film against the sans UI (M933-M935 headline at 0.065 H settled) **because** one contrast of voice reads as editorial, more reads as noise; one serif-italic accent word inside a sans line is a habit, not a decision (slop.md N12).

**WHEN** sizing type **DO** use the role scale (director.md section 4, layout.md section 4): headline 7-11% H (supporting phrase 5-7%); act-two word 16% H; hero figure 22-29% H (opening thesis word 33%); wordmark 9-14% H; UI prompt 4-5% H; menu or card text 2.2-4% H; unreadable texture text 1.3-1.9% H (M921-M974).

**WHEN** a mark exists as a file **DO** use `logo/` for the mark and the wordmark; retype the name only when the film morphs it glyph by glyph (M968 typed on, M973 flipped glyph by glyph) **because** a retyped logo is almost always slightly wrong and is read as a fake (*practice, not from the corpus*).

---

## 3. The site's real UI, a rebuilt UI, or type only

No reference moment shows a browser frame, URL bar, window chrome, device bezel or a full-page screenshot. The "recording" is always a floating surface (card, modal, rail, input bar) on the film's ground, shown as a **magnified fragment** (M913-M974).

| Situation | Decision | Why |
|---|---|---|
| A `screens/` image has a distinctive, legible fragment (a card, a control, a chart, a prompt bar) that nothing needs to animate inside | **Crop it.** Mask to a rounded rectangle (radius 0.02-0.06 W), scale to 1.4-4.4x so the target is at least 5% H, drop the rest, keep it on its own layer under the camera | The viewer reads one thing at a time; the pull-back is the "it was inside a real product" beat (M913 3.3x, M914 1.6x, M916 1.5x, M917 1.675x, M918 1.42x, M919 4.39x, M931 2x, M943 2.33x) |
| The element must be read **and** change (typed text, switches, counters, a list that grows, a chip that turns on) | **Rebuild it in HTML/CSS** from brand tokens: radius, border, surface greys, font, accent. Match proportions from the screenshot and carry the product's identity (see "Real UI with identity" below) | Real pixels cannot be animated state by state; rebuilt UI can be typed into, toggled, counted (M913, M923, M933, M935) |
| The UI is dense and meant as volume, not content | **Real or imitation texture** at 9-14 px (1.3-1.9% H), unreadable on purpose, with one landmark shape about 0.49 H tall | Shapes keep rhythm when words cannot (M939, M913 editor labels) |
| The brand is not a product (services, consumer, no usable UI), or the film is under about 8 s | **Type only plus one object**: a word build, a dot or ring, a lattice (*duration threshold is practice, not from the corpus*) | Kinetic type and one carrier object carry whole films (M921, M929, M936-M938, M947, M962, M964, M967) |
| The site is a gallery, store or media product | **Media inside cards**: real videos and photos from `media/`, playing for the whole beat | Moving thumbnails read as outputs; static thumbnails read as slides (M917, M919, M930, M941) |

**WHEN** you build any UI the viewer will see **DO** give it the identity of the real product: the real icon and app name, a real sender, a real time stamp, a real sentence in the product's voice, real density (the number of rows, the real toolbar), the real corner radius and type, and a surface that contrasts with its ground. Real chrome for what it is (a status bar and tab bar on a phone UI) is fine; *browser* chrome is not. Make it readable by moving the camera in, not by inflating the UI's type (an inflated UI turns a product into a slide). **Vibe-coded UI** is what you get without this: a generic white rounded card with a toolbar of three circles and a send arrow; a dark card saying "Good morning" with a status dot and "label - value"; skeleton grey bars; zinc greys with an indigo accent; a calendar grid or tweet card with invented names. It is the cheapest signal of "a product" and the user has rejected it by name (slop.md N5).

**WHEN** the capture has photography, product screens or a signature graphic **DO** use them *as the picture*: crop a real screen to the fragment that matters, use a real photo as a ground or as the output cards' content, use the signature graphic as the world, with the product's real words **because** the capture is the cheapest source of a believable, specific, on-brand frame, and invented stand-ins (names, numbers, UI labels that appear nowhere in `BRAND.md` or the brief) are invented proof: declare any you keep in NOTE.md.

**WHEN** a phone or device is the hero **DO** crop it: top corners off-frame, bottom at y about 0.97, screen about 0.39 W, one perspective plane for the UI inside; otherwise show only a rim line 2-4 px (M922, M955) **because** a cropped, rim-lit device reads as a thing you could hold, and a full flat bezel reads as a mock-up.

**WHEN** deciding what to leave out **DO** omit navigation bars, footers, cookie banners, URL bars, scrollbars, window controls and any text the viewer is not meant to read **because** every extra element competes with the one target (M913-M974). Apply the same list to the film itself: no header strip, footer, corner brand label, counter or metadata (layout.md section 0, gate G5).

**WHEN** an image from `screens/` shows through the film **DO** blur secondary panels to 4-15 px and keep the hero panel sharp; never blur the type that sits over them (M918 backdrop 11 px peak, M953, M956) **because** focus tells the eye which panel is live.

---

## 4. The hero / carrier object (optional)

A carrier is one film shape's tool (a chain of handoffs), not a requirement. If the film is a held shot, a typographic essay or a documentary of one task, it has none. If you use one, choose an object that rides across cuts and **changes position, scale or role at every seam**, never pinned (director.md section 4 item 6 and section 5). Decide it from `logo/` and the product, in this order:

| If the brand has ... | Carrier / hero | Treatment | Evidence |
|---|---|---|---|
| A mark made of repeated simple parts (dots, bars, stems, petals) | The parts themselves | As a loader or ring before the name (ring pops to 3x for one frame then contracts, M926); build the lockup by adding one part per frame or per 2 frames (M938 bar mark, M932 stems turning black one per 2 f); petals swing into a closing shape (M968) | M926, M932, M938, M968 |
| A mark with one distinctive feature (an underscore, a chevron, a flame) | The feature | Zoom the camera from frame 0 into the feature at about x1.5-2 per 2 f until it is a full-frame mass, then fade the mass in place (3 f) and open the product; or resolve the flame inside its own silhouette from dots (M946) | M974, M946 |
| A bare wordmark | A dot or a caret in the accent | One dot (3.1% H) rides the end of a typed line and steps through states (M962); a tall thin caret hands one beat to the next (M948 to M949) | M962-M963, M948-M949 |
| One hero control in the product (slider, toggle, prompt bar, card) | That control | The control's pocket is the stage: a slider narrows to a caret (M923); a card is the container across the cut (M930-M931) | M913, M923, M924, M930, M931 |
| An existing mascot or avatar | One instance only | Marks the agent's position in the job: sweeps in, drops, shrinks about a fixed centre (M916-M920) | M916-M920 |
| A product visual that is a disc, orb or swatch | The disc | Docks into UI slots each beat; swings 6x in scale (M942-M944) | M942-M944 |

**WHEN** the carrier is a dot or caret **DO** keep it small (0.02-0.03 H dot, 0.008 W caret) and the one thing that never disappears **because** the viewer follows the one moving thing and the cut stays invisible.

**WHEN** the carrier is a dot that becomes the logo's dot, full stop or "o", or the lockup is built out of the carrier's motif, **DO** stop and ask whether that is *this brand's idea* **because** it is the signature of one over-used generation of films (the "dot becomes the logo" and "lockup from the motif" pattern showed up in most of a test set of 21 directions). It is legitimate only when the brand's own shape really is that. Otherwise the logo arrives by cause (a click, a result, a camera move).

**WHEN** the film ends on the logo **DO** pick the reveal from the logo type (director.md covers timing):

| Logo | Reveal | Evidence |
|---|---|---|
| Bold wordmark on dark | Crash-in from 3.5-3.75x with 64-96 stacked scaled copies as radial streaks, 86-95% of the drop in 6 f, then a slow creep; ends mid-contraction | M929, M932 |
| Simple icon on flat white | Hard cut to white; icon starts 1.5-1.9x and settles over 2.5 s exponentially; no tagline, no fade | M959 |
| Wordmark plus flame/emblem | Pixel-resolve left to right with a solid front, then a living hold with sway of +/-1% W | M946 |
| Wordmark built from the voice | Typed, or a per-glyph flip from the previous name at fixed left anchor | M968, M973 |
| Mark plus name from parts | Bars one per frame; letters one per frame with tracking collapsing from +20 px to -3 px | M938 |

---

## 5. Pulling copy from the site

**WHEN** writing on-screen claims **DO** compress the hero headline, subhead and feature titles into phrases of 2-6 words, at most two phrases per beat, verb plus noun, sentence case; never a sentence over about 7 words on screen (M921 3 words, M929 4 + 2, M936 5, M964 3 + 4, M920 5 + 4, M967 4 + 3) **because** at headline size (7-11% H) the viewer reads a 4-word phrase in about 1.2 s (36 f); more breaks the beat.

**WHEN** the site offers real numbers **DO** use them as hero figures at 22-29% H and let the claim end on a round value while product data fields end on specific un-round ones (100.00 vs 522.14; 10% vs 119) (M954, M955, M958) **because** round values state, specific values prove.

**WHEN** a beat shows a typed request **DO** take a real product sentence from the site: an example prompt, placeholder text, a use case, a testimonial's ask, in the *user's* words, 20-70 characters (M949 38, M914 68, M919 67, M935 21, M928 about 35, M956 about 70) **because** watching a real sentence typed into a familiar field turns the abstract product into "this is me asking". Placeholder text from the site's input field is the best source (M914, M948).

**WHEN** a status or checklist line is needed **DO** write a concrete verb plus a number or object ("verb-ing + 12 things"), three at a time, each different (M913) **because** vague status lines read as filler.

**WHEN** a voice line exists **DO** write it from the same source but let it run ahead of the type: on-screen text carries only the next fragment (sound-sync.md).

**WHEN** writing any copy that is not lifted from the site **DO** write the way the brand speaks (the voice row of the inventory), then cut half. Use the brand's own official line verbatim when it exists: it beat stock launch copy in the user's earlier tests. Copy voice, tells to avoid and meaning-on-the-word are in type.md section 0.

**WHEN** checking copy **DO** proofread every line and every brand name against the site, and correct typos, even though some corpus recreations preserve misspellings from their sources *because* those were fidelity choices for copies, not a style to adopt.

Selection procedure: list the site's H1, H2s, button labels, input placeholders, stat numbers and meta description; mark the one claim per beat; trim to the 2-6 word form; keep the longer original as the VO line.

---

## 6. When there is no URL

**WHEN** the user supplies only a name or an idea **DO** design a minimal system on purpose, from the same decisions:

| Decision | Default | Evidence |
|---|---|---|
| Ground | #FDFDFD (light) or #110F14 (dark) as the base, made into a surface (a lit gradient with a source, a material, a plate) per world.md; flip once at the turn | M930-M932, M962-M963 |
| Ink | #383837 on light; #FAF9F6 on dark; muted #A3A3A3; hairline #D6D6D6 | M936-M938, M963, M945 |
| Type | one neo-grotesk, 400 statements, 500 numbers, 600 wordmark only | M913-M974 |
| Accent | one hue with one meaning (default: "arriving" or "AI acting") | M913, M967, M973 |
| Surfaces | #171717 / #232323 on dark with 1 px #292929; white with #D6D6D6 on light | M913, M931 |
| Carrier | optional: a dot (0.026 H) or a tall thin caret, only if the film is a chain of handoffs | M962, M948 |
| Mark | 3-6 identical simple parts (dots, bars, stems) assembled one per frame, plus a typed name: one option among several, and a house style if used every time (slop.md Part 0) | M926, M932, M938 |
| UI | one rebuilt prompt bar (0.58-0.71 W x 0.13-0.29 H, radius 0.04-0.2 of height) and type-only beats | M914, M919, M969 |
| Copy | invent claims only from what the user told you; label anything invented in the storyboard | (practice) |

**WHEN** a brand name is missing **DO** ask once; if not available, use the concept's own noun as a placeholder wordmark and flag it **because** a made-up brand is a risk the user did not ask for (*practice, not from the corpus*).

---

## 7. Cases the capture can get wrong (practice fixes)

| Symptom | Fix |
|---|---|
| `brand.json` ink is the body grey, or the accent is a link/border colour | Look at `board.png` and `screens/`: take the headline ink from the H1 itself and the accent from the primary button or product imagery; record where each came from |
| `board.png` palette is all greys, accent unclear | Take the colour of the primary button from `screens/`; sample it, do not guess |
| Font did not download | Pick the nearest neo-grotesk, note the substitution in the header |
| Logo is a raster with a white box | Run `scripts/fetch_logo.mjs "<brand name>" <domain>` for the official SVG; otherwise set the name in type or ask the user for the asset. Never redraw the mark and never ship a boxed logo |
| `screens/` are cookie-banner or login pages | Rebuild the UI fragment instead (section 3) |
| Site is dark but screenshots are light | Choose one ground for the film and flip at the turn; do not mix grounds inside a beat |
| Brand colour is a gradient | Use its mid colour as the accent; keep the gradient only inside glyphs or one wash (M947, M929 icon) |

---

## 8. Brand to film system checklist

Fill every line before the storyboard (director.md section 7).

- [ ] Brand name, spelling verified against the site.
- [ ] Inventory table (section 0.5) filled; the idea (idea.md) states which row it came from.
- [ ] Main ground hex, theme (light/dark), the act where it flips, and the **capture file each act's ground is built from** (a surface, not a swatch).
- [ ] Ink hex (charcoal or off-white), and where pure black or pure white is spent (one figure or the wordmark).
- [ ] Neutral surface greys and border hex for UI.
- [ ] Single accent hex, **its one meaning**, and the one element per scene it may colour.
- [ ] Second signal colour (done or gain) if used, and its meaning.
- [ ] Type family, three weights, tracking at display sizes, role scale in % H.
- [ ] Serif: the brand's own heading face (use it as the headline voice), or a deliberate second voice (which single sentence).
- [ ] UI strategy per beat: cropped real / rebuilt / type only; the magnification (x) for each crop; identity of rebuilt UI (real icon, sender, time, sentence), no vibe-coded cards.
- [ ] Captured photos, screens and signature graphic: which ones the film uses (all unused is a FAIL of the capture).
- [ ] Carrier object (optional) chosen from the logo or product, its first and last state, and how it moves, scales or changes role at every seam.
- [ ] Logo reveal method matched to the logo type; lockup size and hold.
- [ ] 1 claim per beat, each 2-6 words; hero figures with real numbers.
- [ ] Typed prompt sentence(s), 20-70 characters, from the site.
- [ ] Media assets chosen from `media/` (playing video, not stills, for output cards).
- [ ] Anything invented or substituted is written down in the storyboard header.

---

## Slop tells for this topic

| An AI default would | The designer does |
|---|---|
| Paste the full-page screenshot in a browser frame and scroll it | Crop one object at 1.4-4.4x, rebuild the elements that must change, drop all chrome |
| Use every brand colour, plus gradients and glows | One ground family, charcoal ink, one accent with one meaning, one optional signal colour, flat shapes |
| Set everything in the site's quirky display font, in bold | The brand's own text face at 400-550 (a serif if that is the brand's heading face); a decorative display face on one role at most; neo-grotesk only when the brand has none |
| Pure #000 text on pure white, everywhere | Charcoal ink; black only on the hero figure or wordmark |
| Take the site's paragraphs as on-screen text | 2-6 word claims; the paragraph becomes the VO or disappears |
| Type "Lorem ipsum" or a generic "Write a prompt" | A real product sentence of 20-70 characters from the site |
| Fade the logo up at the end and hold it still | Reveal chosen by logo type (parts, feature dive, crash-in, pixel-resolve), ending mid-motion or alive |
| Retype the brand name in a similar font | Use the supplied vector mark; retype only for a glyph-by-glyph morph |
| Make a mascot or a 3D hero because the film feels empty | Use the one carrier the brand already has (logo part, control, dot), or none; build the world instead (world.md) |
| Take hex codes and fonts from the capture and ignore its photos, screens and signature graphic | Build grounds and proof from the captured media; hex-only films are decks of swatches |
| Rebuild the product as a generic rounded card with invented names | Rebuild with the real icon, sender, time and sentence, at real density, magnified by the camera |
| Start ideation from the name's dictionary meaning | Fill the inventory table, then find the idea in the logo's shape, the core control, the key verb or the success moment |
| Always end with the carrier dot becoming the logo's dot | The logo arrives by cause; the dot-to-logo move only when it is this brand's idea |
| Invent a brand system with six colours when no URL is given | A minimal system: one ground, one ink, one accent, one carrier, one mark from identical parts |


---

## FILE: references/close.md

# close.md: CTA, logo and endings

See also: layout.md section 7 (lockup geometry) and section 0 (no tagline, label or URL strip), type.md (word timing, name morphs), motion.md (eases, crash-in, dive), transitions.md (cuts into the close), sound-sync.md (name on the voice; the score covers the whole cut), idea.md (the close follows from the idea), world.md (what the end ground is made of), slop.md (Part 0 house style; Part 1b conditions for calm endings).

Every ending seen in 53 moments (IDs M913-M974): how a logo or call to action is built, how long it holds, and how a moment or film stops. Use it to choose a close by brand personality *and by the film's idea*, then build it with the numbers given. **The logo arrives by cause** (a click, a result, a camera move, the end of a motion), not by default; and an ending is one beat, usually smaller than the climax before it. Several closes below (C1, C2, C3, C5) are signatures of the corpus: each carries a house-style warning, because used as the automatic last move they make every film end the same way. Sizes are in layout.md section 7; word timing is in type.md.

Conventions. Time as `s (f@30)` (1 f@30 = 0.033 s). Source fps differs (24/25/29.97/30/60); numbers are converted, with the source fps noted when frames are quoted. Positions are x,y 0-1; sizes % of W or H. Rule format: **WHEN** situation -> **DO** decision -- *because* effect (evidence IDs). PRACTICE = extrapolation not in the sample.

---

## 1. The closes, one by one

### C1. Wordmark crash-in, then perpetual contraction
Seen in M929 (dark sign-off after three hard cuts) and M932 (dark sign-off after a light UI).
- **House-style warning:** a near-black ground, a glow halo and a name that crashes in is also the "premium pastiche" an AI reaches for to look expensive (slop.md Part 0, N11). Use it only if the brand is dark and weighty *and* the film has not already spent its scale (director.md section 6); a halo only at the event, never as wallpaper.
- **When to use:** premium/tech brands, high energy, a light film that needs a heavy last beat. Needs a hard cut into an inverted dark ground (M929 #0F1013, M932 #120F13).
- **Entry:** wordmark white (weight 480-500, lowercase), enters at **3.5-3.75x** its settled size (`M.ease.snapSettle`, then a `M.ease.cruise` creep; `M.ease.crashIn` only if it should punch past the mark); ink wider than the frame (M932: 1.7 W, cropped both edges; M929: .70 W at 0.04 s).
- **Scale track (M929, f@30):** 3.75 -> 2.29 (f1, 39% of the collapse in one frame) -> 1.90 -> 1.72 -> 1.55 -> 1.42 -> 1.33 (f6) -> 1.21 (f8) -> 1.12 (f10) -> 1.07 (f12) -> 1.04 (f14) -> 1.00 (f20 = 0.67 s) -> 0.97 (f30) -> 0.93 (f36).
- **Scale track (M932):** 3.51 -> 2.47 (+1 f) -> 2.10 (f2) -> 1.57 (f4) -> 1.34 (f6 = 0.2 s, 86% of the drop) -> 1.0 at 0.6 s after the cut -> 0.84 (1.06 s) -> 0.57 at the last frame (name .28 W).
- **Streaks:** 64-96 scaled low-alpha copies as radial zoom streaks (M929: length ~60 px at the cut, halving every frame to ~2 px by f5; M932: spread .43, streaks up to .21 H). All streaks/aberration/core blur decay to zero in 5 f.
- **Aberration/glow:** cyan left fringe + amber right fringe offset ~15 px (M932, decays with the streaks); bloom ~65 px. Rest glow in 3 layers: 3 px, 15 px (alpha .6), 45 px (alpha .22), slight flicker; halo #444044 wide (x .14-.86, y .33-.65) scaling with the name.
- **No-dead-frame tail:** contraction continues the whole hold; it accelerates in the last 0.2 s (M929: .26 W at 5.21 s, .23 at 5.31, .17 at 5.41, blur back to 5 px then 14 px radial); ends visible, mid-shrink.
- **Hold:** wordmark scene 1.2-1.44 s (M929 1.44 s, M932 1.2 s). Wordmark ink is only .27-.28 W; the empty field plus glow is the hold.
- **Preceded by:** a UI that breathes +3-8% in 0.3 s, then contracts (`M.ease.gentleIn`) to 0.53x with 6 px blur/12 px smear (M932), or a tagline scene and an icon scene that only shrinks 1.0 -> 0.70 accelerating (M929).

### C2. Logo built from parts
Seen in M932 (stems), M920 (line -> hollow -> solid), M938 (bars + glyph-per-frame wordmark).
- **House-style warning:** "the lockup is built from the film's motif" and "a small dot becomes the logo's dot" were found in nearly every direction a generation of AI films produced, so a film that ends this way by default reads as one designer's reel in a new colourway. It is one option among several: choose it only when the brand's own mark really is made of repeated parts and the build is the idea. Otherwise the logo arrives by cause.
- **When to use:** mark made of simple geometry; developer/enterprise/playful brands that want a "constructed" feel.
- **Stems (M932):** 5 rects (3 stems .03 x .06 with .01 gaps, 2 blocks .03 x .03 under the gaps; mark .11 W x .10 H). Over 7 f (1.37-1.60 s): one blue stem with a wide haze (r ~.09) -> three cyan stems with a bloom (r .06, #8FFFFF) -> lower blocks appear (1.47-1.53) -> stems turn black one by one (1.50-1.57) -> full black mark, spread narrowed from .39-.57 to .44-.56, haze gone. Stems translate and scale inward; not typed.
- **Line -> hollow -> solid (M920):** 1 px #9C9C9C line grows symmetrically from (.50, .57), 12 -> 265 px (.21 W) over 0.5 s in alternating big/small steps (not smooth); unsquashes vertically in 8 discrete steps (0, .13, .23, .55, .62, .85, .91, .98, 1) over 0.33 s into a hollow 1 px #B2B2B2 outline with faint grey ghosts; hollow hold 0.12 s; **solid white in ONE frame**, then settles to .22 W in 0.4 s.
- **Bars (M938):** 12 bars (.01 W x .15 H, pitch 19 px): 6 pale back bars L->R (2 at 3.00, +1/f, 6 by 3.16), 6 gradient front bars R->L (rightmost first and darkest, starts .03 W right of rest then glides left), each fade + slight scale. Wordmark 1 glyph per frame, each fading over 5 f (#D1D3D3 -> black), letter-spacing collapsing +20 -> -3 px while the left edge slides .51 -> .40 over 0.5 s.
- **Rule:** the mark never holds (M932: .11 -> .10 W over 0.7 s, then .07 W in 0.16 s with 2 px blur; M938: lockup 1.0 -> .835 over 0.8 s, accelerating, then a hard cut to the next UI).
- **Hold:** the resolved lockup 0.6-1.2 s (M920 1.0 s, M932 logo 1.2 s).

### C3. Emblem enters oversized and blurred (halving the excess every 2 frames)
Seen in M968.
- **House-style warning:** an oversized arrival is law 7 (an arrival that decelerates), not a rule that every logo starts big; the mosaic, the typed name and the petal outro are one film's signature (use rarely). If you already spent scale earlier in the film, let the mark arrive at its own size.
- **When to use:** quiet/editorial/consumer-premium brands; a name that is typed after its emblem.
- **Preceded by:** a hard-edged mosaic: 12 x 12 grid cells (106.7 x 60 px) at peak for 2 f, retreating to the corners in 3 steps (cells 85 -> 75 -> 64 px) over 0.27 s; lavender blobs .23 W across hide the centre; page goes from near-white to cream over 0.6 s.
- **Emblem:** enters at .28 W, 18 px blur, tint #75678F; every 2-f step halves the excess: .28 -> .19 -> .14 -> .12 -> .10 W; blur 18 -> 9 -> 4 -> 2 -> .6 -> 0; colour darkens to #201614; sharp at 0.33 s. **Never scales up from zero.**
- **Lockup:** emblem creeps left, then two 52 px steps coincident with the first letters; tail to x .32 (total travel .12 W, final centre (.37, .50)). Name types one letter per 2-f step (no cursor), coarse pixel reveal 5 px -> 3 px -> smooth over 0.7 s; cap .16 H, .24 W wide, left edge .46 W.
- **Hold:** 0.67 s truly static (the one allowed static hold).
- **Outro (signature):** five petals swing counterclockwise ~100 deg into a bean-shaped cluster (.07 W x .13 H) while the name backspaces one letter per step R->L; ends on the cluster, no text, no fade.
- Variant: logo held full at frame 0 and shrunk on `M.ease.snapSettle` (scaleX 1.46 -> 1.0 in 8 f, excess x0.72 per frame, 90% in 0.25 s), creeping to .96 by 0.8 s, accelerating .94 -> .815, then **one-frame cut to nothing** at ~1.0 s (M965) -- the wordmark "falls" out.

### C4. Icon on white, settling from 1.86x
Seen in M959.
- **When to use:** a mark that is a pure shape (triangle + dot); minimal/premium/consumer brands; follow a dark, glowing scene.
- **Build:** hard cut to #FFFFFF; black rounded triangle .13 W x .20 H above a .05 W dot (gap .04 H), one transform at x .50, corner radius 10 px at start -> 5 px at rest.
- **Scale (seconds after the cut):** 1.864 (0) -> 1.654 (+0.04) -> 1.568 (+0.07) -> 1.449 (+0.14) -> 1.284 (+0.34) -> 1.21 (+0.47) -> 1.144 (+0.67) -> 1.10 (+0.87) -> 1.07 (+1.07) -> 1.025 (+1.47) -> 1.008 (+1.87) -> 1.001 (+2.27) -> 1.0 (+2.47). The first 0.13 s covers 48% of the travel, 0.33 s covers 67%, and the last 0.5% takes 2 s.
- **Hold:** the settle itself is the motion (about 2.5 s); then 0.5 s static. No fade, no wordmark, no tagline.

### C5. Mosaic / pixel dissolve into the mark
Seen in M965, M968, M946.
- **House-style warning:** a field of squares dissolving into the mark and a motif-shaped wipe into a lockup are the same default as C2 in different clothes. Use only when the texture really is the brand's (pixels, a lattice, data) and the wipe is built from the scene's own geometry; never because a transition was needed.
- **When to use:** technical/digital/data brands whose texture is pixels or a lattice; a field that must become a logo or a screen.
- **Dissolve:** real hard-edged cells (1.5-2.5% W), stepped coverage 90% -> 60% -> 35% -> 10% -> 0 over 0.33 s, opening from the bottom; never opacity (M965). Alternatively a 12 -> 20 cell grid retreating to the corners in 3 steps over 0.27 s (M968).
- **Pixel-resolve of a mark (M946):** the mark inherits the scene's texture. Flame fills inside its silhouette: sparse 2-3 px dots on a 6 px grid -> dense dots -> solid rising from the base (58% at 0.23 s, solid at 0.56 s). Wordmark: a solid front sweeps L->R through 5 px squares and tiny crosses (positions per frame 13-17 f on a 365 px word, paired frames: -75, -75, -35, 0, 65, 95, 95, 125, 155, 180, 225, 225, 250, 280, 280, 365, 410), the first three letters at 0.30 s, whole by 0.60 s; flame and word drift ~.09 W left while resolving (flame x .36 -> .32).
- **Preceded by:** a stair-notched white wave that is the scene's own motif (a repeated wave shape) flooding left from x .73 while the world jerks left with accelerating offsets -.01, -.04, -.10, -.14, -.29, -.41, -.63, -.86 W (one repeated frame; per-frame jumps up to .22 W) -- *because* the wipe is built from the scene's own geometry (M946).
- **Hold (alive):** 3.66 s (57% of the clip) with the flame tip swaying +-1% W in an irregular ~1 s rhythm on 2-f holds; static wordmark. A measured outlier, valid in that clip only because the mark is alive; in your film the end hold stays <= 1.4 s (R2.0, gate G3).

### C6. Logo morph from a previous identity
Seen in M973.
- **When to use:** a rename, a rebrand, "from X to Y"; high-energy product launch; 1.05 s total.
- **Name:** per-glyph flip (type.md section 9), fixed left anchor x .49, anticipation spread +26% over 0.19 s, second flip 0.70-0.83 s, glyphs arriving violet, darkening L->R.
- **Icon:** rosette spins clockwise, accelerating (8 deg at 0.47 s, 35 at 0.53, 128 at 0.60, 275 at 0.67, 336 at 0.70, ~30 deg/f) while shrinking 153 -> 133 px (.87x), centre fixed; cross-dissolve over 8 f (0.70-0.78 s: new badge opacity 0, .1, .35, .6, .85, 1) on the same centre, new badge drawn above; new badge scale .68 -> .85 -> 1.02 -> **1.04 peak** (4% overshoot, 0.87 s) -> 1.0 (0.93 s); rotation continues clockwise and decelerates (-139 deg at 0.77 s, -85, -56, -31, -8, 0 at 1.03 s); still moving on the last frame; no glow or flash at the swap.
- **Hold:** none; ends mid-rotation.

### C7. Dive into the logo to enter the product
Seen in M974.
- **When to use:** developer/tool brands whose logo has a feature that can be a container (an underscore or caret -> an input).
- **Camera:** scale 1, 1.02, 1.15, 1.46, 2.28, 4.52, 8.98, 14.67, 21.9 at 0, .067, .133, .2, .267, .333, .4, .467, .533 s (constant octave rate, x1.5-2 per 0.067 s; no hold at frame 0). Translate follows the feature (underscore), not the frame centre; the wordmark grows and exits right (only its first letter at 0.40 s, gone 0.47 s).
- **Feature to container:** the underscore becomes a white pill (.68 H tall at 0.73 s, .93 H at 1.08 s) with a 11 px periwinkle band top and 39 px bottom; fade in place over 3 f (1.083-1.133 s), 3 blank frames, then a rounded box zooms out (top/bottom y .05/.98 -> .16/.88 -> .22/.82 -> .25/.78 over 0.62 s; stroke 10 -> 4 px; box 1.78 W wide).
- **Then:** placeholder fades, wave typing 1.80-3.90 s, pan, send button cross-colours black -> #969696 -> white while the arrow goes white -> grey -> black over 0.28 s, no scale or press (type.md 3.7).
- **Hold:** none; the next scene's cutout rises 0.15 -> 1 opacity and the clip ends mid-rise.

### C8. Button click, cut before release
Seen in M959 (CTA), M931 (ends at compression), M956/M958 (product beats).
- **Footer warning:** a logo plus a "Download" or "Get started" pill plus a cursor that presses it is a web CTA footer with a cursor (slop.md N14). C8 works when the button is the *product's own control* and the film cuts before the release; it does not work as an add-on under a lockup.
- **When to use:** playful/consumer and developer CTAs where the viewer's next action is the click; any energy level.
- **Button (M959):** .46 W x .19 H at (.50, .50), label 6% H white; blooms from .60x on `M.ease.snapSettle` (0.60 -> .72 -> .79 -> .84 -> .87 -> .91 -> .93 -> .94 -> .96 @10 f -> .97 @12 f -> .99 @16 f -> 1.0 @20 f), first frame already 31% of travel, blur 5 -> 2 -> 1 -> 0 over 4 f.
- **Cursor:** 5.1x its settled size (.10 W x .20 H), mostly below the frame, blurred 5 px; scales about its tip 5.1 -> 3.45 -> 3.0 -> ... -> 1.0 over 0.87 s; first frame jump covers 37% of x and 60% of y; the click lands while it is still creeping (no hold before the click).
- **Click (ONE frame, 0.93 s):** button x1.021 + fill flash; label becomes a 95 px horizontal white smear (.44 W) with 25 px glow (12, 7 px over the next frames); cursor compresses to .847 (-13%) with tip pushed down 0.03 H, relaxing over 6 f. Next frame: a lavender bracket (two U shapes, gap x .40-.60, x .26-.74 / y .38-.62) appears instantly with no fade.
- **Pre-cut shrink (0.23 s):** button .947 -> .74, bracket -> .76, cursor -> .75, accelerating; biggest step on the last frame; **hard cut at maximum velocity (1.53 s)**; the release is never shown.
- **Simpler variants:** end on maximum compression (button .14 -> .11 W = .81, hand to .08 W, M931); press -29% with arrow lagging a frame, rebound 0.33 s, glow 3 -> 35 px at 40% (M956); purchase-button squash to 79% and recover, ends with the camera still moving (M958).
- **Hold:** 0 s on the button; if the next scene is an icon plate use C4.

### C9. Typed CTA prompt, cut before send
Seen in M949, M969, M914, M974.
- **When to use:** developer/AI-tool brands; the CTA is "type what you want" and the action transfers to the viewer.
- **Prompt line (M949):** white #FDFDFD ground, line #575756 at 400, tall thin caret (.008 W x .25 H) that never blinks; 38 graphemes with a human cadence (type.md 7.2); scales hard-cut large -> wide (x0.42) -> close-up (x1.57 of large), each in the same frame as a content jump (a multi-word tail appears at once); film ends 0.11 s into the close-up with the send arrow (.14 W x .21 H at x .69, tip .83/.50) just arrived .18 W right of the last glyph. The send is never shown.
- **Bar version (M969):** white bar .71 x .13 (radius H/4) centred, a 40-character request typed over 1.07 s, pointer appears at (.89, .80) at 3.20 s, 2-f steps decaying x0.72 per step, bends to vertical, parks on send (.81, .52) at 3.80 s (no press, no hover); contract 4.00-4.43 s (bar .70 -> .64 W on `M.ease.gentleIn`, biggest step last); **hard replacement at 4.47 s** with an empty white card (.83 x .85 at x .09, y .08, halo .02 W) on a ground one step darker/greyer (#ECEBE3 -> #C4C2B1). The card is the proof of the click and the container for the next scene.
- **Click-then-handoff (M914):** cursor parks on send 0.48 s while the camera regrows to 1.13x; disc 1 -> .94 -> .63 -> 1.0 -> 1.055; rings born on the press frame, 0.48 s total (the one ring film, ui-demo.md 3.4); cursor accelerates off; last frame hard-jumps to an empty bordered card.
- **Hold:** 0-0.5 s; action ends on the handoff.

### C10. CTA words focusing in place (with a character-built logo)
Seen in M920.
- **When to use:** consumer/playful brands with a mascot or avatar; quiet energy that grows.
- **Sequence (24 fps source, times from the cut):** last phrase fades linear over 0.4 s, one fully black frame, avatar appears at max size (.14 W, centre (.36, .43)) and shrinks about its fixed centre (.12 W at +0.04 s, .07 W at +0.25 s, .06 W at ~+0.6 s; halo 22 px -> 3 px, eyes grey -> black, no translation, no overshoot, no animation-in); logo builds as in C2 (line, hollow, solid) starting 0.08 s after the avatar; CTA words focus in place (opacity .12 -> 1, blur 8 -> 0 px, 4 f each, back-to-back) starting 0.04 s after the unsquash begins so they are sharp 0.05 s after the logo goes solid.
- **Geometry:** CTA white 7.2% H em (52 px), x .40-.66, top y .41; avatar sits ~.02 W left of the first word; wordmark semibold 9% H (66 px), .22 W x .07 H, centred below at (.39, .54); lockup .30 W x .20 H; ~95% of the frame stays black.
- **Alive end:** a pink band (~130 px, 7 px glow) sweeps L->R across the CTA glyphs at ~55 px/f, repeating with a 0.708 s period; one-frame shear glitches on the top half of the logo only (5 px, then 12 px with a scanline; the lower half stays sharp); ends mid-sweep; ~1.0 s of fully resolved lockup.

### Other closes and endings seen

| Ending | Numbers | IDs |
|---|---|---|
| Glitch bridge from UI to logo | 3 localized black static rects over 6 f, re-randomised each frame, sparks in one only; hard cut mid-bridge; no full-frame scanline | M932 |
| Wash resolve into a mark | teal haze rises from the bottom, feather .28 H, 0.4 s; content swells 1.07 -> 1.20x; objects fade bottom-first; at the peak frame everything gives way to a pale gradient (never a solid colour); mark bar by bar | M938 |
| Hard cut to the next UI on the last frame | blank UI, top .40 H empty | M938 |
| One-frame placeholder | empty capsule .30 W x .06 H, radius 16 px at x .35-.65, y .74-.80; or empty white card; or grid + bar; or a one-frame single-word card (.10 H, centre .46/.53, 3 px blur) | M966, M969, M964, M957 |
| One-frame carry of the last scene | the final terminal frame shown 1 f, then black | M959 (frame 0) |
| Ends on max compression | button at .81, hand .08 W | M931 |
| Ends mid-rotation/roll/fling | badge still turning; roll to -76 deg with 22/18 px smear; photo cards flung 5 -> 35 px/f | M973, M944, M941 |
| Ends on a still-accelerating pan | accelerating left pan, no settle | M913 |
| Ends on a cropped, moving figure | second figure cropped at the right edge, mid-slide | M936 |
| Ends on a shrinking lockup | contraction to .88 over 0.8 s; or to .835 over 0.8 s | M916, M938 |
| Ends mid-sweep / mid-growth | pink band cut off; a motif shape mid-growth; purchase-button pulse with camera moving | M920, M945, M958 |
| Ends with a half-arrived word | last word at alpha .3 | M940 |
| Ends with a living hold | flame sway +-1% W, 3.66 s | M946 |
| Ends on a drifting card | applied card still easing up | M939 |

---

## 2. Universal close rules

**R2.1** WHEN you size a lockup -> DO follow layout.md R7.1 (wordmark ink .22-.38 W, modal .27-.28 W; icon .05-.14 W; gap .02-.06 W; centred at y .50) and leave ~95% of the frame empty -- *because* a small mark in a quiet field feels confident and leaves room for glow and motion (M920, M929, M932, M946, M973, M974).
**R2.2** WHEN you add copy to a lockup -> DO use at most one tagline (layout.md R7.3: one line, 0.05 H, light grey, under the name); most closes carry none (M929, M932, M946, M959) -- *because* the mark is the last thing, not a paragraph.
**R2.3** WHEN you end the film -> DO NOT fade the lockup out by default; end mid-motion, or on a one-frame placeholder (empty card/capsule/word), or on a hard cut to the next UI -- *because* the cut is the edit and the next scene inherits the momentum (M913, M916, M920, M929, M932, M938, M946, M959, M966, M969). **Condition:** a calm, reassuring or quiet brand may end calmly (about 22 of 51 human films do): a slow settle or a soft fade is right when it follows sustained motion, echoes the opening and the mark has already arrived by cause; never a fade because the film ran out of ideas, and never a long hold (R2.0, gate G3).
**R2.4** WHEN you must reach black -> DO fade only the last text phrase (linear 10 f), hold one fully black frame, then build the lockup (M920); never fade the lockup itself.
**R2.0 (HARD GATE)** WHEN you time the end -> DO keep the resolved end-card hold (lockup landed -> last frame) at **0.6-1.4 s** and the whole CTA beat at **<= 25 % of the film** (4 s of 16, 3.75 s of 15). Check the storyboard before building and `look.py`'s "end hold" after rendering. Slow contraction or drift does not make a 4-5 s hold acceptable (a test film held its end card ~4.5-5 s, ~30 % of 16 s, with only a slow contraction, and read as dead air). If the film must run longer, add a proof beat or a second CTA action (the line, then the URL), never a longer logo. -- *because* a mark registers in ~0.5 s and a name in ~1 s; everything after is the viewer waiting.
**R2.5** WHEN the lockup is resolved -> DO keep something alive for the whole hold: a creeping scale (1.008 -> 1.001 over 2 s, M959), an accelerating contraction in the last 0.2 s (M929), a flame sway +-1% W (M946), a sweep with a fixed period (0.708 s, M920), a flicker in the glow (M929), a 1-frame glitch on the top half only (M920) -- *because* a static logo reads as a slide; the one allowed static hold is 0.5-0.67 s after a settle (M959, M968).
**R2.6** WHEN you set hold times -> DO resolved lockup 0.6-1.4 s (M920 1.0, M932 1.2 + 1.2, M929 1.44, M968 0.67, M959 0.5 static after a 2.5 s settle) -- *because* a mark needs about 0.5 s to register and a name about 1 s (derived from the holds listed). The corpus has one longer alive-mark hold (M946, ~3.7 s); it is not licence to exceed the 1.4 s gate in any film (R2.0).
**R2.7** WHEN you place the CTA copy -> DO sit it in the centre band, x .40-.66, top y .41 (7% H em), the lockup directly below or left (avatar .02 W left of the first word); or the action object at (.50, .50): button .46 W x .19 H, prompt bar .71 x .13, typed line at baseline y .53-.56 with the send target .18 W to its right (M920, M949, M959, M969) -- *because* the action belongs where the eye already rests.
**R2.8** WHEN the film's ground is light -> DO flip to a dark sign-off on the cut (M929 #0F1013, M932 #120F13), with a halo wide enough to feel like a stage; when the last act was dark or glowing -> flip to flat white (M959); when the lockup is character-built -> pure black (M920) -- *because* an inverted ground with a hard cut gives the sign-off a "different room" feel; never a gradient crossfade. These are options, not a recipe: follow the brand's own surface (world.md), and give the end ground light or texture (the halo is the light) unless the brand is genuinely flat.
**R2.9** WHEN you build a close -> DO plan scenes that shorten, then let the last linger (tagline 1.7 s -> phrase 1.5 s -> icon 0.8 s -> wordmark 1.44 s, M929; cards fan 1.0 s -> logo 1.2 s -> name 1.2 s, M932), linked by hard cuts, no crossfade, no hold over 0.5 s before the last scene -- *because* acceleration into the sign-off makes it feel thrown at the viewer, then lingering.
**R2.10** WHEN the audio carries the name -> DO make the wordmark reveal complete 0.16 s before it is spoken (M926; sound-sync.md section 5) and land cuts on spoken words -- *because* the text should be complete when heard.
**R2.11** WHEN you enter a final mark -> DO start it large (1.5-3.75x) and bring it down; never scale up from zero and never fade it up (M929, M932, M959, M968) -- *because* "arrives from the camera" reads as authority. (A calm brand's mark may arrive at 1.1x on a long ease, C4; the rule is "it decelerates in", not "it is always huge".)

---

## 3. Choose your close

| Brand personality | Pick | Why | Energy | Hold | Avoid |
|---|---|---|---|---|---|
| Technical / infrastructure / data | C5 mosaic or pixel-resolve with a motif wipe; or C7 dive | Mark made of the scene's own texture; alive hold | medium, building | 0.7-1.4 s alive | gradient glows, fades |
| Developer / AI tool | C9 typed prompt, cut before send; or C7 dive into the logo | The viewer's action is the CTA; no logo needed | low-medium, precise | 0-0.5 s | showing the result, a tagline |
| Playful / consumer | C10 character-built lockup; or C8 button click cut before release | Character carries the build; click feels real | medium, lively, no overshoot | 1.0 s with sweeps | static hold, rainbow gradients |
| Premium / dark | C1 wordmark crash with radial streaks | Weight and arrival; inverted ground | high, then a long creep | 1.2-1.4 s | tagline, bounce |
| Quiet / editorial / enterprise | C3 emblem blur-down with typed name; or C2 bar-built mark (wash resolve) | Restraint; slow reveal | low | 0.67 s static then outro | glow, particles |
| Rebrand / "from X to Y" | C6 per-glyph morph with icon spin | Both names visible from one lockup | high, 1.05 s | 0 s | crossfade |
| Minimalist consumer (pure shape icon) | C4 icon on white | Large start settling for 2.5 s | low | 0.5 s static | wordmark, tagline |

**R3.0** WHEN you choose a close -> DO start from the idea (idea.md), then the brand's personality (table above): the mark's job in the film (the button, the toggle, the result) often *is* the close, and no table row is needed -- *because* the table is a menu of corpus signatures, and a close picked from a menu is a default.
**R3.1** WHEN two closes tempt you -> DO use one; the only pairings seen are a UI act followed by one build or sign-off (M920, M932) -- *because* one ending is stronger than two (PRACTICE for the general case).

---

## Slop tells for closes

| An AI default would | A designer does |
|---|---|
| Fade the logo up with a bounce and a tagline | Hard cut, enter at 1.5-3.75x, settle with an exponential curve, 0 or 1 tagline |
| Let the end card sit 3-5 s (a third of the film) with a slow contraction | Resolved hold 0.6-1.4 s, CTA beat <= 25 % of the film; add a beat, not logo time (R2.0) |
| Hold the logo still for 2 s, then fade to black | Keep it alive (creep, sweep, sway), end mid-motion or on a placeholder frame |
| Add a "click ripple" and show the result | Squeeze the object (.74-.85), one smear frame, cut before release or before send |
| Crossfade between brand colours | Hard cut to an inverted ground (dark after light, white after dark) |
| Scale the mark up from zero | Oversized and blurred, halve the excess every 2 f; or stems/bars/line built in discrete steps and solid in one frame |
| Use a glow on everything | 3 layers (3/15/45 px) on the sign-off only, a halo scaling with the name |
| Make the CTA a big button with "Get started" and a gradient | A small lockup (.22-.38 W) in 95% empty space; CTA at 7% H em with focus-in words |
| End with a fade-out and music tail | End mid-sweep, mid-rotation, or on a one-frame card |
| Animate the wordmark with a typewriter | Crash-in, glyph-per-frame with tracking collapse, or pixel-resolve left to right |
| Put a tagline, URL and button together | One line at most; the mark is the last thing |
| End with logo + "Download" pill + cursor (a web footer with a cursor) | The product's own control pressed and cut before release, or the name on the voice and one hard slam; no URL strip |
| Always end with the carrier dot becoming the logo's dot, or a lockup built from the motif | The logo arrives by cause; the built-from-parts close only when it is this brand's idea (C2 warning) |
| Start every logo at 3.5x because "start big" | An arrival that decelerates; spend scale once, and let the ending be smaller than the climax |


---

## FILE: references/director.md

# Director: how a motion designer thinks before animating

See also: judgment.md (what good is, and when each default is right), idea.md (finding the idea; PAGE; metaphor bank), world.md (ground, light, depth, texture, 3D, finish), brand.md (inventory and system decisions from a URL), layout.md, type.md, motion.md, transitions.md, ui-demo.md, close.md (mechanics per topic), sound-sync.md (voice-led timing), slop.md (Part 0 on the plan, Part 2 on the render), tools.md (which script computes which gate).

Read this before opening any editor or writing any code. A film is a short chain of beats. Each beat has a job, the jobs are ordered, and the seams between beats are planned before the beats are. The 53 reference moments (M913-M974) are the evidence; IDs in brackets point at them. Rules are written WHEN situation, DO decision with numbers, *because* what it buys the viewer. Numbers: frames at 30 fps with seconds in brackets (0.1 s = 3 f); positions as frame fractions (x right, y down); type as % of frame height H, widths as % of W. The source clips run at 24/25/29.97/30/60 fps; all numbers here are converted to 30 fps.

Where the reference films disagree, the section says so and names the condition that decides.

**Order of thinking.** The idea comes first (idea.md), then the world and the time (sections 3a, 4), then the beats and seams (sections 1, 2, 5), then the measured numbers (motion.md, type.md, layout.md). The 53 reference moments are a corpus of short SaaS moments, so every skeleton below is *one* film shape among several (section 3a). Judgment decides WHAT the film is; measured craft decides HOW each beat moves.

---

## 0. Start here: PAGE, script cues, importance budget

Write these three things at the top of `STORYBOARD.md` before any beat. They take about fifteen lines and decide most of what follows.

**PAGE** (one line each):
- **P**roblem: what is true and annoying about the viewer's life that this product changes? (a situation, not a feature)
- **A**udience: who watches, where (muted feed, a launch page, a talk), how long they will give it.
- **G**oal: the one thing the viewer should do, think or repeat afterwards.
- **E**motion: what they should feel at the end that they did not at the start. The emotional change is the payload; the features are the vehicle.

Lock decisions in this order: story, then frames, then style, then copy, then motion. A film styled before its story is a template.

**Script cues.** Read the script (or the claim list) once and mark every number, abstract noun, name and contrast word ("not", "instead", "before / after"). Each marked word gets a visual of its own: a number becomes a physical quantity, an abstract noun becomes an object (idea.md metaphor bank), a name becomes the real mark, a contrast becomes a before/after cut or a swap in place. Not every word goes on screen: the screen shows the one or two words that matter and the picture carries the rest. Test: mute the film and read the picture alone; does it tell the same story?

**Importance budget.** Give every beat (and every line inside it) an importance of 1, 2 or 3. **At most 25% of beats are importance 3.** Importance 3 gets the scale, the camera move, the sound and the hardest work; importance 1 is small and quick. Animating every line as if it were important is the most common AI tell, because then nothing arrives. When two elements fight for attention, delete one before you restyle either. A line with a number: the number is the hero, at least 2x the line's scale.

---

## 1. The four beat roles

The 53 moments split 13 hook, 9 turn, 25 proof, 6 cta. Proof beats are about half of all runtime; that is the point of the film.

| Role | The viewer must come to believe | Length seen (30 f = 1 s) | Typical content | Typical mechanics (tag counts) | Examples |
|---|---|---|---|---|---|
| **hook** | A specific, concrete promise was just made, and the people who made it are competent. | 3.1-6.3 s (93-189 f), median 5.0 s; one 1.05 s identity sting (M973) | 3-6 words assembled one at a time, or one oversized thesis word; a credentials object; a drafting-diagram flash; a scene already in motion at frame 0 | stagger 12/13, text_morph 5, typewriter 5, layout_motion 4 | M921, M930, M936, M937, M947, M953, M962, M964, M967 |
| **turn** | The problem, question or claim just seen has an answer, and its name is this. | 3.5-5.6 s (106-169 f), median 4.6 s | A question or pile of material resolving into a mark and name; a ground flip; a mode switch inside the product; a metaphor beat | stagger 5/9, mask_reveal 4, layout_motion 4, camera_push 3, logo_reveal 2 | M916, M926, M934, M938, M954, M957, M965, M966, M968 |
| **proof** | The claim is operable: a person types, clicks, drags, and the result appears in real-looking UI. | 3.2-7.5 s (95-225 f), median 5.0 s | A cropped UI fragment, a typed request, a cursor, a state change that visibly causes a second change, a number moving, a result | ui_transition 15/25, camera_push 15, layout_motion 12, stagger 7, typewriter 5, cursor_click 4 | M913, M919, M922, M923, M931, M935, M939, M943, M944, M956, M974 |
| **cta** | The next action belongs to me, and this brand is where it ends. | 2.2-6.4 s (65-193 f), median 4.9 s; the two shortest end on the action itself (M949, M959) | A two-phrase offer, an icon, a lockup, a button about to be pressed, a prompt about to be sent | mask_reveal 4/6, stagger 3, logo_reveal 2, typewriter 2, lockup 1 | M920, M929, M932, M946, M949, M959 |

**WHEN** choosing a role for a beat **DO** write the belief sentence first and cut anything on screen that does not serve it **because** the viewer has ~5 s per beat and keeps one idea per beat; the film is a stack of single beliefs (all).

**WHEN** a beat could be either hook or proof (a typed prompt at the start) **DO** call it by what it must make believable: a claim made by type is a hook, a claim made by operation is a proof **because** the role decides the budget: hooks spend on type rhythm, proofs on cause and effect (M914 proof vs M921 hook).

### All 53 moments by role (mechanic, not brand)

**Hook (13)**

| ID | s | Mechanic |
|---|---|---|
| M921 | 4.08 | Hard-cut word-by-word claim over pillars, into credential module |
| M925 | 3.53 | Rows land on spoken words; frosted folders orbit and hand over |
| M930 | 3.1 | Word pops from blur, selection boxes, title cuts into exploding card |
| M933 | 5.71 | One click; switch cascade down list; card shrinks, headline, loop |
| M936 | 6.0 | Hairline rings become a dial; timer rolls to a figure |
| M937 | 5.7 | Giant thesis word shrinks and blurs; logo grid pulls back |
| M941 | 5.07 | Mirrored perspective stacks spin, cut to card orbit round headline |
| M947 | 4.13 | Oversized words land and re-centre; glyph scramble resolves product name |
| M953 | 3.17 | Oversized words converge; named cursors then edit a live dashboard |
| M962 | 5.7 | Two-frame drafting flash, typed title, constant-cadence CAD state cuts |
| M964 | 6.29 | Whole-word pops into growing pixel-block cluster, hard scale cuts |
| M967 | 5.0 | Words rise tinted then white; card reel flips; act-two cut |
| M973 | 1.05 | Per-glyph flip rewrites a name while the icon spins |

**Turn (9)**

| ID | s | Mechanic |
|---|---|---|
| M916 | 4.8 | Card rises over teaser; dark flip; per-letter word morph |
| M926 | 4.28 | Orbiting cards round into a dot; masks swap question for name |
| M934 | 5.62 | Whip pan across lattice; badge wave completes; zoomed headline |
| M938 | 4.6 | Shapes tumble and pile; feathered wash resolves into bar mark |
| M954 | 4.63 | Counter rolls to round value; pill becomes a swallowing character |
| M957 | 4.24 | Stepped camera dives through device; mascot beat; coin metaphor |
| M965 | 3.67 | Pixel field dissolves off wordmark; line, waveform, circuit grow |
| M966 | 4.6 | Two-push pan with parallax; phrases type beside central orb |
| M968 | 3.53 | Typed word shrinks; mosaic wipe; emblem blur-lands beside typed name |

**Proof (25)**

| ID | s | Mechanic |
|---|---|---|
| M913 | 5.5 | Checklist state machine at 3.3x; completion releases the camera |
| M914 | 4.7 | Word-level title handoff; prompt typed; stepped zoom; send click |
| M917 | 6.1 | Dashboard punch-in, kinetic words, split around two output cards |
| M918 | 4.5 | Drag footage into modal; tile cascade; rack-focus headline |
| M919 | 6.4 | Typed brief; zoom to send; agent status stream; result cards |
| M922 | 4.88 | Macro app card; button press; growing bead flips ground white |
| M923 | 3.3 | One slider drag moves four numbers; track collapses to caret |
| M924 | 3.23 | True-perspective button push; hard cut to ever-growing result card |
| M927 | 6.17 | Four data cards born identically, each with one live proof |
| M928 | 4.06 | Typed prompt bar, whip-pan to send, click, smeared exit |
| M931 | 3.17 | Drag asset into prompt, whip to send button, press |
| M935 | 6.92 | Token lattice becomes cards; hover; toggles; typed prompt |
| M939 | 6.4 | Accelerating log scroll, feathered wipe, zoom-out canvas, result card |
| M940 | 5.0 | Cards pushed down in jerks; shared-track timeline pan |
| M942 | 4.97 | Typed prompt, cursor click, card row slides, one selected |
| M943 | 4.1 | Chosen card collapses to a disc that flies back into form |
| M944 | 5.93 | Slit unfolds window; disc docks; tip-back; stepped light; roll |
| M945 | 5.0 | Number resolves through pixels; tile orbit; integration pipeline builds |
| M948 | 5.57 | Glyph swells into style strobe; references dragged; spring dock |
| M955 | 4.43 | Cropped 3D device in held poses; word-swap integration line |
| M956 | 4.33 | Cursor click, ring of tokens, typed prompt, macro send |
| M958 | 6.03 | Words open gaps for icon badges; dumbbell; terminal; counter |
| M963 | 7.5 | Fixed dot lattice demonstrates six parameters; scrolling menu |
| M969 | 4.47 | Typed two-line claim; hard cut to typing bar; container replaces it |
| M974 | 4.5 | Logo feature zooms into app; wave-typed prompt; cross-colour send |

**CTA (6)**

| ID | s | Mechanic |
|---|---|---|
| M920 | 5.38 | Card exits hard; two phrases; character-built lockup with sweep |
| M929 | 5.44 | Rising phrase, sliding phrase, shrinking icon, crash-in wordmark |
| M932 | 3.74 | Fanned cards breathe; glitch bridge; stem-built mark; slammed name |
| M946 | 6.43 | Stair wipe made of scene motif; pixel-resolve logo; living hold |
| M949 | 2.17 | Prompt typed at human cadence; hard scale cuts; ends at send |
| M959 | 4.5 | Button blooms; oversized cursor clicks; cut before release; icon |

---

## 2. "What does this beat buy?"

**WHEN** about to design any beat **DO** write one sentence in the form *"Buys X: the viewer ..."* before touching layout, and keep it in the storyboard row **because** a beat with no purchase is decoration, and decoration is what makes a film read as a deck of animated slides. Test: delete the beat; if the viewer loses no belief, delete it for real. If the sentence needs the word "and", split the beat or drop one half.

A good sentence names a **viewer state change**, not an effect. Bad: "buys visual interest", "buys a smooth transition". Good: "buys the belief that ..." / "buys the moment where the viewer ...". The reference "why" lines, rewritten generically:

1. **Claim as speech (hook).** Buys reading attention: the viewer parses a claim as it is being assembled, so each landing is a stated fact, not an effect (M921, M930, M964, M967).
2. **Perceived labour (proof).** Buys trust: the viewer watches the machine do named, checkable steps one after another, which turns an instant result into something earned (M913).
3. **Thesis breath (proof between demos).** Buys a graphics-only pause that restates what was just shown and sets the mechanism for the next block (M914).
4. **Second, closer read of evidence (proof).** Buys credibility with zero new copy: magnification of something already accepted proves it is genuinely live (M917).
5. **Authority as a cascade (hook).** Buys the belief that one admin action reaches every item below it: shown as a wave, not stated (M933).
6. **Scale as a countable quantity (turn/proof).** Buys "everyone" or a large count as a lattice or ring the viewer has already counted, instead of a figure to trust (M934, M956).
7. **Safety as a ledger (proof).** Buys autonomy as a governed log: every change itemised with an undo attached (M940).
8. **Selection as a traceable state change (proof).** Buys no explanation of "what got picked": one continuous object carries the choice from the browse layer back into the form (M943).
9. **Arrival instead of a cut (proof).** Buys the product reveal as something that comes in: a carried object keeps identity across black and the scale-in stages dense UI before it is read (M944).
10. **Claim ends as a symbol (proof/turn).** Buys a sentence that dissolves into icons the viewer carries away as one object (M958).
11. **Action handed to the viewer (cta).** Buys the click as theirs: the button is lit, the cursor arrives, the film cuts before release (M959, M949).
12. **Craft as a receipt (hook).** Buys "engineered, not decorated" before any word: a two-frame drafting flash registers subliminally (M962).

**WHEN** two beats have the same sentence **DO** merge them or change one's purchase (escalate: a URL becomes a full brief, M919) **because** repetition without escalation reads as padding.

---

## 3. Film architecture

The source films share one skeleton in different clothes: **claim in type, hard cut, the product performing the claim**, then one resolving brand close. Treat **claim -> cut -> proof -> cta as ONE film shape** (the one the corpus happens to contain), not as the structure of every film: section 3a lists the others, and the shape is chosen in idea.md before any beat exists.

Observed patterns:

| Pattern | Shape | Evidence |
|---|---|---|
| Chapters | a claim in type (1.5-3.0 s, 45-90 f) then a product phase of equal or longer length; hard cut between. The chapter break is a ground change plus a carried object. **Never a number, index, label or counter on screen** (layout.md, Page chrome is never part of the film) | M953-M959 |
| Problem, turn, proof, close | promise, diagnosis, accumulation to a brand bumper, then two proofs | M936-M940 |
| Noun, proof, viewer action | name the thing, demonstrate it, hand over the prompt | M947-M949 |
| One data thread | the same trade carried through four clips; the proofs are different views of one object | M921-M924 |
| Ident then system | brand sting then one object demonstrating every parameter | M962-M963 |
| Act structure inside a clip | act one in smaller type, hard cut, act two bigger and in the accent | M967 |

**WHEN** building a film **DO** open on motion at frame 0 (a card already mid-open, a word already half-risen, a log already scrolling) and never open on a logo or an empty frame **because** the first beat should already be carrying momentum (M933, M938, M939).

**WHEN** the hook is type only (a claim, no product yet) **DO** let it run 2-3 s (60-90 f) **because** the voice finishes in about 1.6 s and a longer type-only hold is the emptiest stretch of the film (a test film's 2.8 s type-only hook worked; the stretch with one small word alone on screen was its emptiest). Hooks with product motion keep 3-6 s.

**WHEN** setting beat lengths **DO** keep every beat at 3-7 s (90-210 f) and add beats rather than stretching them for longer films **because** the corpus never holds a beat longer than 7.5 s; the hold lives at the end of a beat, not across it.

### 3a. Film shapes (choose one on purpose, in idea.md)

Write the first idea you have, then find at least two more of *different kinds* from this table. Pick the one that could only be this brand and that you can make well. Cover the logo: if the film could advertise a competitor, it is not an idea yet.

| Shape | What the film is | Works when | Watch out |
|---|---|---|---|
| **Claim -> cut -> proof -> cta** | the corpus skeleton (sections 1-3): claim in type, product performs it, brand lands | the product has one operable action and a sentence that names it | the default; if it is the only shape you considered, you reached for it |
| **Held shot** | one continuous shot (a camera move over one scene) that slowly changes; no cuts | the product is a place or an object with a lot to see | needs a world (world.md); one idea, no tour |
| **Joke with a character** | a small comic situation with a character, the product as the punchline | the brand voice is dry or playful and the joke is specific to its users | the product must still be literal and visible; no puns on the name |
| **UI documentary of one real task** | one real task from start to finish in the real UI, filmed by a camera | the product is operable and the task has stakes (ui-demo.md, case section) | recipes are mechanics, not the film; no feature tour |
| **Typographic essay** | the words are the picture, set in the brand's own voice and type, acting out their meaning (type.md section 0) | the brand is a voice (editorial, tools for writers, finance with a point of view) | a big claim on an empty flat field is the failure mode; the words must do something |
| **Montage of real output** | many real outputs (the things the product makes) in a built rhythm | the product's output is beautiful or varied and real material exists | needs the real material from the capture; never invented thumbnails |
| **Stillness that breaks** | a calm held world, then one event breaks it, then it settles smaller | the brand promise is calm, and the product removes a disturbance | the held part is a designed breath (law 8), not an empty frame |
| **Transformation chain** | X becomes Y becomes Z becomes the logo | rarely: the product is itself a transformation and each link is true | **the most over-used shape.** A chain of "dot becomes the logo's dot" is a house style (slop.md Part 0) |

Whichever shape wins, the beat table, handoffs, importance budget and honest look (sections 2, 5, 7) still apply. A shape with no cuts (held shot) has handoffs inside the shot: each change is caused by the last. **Know when to stop**: one ending; if the film already felt like the end, it is.

### Recommended skeletons

(Timings for the claim -> cut -> proof -> cta shape; other shapes borrow the lengths, not the roles.)

| Film | Frames @30 | Beats (length) | Proofs | Notes |
|---|---|---|---|---|
| **10 s** | 300 | hook 3.0 s (90 f) / proof 4.5 s (135 f) / cta 2.5 s (75 f, = 25 % of the film) | 1 | Evidence: M930-M932 (3.1 + 3.2 + 3.7), trimmed so the CTA stays within the 25 % gate. A two-proof 10 s film with no cta ends on the second action (M914 + M913). |
| **15 s** | 450 | hook 4.0 s (120) / proof 4.5 s (135) / proof 3.5 s (105) / cta 3.0 s (90) | 2 | Evidence: M921-M924 ran hook + three proofs at 4.1/4.9/3.3/3.2 s on one data thread and ended on the confirmation. Use three proofs only with a carried data thread. |
| **16-18 s** | 480-540 | hook 3.0 s (90 f; a type-only hook may be 2-3 s) / proof A 4.5-5.0 s (135-150 f) / proof B 4.5-5.0 s (135-150 f) / cta 2.5-3.5 s (75-105 f) | 2 | *Practice* (a test film at 16 s). One object per frame inside each proof (cut or camera-move between code and result, layout.md R3.5). The cta is the lockup slam (~0.7 s) + one supporting line + a resolved hold of 0.6-1.4 s: at most 25 % of the film (4.0 s of 16, 4.5 s of 18). If you need more length, give a proof a third beat (a turn into the next feature), not a longer logo. Example at 16 s (480 f): hook 0-90, proof A 90-240, proof B 240-390, cta 390-480 (90 f = 19 %). |
| **20-30 s** | 600-900 | hook 4.5 s / turn 4.5 s / proof 5.0 s x2-3 / cta 4.5-5 s | 2-3 | Evidence: M925-M929 (hook 3.5, turn 4.3, proof 6.2, proof 4.1, cta 5.4 = 23.6 s); M936-M940 (27.7 s). |
| **45-60 s** | 1350-1800 | 2-3 chapters, each: (hook or turn) 4 s + 2 proofs of 5 s; chapter breaks are turns; one cta 5 s; total 10-12 beats | 4-6 | *Practice, not from the corpus*: the longest source film is about 31-35 s. Extrapolated by repeating the 20-30 s chapter and re-spending the accent, not by lengthening beats. |

**WHEN** deciding how many proofs **DO** use about one proof per 8-10 s of film, never zero, and no more than three in a row unless one object (a trade, a prompt, a card) runs through them **because** proofs make up about half the runtime of the corpus, but a run of unconnected demos reads as a feature list (M921-M924 works because one value is carried; *practice* for the 8-10 s ratio).

**WHEN** the film needs a problem **DO** spend it in the hook or a short hook-turn pair and let the brand arrive at the **turn**, near the middle of the energy curve **because** the brand name lands as the payoff of the problem act (M938, M965, M968).

---

## 4. Film-level SYSTEM decisions (made once, before any beat)

Write these into the top of the storyboard. Each is one decision held for the whole film; mixing them is the strongest AI-made tell. Decisions 4 and 8 are about what each frame is *made of* (world.md), and decision 6 is optional.

**1. One clock.** *Pick a frame rhythm and keep every layer on it.*

| Clock | Use when | Evidence |
|---|---|---|
| Smooth (24-30 fps interpolation), stepped only for counters and glitches | product explainer, UI-heavy, premium feel | M913, M939-M940, M964-M966 |
| On twos (every pose held 2 frames, 15 fps look) | indie/technical, hand-posed or typographic sets | M947-M949, M967-M969, M945 |
| Split: drawn/posed items on 12 fps, camera and type on 24 fps | one film wants both mechanical and hand-drawn | M933-M934 |
| 60 fps smooth | brand morphs and extreme zooms where smear would show | M921-M924, M973-M974 |

Mixed step rates inside one moment read as a bug, not a style (M962-M974).

**2. One motion grammar.** *Smear/blur on fast moves, crisp hard steps, or camera shutter blur: one of the three per film, never mixed.* Smear film: directional smear along the travel vector for 1-6 f (3 to 65 px) on every fast move (M916-M920, M926, M929, M931, M937). Crisp film: flat vector, no motion blur, camera snaps in one frame then a 0.3-0.6 s tail (M913, M914, M921, M934, M939, M962-M969). Smear film IDs and the implementation are in motion.md R4.1, R4.2. Condition that decides: a hand-made, fast, energetic film wants smear; a dense UI film that must stay legible wants crisp steps. The third option is **shutter blur**: render with `scripts/render.mjs --shutter 180 --subframes 8` so every moving thing gets real motion blur from the camera model (smooth, continuous films only; it replaces per-element smear, motion.md R4.8, and is wrong for a stepped on-twos film).

**3. One type family and a role scale.** Follow the brand's own type (the face its site loads, in `brand/fonts/`); when the brand has none, a neo-grotesk at weights 400-550 (600 on the wordmark, 650 on one word) is the measured default (the corpus is all Inter-class). Sentence case, tracking -1.5 to -5% em at display sizes. Bold only on a wordmark or one numeral. Scale is the hierarchy, not weight (M921-M974; the full table with weights and tracking is layout.md section 4):

| Role | em % of H |
|---|---|
| Annotation / unreadable UI texture | 1.3-1.9 |
| Menu, UI card text, UI prompt | 2.2-5 |
| Supporting phrase | 5-7 |
| Headline / statement line | 7-11 (9 typical) |
| Act-two / emphasis word | 16 (after 11 in act one) |
| Hero figure | 22-29 (opening thesis word 33) |
| Wordmark | 9-14 (ink 0.22-0.38 W) |

If the brand's own heading face is a serif, it is the film's voice in that role everywhere (a serif used only as one accent word in a sans line is a 2023 reel habit, slop.md N12). A serif against a sans UI as a deliberate second voice is acceptable for one emotional line per film (M933-M935).

**4. Ground strategy: a surface per act, not a swatch per scene.** A ground is made of something (a plate from the capture, a product screen, a material, a light with a source, a gradient that is the brand's own) and is lit and textured unless the brand is genuinely flat. A flat single-colour ground per scene is a slop pattern (a deck of swatches: slop.md N4); a flat colour is allowed for a flood or a dive under about 1 s. Between acts the measured grammar still holds: light to dark to light (M921-M924, hard cut or growing object between), dark bookends around a light middle (M930-M932), light world / claim colour / near-black sign-off (M925-M929). The ground only changes at a hard cut or by a growing object; never by a flash or crossfade (M922 bead to disc, M924 sweeping band). Where a ground must change inside a scene, ramp one straight colour track over 0.5-0.7 s (15-21 f) timed to what leaves (M926). Light is as premium as dark: pick the ground the brand's own surface is, not the one that feels expensive.

**5. One accent, one meaning.** Greys plus one hue spent only where that meaning is true. Meanings seen:

| Accent meaning | Evidence |
|---|---|
| "the AI is acting" (typing, scan, sweep, shimmer, halo) | M913, M914, M916-M920 |
| "this is arriving" (new word tints, decays to ink in 6 f to 0.3 s) | M966, M967, M973, M974 |
| "ON" (switches) with a second hue for "result/authorised" | M933-M935 |
| "the argument noun" | M936-M938 |
| "event marker" (drag, drop, one word) | M930-M932 |
| "done" in green, separate from the acting hue | M916-M920 |
| "gain" in green, semantic only | M921-M924 |

Never two meanings in one hue; never the accent on more than one element per scene (M930-M938).

**6. A recurring carrier object (optional).** One object that survives cuts: a dot (M962-M963), a disc (M942-M944), a card (M930-M931), a caret (M948-M949), a headline string (M918-M919), a five-dot ring (M926-M927), a mascot that marks the agent's position in the job (M916-M920), a bead (M922). Choose it at the system stage if the film shape is a chain of handoffs, so every seam has something to carry. It must move, scale or change role at every seam (never pinned at the same coordinates across shots: slop.md N8). **House-style warning:** a small dot that becomes the logo's dot, full stop or "o", and a lockup built from the carrier's motif, are the signature of one over-used generation of films (slop.md Part 0). Use them only when the idea is exactly that; otherwise the logo arrives by cause (a click, a result, a camera move), not by default.

**7. Cursor art.** One designed cursor per film, vector, never the OS arrow: custom arrowhead (M914), white glove on dark / black arrow on pale, switched by ground (M930-M933), paper-plane (M959), glossy 3D arrow (M956), flat arrow with name pill (M953). Decide hand vs arrow once: hand-swap-before-click suits playful hand-posed films (M928, M930, M931); a single persistent arrow, never a hand, suits product-demo films (M914, M942, M969).

**8. The world per act (ground, light, depth, texture, sound).** For each act (not each beat) write five words about what the frame is made of. This is the decision most AI films skip, and it is where "a small card on a void" comes from. Details and the hero-moment toolbox (real 3D, a generated surface plate, a physical sim, a dense composition) are in world.md.

| Act | Ground (a surface from the capture or a made one) | Light (one source, direction, falloff) | Depth (what is near / far, what is defocused) | Texture (grain, paper, glass, none on purpose) | Sound (bed, silence, the first big hit) |
|---|---|---|---|---|---|
| 1 | | | | | |
| 2 | | | | | |

Restraint means one focal point *inside* a built world, not an empty world: every frame is ground + light + depth/texture with one hero. A frame is empty only when the emptiness does a job (a breath before a payoff, isolation after a matched cut, about 1.5 s at most).

**9. The hero moment.** Name the one frame someone would screenshot and send to a friend, and the beat it lives in (the strongest frame of the energy curve, section 6). It gets the hardest work in the film. If you cannot name it, the film has no centre; go back to idea.md.

---

## 5. Continuity: the last frame of beat N is the first frame of beat N+1

**WHEN** two beats meet **DO** plan the seam as its own task: pick the carried element, write its state at the last frame of A (position, size, velocity, blur, ground colour, text), and make frame 0 of B equal that state **because** the cut then disappears and separately-made beats read as one take (M921-M922, M923-M924, M925-M926, M939-M940, M942-M943, M945-M946, M957-M958).

Seven devices, in order of strength:

| Device | How | Evidence |
|---|---|---|
| Carried object | same object at same screen position; heavy blur on both sides if the rest changes | M930 to M931 card; M944 disc; M948 to M949 caret |
| Same pose and velocity | B opens on the pose A was still easing toward, drifting the same way | M939 to M940 card (0.43 to 0.42 of H); M942 to M943 |
| Same layout geometry | identical lattice or column positions, only content changes | M933 to M934; M934 to M935 (columns 0.18/0.39/0.62/0.83) |
| Transition starts in A, finishes in B | a wipe, smear or colour ramp that began in A completes in the first 2-3 frames of B | M925 to M926 smear; M930 to M931 white wipe |
| Blur-matched cut | exit ends at 18 px blur, entrance starts at 80 px | M937 |
| Running voice-over | one sentence across cuts, so on-screen text carries only the next fragment | M936-M938, M939 |
| Effect becomes environment | a burst's colour becomes the next scene's ground | M943 to M944 |

### Handoff planning step (do this for every seam)

1. Name the carried element and the device from the table.
2. Write the **exit state of A** at its last 1-3 frames: x,y, size (% H), velocity (px/frame or %/frame), blur px, ground hex, on-screen text.
3. Write the **entry state of B**: frame 0 equals step 2 for the carried element; at least one other object is already moving at frame 0 and keeps moving.
4. If A and B differ in ground, say which growing object or band makes the flip (not a flash).
5. Cut at maximum velocity or just before a hold, never after a settle (M948 mid-swell, M959 on the biggest shrink step, M954 after a stepped scan fade).
6. If a voice line spans the seam, mark the word that falls on the cut.

**WHEN** a chapter or act changes **DO** make the break a ground change plus a carried object (transitions.md T1 + T15), never a title, number or label **because** a numbered chapter is page furniture (layout.md, Page chrome is never part of the film). If the logo is the last frame it should arrive by cause, not by default (optional carrier, section 4 item 6).

**WHEN** a beat must end **DO** end it mid-motion (a line still sliding, a lockup still contracting, a cursor still arriving) **because** the next beat inherits the momentum and the cut becomes a beat, not a pause (M913, M914, M916, M920, M929, M932, M936, M944). The exception is a brand close with a living hold: lingering 0.6-1.4 s (gate G3) with something alive (flame sway of +/-1% W, a sweep every 0.7 s) (M920, M946). Calm endings are also valid for calm brands (about 22 of 51 human films end quietly): the condition table is in slop.md Part 1b.

---

## 6. Energy and attention curve

Plan the curve as a line over the whole film, then place one peak.

**WHEN** designing the curve **DO** put the single strongest frame at about 60-75% of the way through the film, the brand slam or the biggest push, and make everything before it rise: beats shorten, entrances travel less, cadences tighten (M947 beats 1.3, 1.07, 0.70, 0.43 s; M929 scenes 1.7, 1.5, 0.8, 1.44 s; M936 word gaps 5,5,3,3 f) **because** acceleration reads as arrival.

**WHEN** a held frame is needed **DO** hold only after the payoff, for the length of the read: a list 0.8 s (24 f) (M939), a number 0.47 s (14 f) (M945), a lockup 0.67 s (20 f) (M968, M969), a pile of shapes 0.8-1.0 s (M938), one measured outlier, a 3.7 s brand hold with a living mark (M946; it is not licence to pass the 1.4 s end-hold gate). Everywhere else keep micro-drift: 1-2 px/frame line drift, 0.4% shrink steps, counters ticking, dot-grid drift 0.02 W over 3 s (M913, M914, M929, M955, M966) **because** a perfectly static frame reads as a slide. The rule is **no dead frame**, not constant motion: a held frame keeps one living thing on it, and a *designed breath* (0.6-1.5 s, with a reason you can state, before a payoff) is wanted. The 99%-of-frames figure in motion.md was measured on 3-7 s moments; it is not a target for a whole film.

**WHEN** placing the strongest frame inside a beat **DO** use these positions from the corpus: hook at the first full assembled line or the cut into the product (M921, M930 at 71%); turn at the brand pop (M926 at 30%, M968 at the mosaic); proof at the cause-effect frame (M913 snap at 57%, M919 click at 42%, M924 cut at 57%, M922 disc flip at 85%); cta at the sign-off slam (M929 at 74%, M932 at 68%) or the cut before release (M959 at 34% of the beat, then a 3 s lingering icon) **because** a beat needs one frame the eye is waiting for.

**WHEN** spending scale **DO** spend it once: one or two moments per film where something is bigger than the frame, and everything else small (most type under a quarter of the frame height); the ending usually gets *smaller* than the climax **because** scale is intonation, and a film shouted at one volume has no emphasis (law 7 is about how big things arrive, decelerating; it is not a recipe for a giant cropped first word).

**WHEN** spending overshoot **DO** allow at most one visible springy payoff in the whole film, a few percent to 12% on one object (M948 dock 0.06 H; M914 button 1.055; M918 tiles 1.12; M973 badge 4%; M963 bullet 4.7%), and decelerate everything else with no overshoot beyond the small late `popOver` leans of motion.md R1.10 **because** bounce spent everywhere is bounce spent nowhere. Most films use none or exactly one.

**WHEN** the film nears the end **DO** make the final beat the *shortest transition and the longest lingering object*: scenes get shorter, then the closing lockup lingers (M929 4.0 s of scenes then a 1.4 s wordmark; your end hold stays within 0.6-1.4 s, gate G3) **because** the sign-off then feels thrown at the viewer and then left with them.

---

## 7. Storyboard worksheet (fill before writing code)

Fill the header once, then one row per beat. A row left blank is a decision not yet made.

**Film header**

| Field | Decision |
|---|---|
| PAGE (problem / audience / goal / emotion) | |
| The one true thing | |
| Film shape and the two shapes rejected (and why) | |
| Length (frames @30 / s) | |
| Clock | smooth / on twos / split / 60 |
| Motion grammar | smear / crisp / shutter |
| Type family + weights + role scale (% H) | |
| World per act: ground (surface and its source file), light, depth, texture, sound (section 4 item 8) | |
| Importance budget (beats at importance 3, max 25%) | |
| Accent hex and its ONE meaning | |
| Second signal colour (if any) and meaning | |
| Carrier object | |
| Cursor art | |
| Hero moment: the screenshot-worthy frame (frame no., beat) and how it is made | |
| Overshoot spent on | |

**Beats**

| # | Role | Importance (1-3) | Buys: the viewer ... | Picture with the text covered | On-screen copy | VO line | What moves | Enters how | Exits how | Transition into next | Carried object (if any) | Frames (start-end, len) |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | hook | | | | | | | | | | | 0-120 (120) |
| 2 | proof | | | | | | | | | | | 120-255 (135) |
| 3 | proof | | | | | | | | | | | 255-360 (105) |
| 4 | cta | | | | | | | | | | | 360-450 (90) |

"Picture with the text covered" is what you would see with the words removed. "A flat colour", "a card on a flat colour" and "a block of text" are rejected answers: the beat has no picture yet.

Example of a filled row (generic): `2 | proof | 2 | Buys the belief that typing is enough: the viewer watches one real sentence typed and sent | a lit prompt field with a caret, cropped by the frame edge, over the product's real photographic ground | (prompt, 40 chars) | "Just type what you want." | prompt box, cursor, send button | card cut in at 1.6x already moving 105 px/frame | cursor accelerates off bottom right; card rises | hard cut mid-motion; new beat opens on empty card, same border and radius | the empty prompt card | 120-255 (135)`.

Checks after filling:
1. Beat lengths sum to the target; every length is between 90 and 210 f (a type-only hook may be 60-90 f; a cta that ends on the action itself may run 2-3 s). **Hard gate: the cta beat is <= 25 % of the film and its resolved end hold is 0.6-1.4 s** (close.md R2.0); if the sum is short, add a proof beat, never logo time.
2. Every row has a Buys sentence without "and".
3. Every seam has a carried object and a state at both ends (section 5).
4. Each beat introduces one new thing; the accent appears on at most one element per scene.
4b. **Hard gate (proof beats): each proof names its readable object, one per frame, at >= 0.55 W with text >= 0.04 H, and sitting in a world** (layout.md R5.1b, R3.5; world.md): magnify with the camera, not by resizing the UI. If a proof needs two objects (code, then result), write them as two shots or one camera move, not two panels.
5. The strongest frame sits at 60-75% of the film; the last beat lingers; no beat ends on a settle unless the lockup is alive.
6. VO lines are one running sentence across seams where possible; copy on screen carries the next fragment only (see sound-sync.md).
7. **Chrome audit.** List every on-screen text that is not the claim, the product's own UI words, or the logo. Delete the list (layout.md, Page chrome is never part of the film; `scripts/lint.mjs`, gate G5).
8. **Picture audit.** For each beat, write what the frame shows with the text covered. If the answer is a flat colour, a card on a flat colour, or a block of text, redesign the beat.
9. **Carrier audit** (only if the film has a carrier): its position, scale or role differs at every seam.
10. **Decided or reached for?** For the film shape, the ground, the type, the ending, the sound and the transitions, say in one sentence why this brand and this idea chose it. Anything you cannot justify is a default (slop.md Part 0).
11. **Could this be another brand's film?** Swap the logo and colours. If the film still works unchanged for a competitor, the idea came from the category (idea.md, cover-the-logo).
12. **Importance budget:** at most 25% of beats are importance 3; the hero moment is one of them.

---

## Slop tells for this topic

| An AI default would | The designer does |
|---|---|
| Open on a logo, a title card or an empty frame, then animate in | Open on a scene already in motion (card mid-open, word half-risen, log scrolling) (M933, M938, M939) |
| Build five beats of equal length and equal energy | Shorten beats toward the peak, hold only after payoffs, one strongest frame at 60-75% |
| Decide each beat in isolation and crossfade the seams | Plan the seam first: carried object, same pose and velocity, cut mid-motion |
| Give every beat the same easing, the same accent, the same cursor behaviour | One clock, one grammar, one accent with one meaning, one cursor art, held across the film |
| Describe a beat by effects ("zoom, glow, fade") | Describe it by what it buys: "the viewer ..." |
| Stretch beats to fill a longer film | Add beats and chapters; beats stay 3-7 s |
| Put the product in on frame 1 in full browser chrome | Claim in type, hard cut, product performing the claim in a cropped fragment |
| Bounce every pop and add glow everywhere | One overshoot payoff in the whole film; flat colour elsewhere |
| End on a settled logo that fades out | End mid-motion, or on a lockup that stays alive; no fade-to-black as the default |
| Treat the accent colour as decoration across the frame | Accent has one meaning and appears on at most one element per scene |
| Number the chapters, label the acts, put the film title in a corner | A chapter is a ground change plus a carried object; the frame holds the claim, the product and the logo once |
| Pick claim -> cut -> proof -> cta because it is the skeleton in the file | Write the first idea, find two of other kinds (section 3a), cover the logo, choose |
| One flat swatch ground per act | A surface per act: ground + light + depth + texture, written down per act (section 4 item 8) |
| Treat every beat as important and animate every line | Importance budget: at most 25% of beats at importance 3 |
| Make the logo the dot that grows out of a carrier, every time | The logo arrives by cause; a carrier is optional and must travel |
| Hold a frame for "reading time" with nothing alive | A designed breath (0.6-1.5 s, reason stated) before a payoff; one living thing on any held frame |


---

## FILE: references/idea.md

# Idea: finding the one thing only this brand could film

Order of work here: PAGE, the brand inventory, a first idea, two more of different KINDS, the cover-the-logo and competitor-swap tests, the pick with a reason, then the cues and the copy. Write it in the head of `film/STORYBOARD.md` (the worksheet is in `director.md`); a plan with no idea line does not get built. Don't stop to ask routine questions: state your assumption in a line and continue.

## 1. PAGE: what the film is for

Four lines, written before any effect is chosen. Every later decision is judged against them.

| | Question | It decides |
|---|---|---|
| **P** Problem | What is this film fixing? (Sometimes the honest answer is "not a film".) | whether a beat earns its place |
| **A** Audience | Who watches, where, in what state? (a feed on mute, a buyer on a call, a developer at 11 pm) | pace, density, vocabulary, type size, sound on or off |
| **G** Goal | Awareness, conversion, education, retention: what should they do after? | structure and the ending |
| **E** Emotion | Where does the viewer start (bored, sceptical, in pain) and where do they end (relieved, curious, amused)? | music, pace, weight, colour |

The emotional delta is the payload: the bigger the distance between where they start and end, the better the film performs. Lock things in this order: story, then frames, then style, then copy, then motion. Opening the animation before the story is locked is the commonest way a project goes wrong.

The one true thing: if the brief names a feature, find its real details (changelog, docs, the UI itself). If it names only a brand, the launch is yours to define: one real feature, one real behaviour, one real user moment. Specific beats general: a real example, a real number, a real time of day. Leaving things out is the point; 15 s holds 3-5 beats and ONE idea.

## 2. Brand inventory: where the idea is hiding

After capture and after looking at `film/brand/board.png` and `screens/`, fill this in (a table in STORYBOARD.md, one line per row, "none" is an answer):

| Look at | Ask | Typical idea that comes out |
|---|---|---|
| The logo's shape | What product object or gesture does it resemble? A pill is a toggle; a ring is a progress loop or a jar; three bars are sound; a folded corner is a page turning. Could it become that? | the mark IS the control or the character |
| The core control | What does a user touch? A play button, a search bar, a slider, a send arrow, a toggle, a blinking cursor. | the film's one cause-and-effect lives on this control |
| The signature material | What does the product's screen fill with? Cover art, listings, maps, code, photos, receipts, waveforms, paper. | that material is the ground and the hero image |
| The key verb | Split, play, find, ship, verify, mix, track, capture. Can motion perform the verb (and the type)? | the verb is performed on screen and on the key word |
| The success moment | What is on screen when it works? The ride arriving, the payment landing, the tests going green. | the film is built backwards from this frame |
| The voice | Read the site's H1s and buttons aloud. Deadpan, warm, cocky, technical? | your copy and your timing sound like that |
| The colour logic | Which colour means "on", "yours", "new", "error"? | colour in the film keeps those meanings |
| The type | Geometric, grotesk, humanist, serif? Big tight display or small careful UI? | their type sets the rhythm; follow it, serif included |
| What they would never do | A calm brand doesn't glitch; a playful one doesn't wear black-tie chrome. | the edges you respect |

Translate: keep literal the logo (never redraw), typeface, colour values and meanings, real UI, real copy, real behaviour. Invent the stage, camera, light, metaphor, choreography, sound, drawn in the brand's grammar (its corner radius, stroke weight, type, colour rules, pace). Amplify a micro-detail into weather: the iridescence in an icon becomes the light of the whole film. Give the logo a job (the button, the radar centre, the toggle, the cursor, a word in the sentence); a logo that only appears at the end as a sticker is wasted. Puns on the name are the weakest ownership.

## 3. First idea, then two of different KINDS

1. Write the first idea down. It is nearly always the name's first association or the category's costume (`judgment.md` section 7, reach 7). Put it aside.
2. Write at least two more, each as ONE sentence that predicts what happens on screen ("competing appointments physically yield until one shared interval opens"; "premium, smooth, cinematic" predicts nothing), and each a different KIND of film:

| Kind | Shape | Works when | Costs / fails when |
|---|---|---|---|
| UI documentary of one real task | one specific case from question to result, the camera does the explaining | the product is a tool people do something in | needs real or convincingly specific UI with identity (`world.md`); a feature tour is the failure |
| A single held shot that slowly changes | one take, one subject, something changes under the camera | one object or one material carries the brand | needs a world worth looking at for 15 s; empty is the failure |
| A joke with a character | a small figure, a deadpan problem, the product as the straight man | a funny, relatable problem; a playful brand | the character must be drawn in the brand's grammar; no mascots from the category |
| A typographic essay in the brand's voice | words are the picture; each performs its meaning | the product's value is a sentence; the voice is the brand | the writing must be good; a centred title page is the failure |
| A montage of real output | many real results, edited to a rhythm | the product makes things (images, sites, songs, trades) | the output must be real and varied |
| Stillness that breaks | calm held, then one cause breaks it, then calm again | the brand sells relief, silence, focus | the break must be earned by a visible cause |
| A transformation chain | A becomes B becomes C becomes the logo | rarely: the chain IS the product | the most over-used shape; the house style in `judgment.md` section 7. Do not pick it because it is the film you always make |
| Claim, cut, proof, cta | a claim in type, a hard cut to the product performing it | a clear one-line promise with a demo | the default skeleton of `director.md`; just one shape among these |

3. Test each with: **cover the logo** (does it still say which company?) and **swap in a competitor** (would the film work for them with the colours changed?). If it would, it is the category's film, not an idea yet.
4. Pick the one that could only be this brand AND that you can make well with the assets and renderer you have. Write the reason in a line. The idea is chosen, not averaged: never combine all three.
5. Scope check: the idea predicts the hero moment (`world.md`, the screenshot test). If you cannot name it, you have a topic, not an idea.

Optional precedent: `python3 "$SKILL/scripts/precedent.py" query --beat proof --content ui --text "<what the beat shows>"` returns rule-only, ID-cited precedent from the measured moments (also `show ID`, `rules`, `stats`; see `tools.md`). It is evidence for HOW (timing, sizes), never a picture to copy.

## 4. Metaphor bank: abstract words to images

Ask what the word looks like or what it is the opposite of. Use each metaphor once per film; reusing a visual reads as padding.

| The script says | What worked |
|---|---|
| "top 1%" | 100 identical dots or people, everything dims except one, which takes the accent; or a pie where the camera pushes into the 1% slice |
| "8 principles" | 8 abstract shapes that gather into one form; the number and the concept become one image |
| "getting attention" | a light sweep across a dark field of identical things, catching one |
| "over a weekend" | a calendar whose last two days light up |
| "commoditized" | many identical objects flooding in; "differentiated" is one thing standing apart |
| "blank canvas" | an actual empty artboard with a cursor about to draw |
| "billion-dollar" | the word at 3-4x the surrounding type, alone in frame |
| "stop scrolling" | cut on the action: a feed that halts dead on the word |
| a named AI chat product | its real UI (model picker, prompt box) at real proportions, never a mock-up |
| the product "thinks" or "works" | an object from the customer's world (a wok, a ledger, the real log), never an orb or sparkle |

Take props from the audience's culture, not the category's clip-art (a snack pouch, a group chat in slang, a muddy running shoe at dawn). Not rockets for launch, shields for security, lightbulbs for idea.

## 5. Script cues (when there is VO or a written script)

Mark each line with its cue before designing; each cue gets a visual:
- **Numbers** ("8 principles", "top 1%") get a visual built from that number, never a caption.
- **Abstract nouns** ("attention", "weekend", "blank canvas") get a concrete metaphor (section 4).
- **Names** (product, brand, person) get a name or logo beat with its own hold.
- **Contrast words** ("but", "not anymore", "instead") get a turn: a change of ground, colour, scale or camera.

Not every word goes on screen. The voice already says the sentence; the screen shows the one or two words that matter. From "Over 5 lakh 57,000 apps were built last year by AI over a weekend", show "557,000 apps, built by AI". Mute test: mute the audio and read the picture alone; do the visuals tell the same story as the words? "Think from a blank canvas" over a video-editor timeline is incoherent. Also test the opposite: with the audio only, is anything missing that the picture should have carried?

## 6. Copy voice

- **Write like the brand speaks, then cut half.** Use the site's real phrasing where you can; an official launch line verbatim beats a stock one (7 against 4 in one judged round). Sentence case with a full stop reads as a person; Title Case Benefit Lists read as a template. One sentence across a 16 s film is allowed. Sentence-length type with an aside is allowed ("(even yours)").
- **Real UI text beats marketing text.** Introduce the feature where the user will meet it (a tab typing itself into the real nav) instead of a headline describing it.
- **Copy tells to avoid:** "Not just X. It's Y."; triplets of one-word sentences ("Faster. Smarter. Yours."); "Unlock your potential"; "Meet X"; "the future of"; "superpowers"; "seamless"; benefit trios; on-screen disclaimers ("illustrative imagery"); chains of puns on the name; "Learn more"/"Get started free" as the last line. If a line could be pasted into any launch, rewrite or delete it.
- Protect the writer: the copy is often the best part of an AI film. Give the picture its own job instead of illustrating each noun.

## 7. Three worked examples (invented brands, deliberately different)

Do not borrow their looks; they differ in kind, ground, light, sound and joints on purpose.

**Pinhole** (camera-roll cleanup; mark: a circle with one dot). Inventory: the mark is a pinhole; the core control is the thumb's swipe; the material is the user's own photos; the verb is "sort"; the success moment is a 14,000-photo roll becoming a quiet 40; the voice is dry and lowercase; colour logic: warm paper, one red delete. First idea (discard): photos flying into a neat grid under "Declutter your memories". Others: a joke with a character (a thumb with a deadline); a held shot. Pick: **one held shot** at real scroll speed on a warm desk lit by a window; the roll scrolls faster than reading, the thumb stops on one photo, everything else slides away off the frame edge, and the lone photo's highlight is the pinhole mark. Hero moment: the stop. Sound: a thumb-on-glass tick that speeds up, then a dropout and one low note. Ending: the mark, small, on the warm ground, 0.8 s. World: photographic ground, window light, shallow depth, grain.

**Halyard** (deploy tool for solo developers; mark: a knot). Inventory: the control is one button; the material is a build log; the verb is "ship"; the success moment is red turning green at 03:14; the voice is tired and exact; colour logic: red = failing, green = live, nothing else is coloured. First idea (discard): a rocket and a progress bar. Others: a montage of strangers' deploys; a UI documentary. Pick: **UI documentary of one real task** on a light paper-white ground: 03:12 a failing build, the camera macros into the single red line, the fix is typed in the product's own field, the line goes green and the status dot, a loose rope end, ties itself into the knot mark. Real fragments of the captured UI, cropped by the frame, lit by a cool key; no invented dashboard. Sound: room tone and keyboard, silence before the green, one soft hit at 03:14. Ending: the tied mark on the paper ground, 1 s.

**Plainer** (a bank that writes in plain English; serif wordmark). Inventory: the control is "read the contract"; the material is words; the verb is "say"; the success moment is one sentence left; the voice is warm and direct. First idea (discard): coins and a shield. Others: a UI tour of the app; a joke with a lawyer. Pick: **a typographic essay in the brand's voice**: a dense page of fine print in the brand's serif, a bar draws a line through each clause, the words that survive slide together until one sentence stands ("We charge you $4 a month. That's it."), and the page itself shrinks to a card. Light ground, warm key light on a paper texture, no UI at all until the last second. Sound: a pencil strike per cut, no music until the sentence lands, then one chord. Ending: the sentence, then the name on the voice.

Notice what each shares: a stated reason, a cause for every joint, one hero moment, a world, a quiet ending. None of the three could advertise a competitor with the logo swapped.


---

## FILE: references/judgment.md

# Judgment: what good is, and when the "slop" thing is right

Craft (curves, coordinates, sizes) is in the other references and decides HOW. This file decides WHAT is worth making. It comes from ~50 designer-made films, ~30 AI-made ones, 52 ranked human films, the user's own picks and rejections (`taste/verdicts.md`) and the before/after fixes in `taste/edits.md`. In the whole study the tools were the same everywhere (push-ins, cursors, typed text, gradients, 3D). What separated films was a decision about meaning. Examples are described, not named: borrow the reasoning, never the look.

Nothing here is a rule you pass. If you have a better reason you have a better film, but you must be able to say the reason in one sentence about THIS brand.

## 1. The eight judgments

Each: when, prefer, because, evidence, and where it stops being true.

**1. The idea belongs to the brand.** WHEN you look for the film's idea, look at what the brand already owns before inventing: logo shape, core control, signature material, key verb, success moment, voice. PREFER the moment its own shape turns into the product's action. BECAUSE that is what the viewer cannot get from a competitor.
- Evidence: a launchpad's pill icon was the same shape as its currency toggle, so the logo became the switch; a chain-link icon split into its logo's two strokes; a bot logo's two highlights became its eyes (8 of 10, among the top human films); a counting app's receipt became the fifth stroke of a tally mark (best AI idea in one re-analysis). In every film that scored, the best moment was brand inventory turning into the product's action.
- The losers took the name's first association: a name that suggests stars became stars, a name that suggests fire became an orange glow. Hollow-but-correct films lost 41-56 and 44-57 to a film that simply used the brand's own launch picture.
- Test: cover the logo, then swap in a competitor's. If the film still works, it is the category's film.
- Fails when the "asset" is forced. A pun on the name is the weakest ownership; material, behaviour and voice are the strongest. Invent the surroundings (stage, camera, light, metaphor) and keep the product literal (real UI, logo, typeface, copy). A film that invents everything has nothing of the brand at a visible size. With no brand, decide one on purpose and write the reason (one hue family tied to the audience, one type family tied to the voice, one material, one behaviour); never the category costume.

**2. The viewer watches something happen.** WHEN copy names a capability, let the viewer watch its consequence. PREFER one specific case with stakes, real content, proof before claim. BECAUSE a claim in type is a caption and a result on screen is evidence. Sections 2 to 4 below carry the detail.
- Evidence: a price line crosses $98.50 and a real notification fires; a toggle replaces the verb "complete" and flips to DONE; a CI run goes red at 03:12 and green at 03:14. The weakest films stated claims over thumbnails at 3 percent of frame height.
- Fails when invented specifics are presented as real. Illustrative content is fine if it is plausible and declared in NOTE.md (never as an on-screen disclaimer).

**3. Every beat causes the next.** WHEN you leave a scene, turn the current object into the next one. PREFER the interface's own gestures as joints: a click that floods the frame, a caret that becomes a number, a sentence that becomes an input, a dock icon that becomes the next ground. BECAUSE a film of motivated joints reads as edited and a film of resets reads as a slideshow.
- Evidence: the user's own verdict, "joints that each had a physical cause beat films of repeating cards"; the thread objects in the best films (a dot through six scenes, a stroke, a "$42"); hard cuts landed on motion with the object position-matched (M916 hides a theme flip in a 4-frame flat dip while the pill's slide carries across; M966/M969 contract the old container and replace it outright).
- Fails when the carrier is the idea's costume: a pinned pill, a dot that becomes the logo by default. A carrier is optional, travels at every seam and never sits at fixed coordinates across more than two shots. A hard cut is a decision with a meaning (new task, punchline, contrast), not a rest.

**4. Emphasis is spent, not spread.** WHEN you size, colour, speed or silence something, ask what it means that this thing is special. PREFER two sizes doing the work (huge for the one word that matters, small for everything between) and one lit thing per frame. BECAUSE "this is a big one" set in the smallest type, then "MORE." enormous, is how it would be said.
- Evidence: the top-anchored human film (9 of 10) is a still picture 55 percent of the time and sets its biggest aside in its smallest type. Human films' mean motion median is 6.8 (IQR 4.4-9.8); the with-skill AI films ran 11.7, above the human 75th percentile, and the user picked the calm film in one round (u5).
- The importance budget (section 5) and "spend scale once": endings usually get smaller; a small mark after a full-frame climax reads as confidence.
- Fails when everything is the exception: giant type everywhere (TYPE-SCALE 9 in 18 of 21 direction files), energy 7-8 in 21 of 21.

**5. Time breathes.** WHEN something matters, hold before it: stillness or silence is what makes an arrival land. PREFER reading to take exactly its time (1-3 display words 0.5-1 s, a sentence 1.5-2 s, never a paragraph) and the film to stop before the idea is exhausted. BECAUSE a film that never stops has nowhere for anything to land.
- Evidence: measured music dips of 8-15 dB before the major transformation in several human films; the tightest films were 15-20 s, the 40-90 s ones each repeated one device or ended twice; 22 of 51 gold films end calmly. No-skill AI films that froze 8 s of 15 were the worst.
- Reconciled with "no dead frame": a held frame keeps one living thing (drift, caret, light, a breath of sound). A designed breath of 0.6-1.5 s before a payoff, with a stated reason, is good. An undesigned freeze (a v1 dictation-app test: 0.9 s unchanged while a card waited; 7 s on one card) is a fail. look.py prints the human band as a question.
- Fails when "breath" is a euphemism for empty (a v1 music-app film: 67 percent still, a small UI on black for 4 s, a 3.8 s logo hold; judged "restraint pushed into emptiness").

**6. It sounds like the brand.** WHEN you write words or score, ask how this brand would say or play it. PREFER real phrasing, sentence case, an aside; phrase-level sound (a section change where the picture changes, silence before the hit, 1-3 hand-placed hits). BECAUSE copy and sound are where templates are recognised fastest.
- Evidence: the no-skill copy was often the best part of AI films ("We were done before the logo was."), and v1's rules silenced the writer; official launch lines beat stock ones 7 to 4; music that ignored the edit scored 5 against 7.
- Details in `idea.md` (copy voice) and `sound-sync.md`. Measured delivery band: about -14 LUFS integrated, true peak at or under -1 dBTP, a small loudness range.

**7. One world.** WHEN you invent anything, draw it in the brand's grammar (its corner radius, stroke weight, type, colour meanings, pace) and under one light logic, one lens, one rendering style. PREFER a world with ground, light, depth and texture over a swatch. BECAUSE assets in four styles (flat icon, stock 3D, photo, glass) read as stock however polished each is, and blur, grain, aberration and bloom belong to the camera, so they apply consistently and appear with motion.
- Evidence: "Left is better in everyone": photographic plates, a paper ground, a 3D object, real shutter blur and designed sound beat the same films in flat silent vector (v2 over v1, three reels). Six of ten no-skill AI films sat on near-black; under a third of human films did and 22 of 52 were bright. A light ground is as premium as a dark one.
- Details and tools in `world.md`.

**8. Made with ambition.** WHEN the idea is chosen, the hero moment gets your hardest work (real 3D, a shader, a dense composition, a physical simulation, an image plate you generated for a missing surface). PREFER one focal point inside a built world. BECAUSE restraint decides where emphasis goes; it is not doing less. "It should have more stuff than this, but it should use the animations, the fonts, the logos." (user, `verdicts.md`).
- Evidence: a music-app round 1 to round 2 correction (v1 had no tells but looked unfinished; v2 with real covers, silence until the click and -14 LUFS had 29 percent still); a ring-logo test (the ring logo as a jar, real brand type, a coded score, 54 percent still) over slides at 91 percent still with invented stats.
- Fails when richness is clutter (the user picked a calm legible film once). One focal point, many layers.
- A small UI on a black void, long empty holds and a lone logo is not taste; it is the minimalist default.

## 2. Consequence over claim

WHEN the copy names a capability, replace the adjective with its result.
- Not "smart alerts": the user types "ping me near $98", a line crosses $98.50, a notification fires. Not "aligned": a cursor drags the wrong-order word into place. Not "private": a coin is scanned into a ghost of dots. Not "500 videos": a grid of hundreds that keeps flowing.
- Strongest: the product performs INSIDE the sentence. A toggle replaces the verb "complete" and switches to DONE; a prompt box opens in the gap between two words of the headline.
- A claim with its proof: proof first, then the claim ("Launch in one day" after the setup flow ran). A number is a graphic only when it is real and the film makes you feel its size. "10x faster" with nothing to back it is weak at any scale. Counters follow a cause (the control that triggers them), and land on a round value for a claim, a specific un-round value for a data field so the screen feels real (M954, M955, M958).
- When the product "thinks", show an object from the customer's world (a wok for a food-ordering agent, the real agent log), never an AI symbol: no orbs, sparkles, neural nets, glowing brains, scrambled-glyph text.
- When you follow a case, follow one with stakes: one trade, one lead from discovery to the team chat, one shop built from one prompt.

## 3. Act out meaning on the type

WHEN a key word has a physical meaning, make the word do it. A bar slices "splitting" apart; "with leverage" widens its own letter-spacing; "more expensive" tightens; a word too big for the frame makes the camera pan across it; in "we draw attention to something important" every word leaves except "important". The viewer gets it before they read it. Cost: one beat of design. Condition: only for the one word that carries the film; once per film.

## 4. Specific, real content

Specific, slightly odd, well-designed demo content (a shop for vintage Japanese postage stamps, microgenres like "Solarpunk") is the cheapest proof the product is real. "Project Alpha", "Your Brand Here", lorem ipsum, a sender "Name" with the subject "Re: Update" prove the opposite. Order of preference: real captured copy and screens; real-looking specifics you declare as illustrative; an honest abstract idea. Never invent stats, users, testimonials, partners, songs or UI and present them as real. The feature is introduced where the user will meet it (a tab typing itself into the real nav; the camera pushing into the real "Share as template" button until it is the headline) rather than described.

## 5. The importance budget

Every line or beat gets a number before design: 1 connective (fast, small, a cut or word swap), 2 supporting, 3 the point (slower, larger, held to reading time plus 0.5-1 s, its own sound). At most 25 percent of beats are 3. Animating every line the same is the number one AI tell. When a line has a number, the number is the hero at 2x scale contrast or more; emphasise by scale, then colour, then isolation (weight last); when two elements fight, apply via negativa and delete one. The 60/30/10 colour split: the accent marks the one thing that matters, and it keeps one meaning ("AI acting", "on", "done"). Colour reports state changes (blue = speaking, red = falling, green = solved); ration the brand colour so it arrives as the brand; treat it as light more often than paint; never place it on a word because of its position.

## 6. Honest seeing

You can't hear or feel a film, but you can look. v1 failed most when it ticked its own checklist. Order:
1. Is there a film in this file (G0), and one frame worth a screenshot?
2. Describe every sheet frame in one sentence: what is on screen, what is the hero, would it pass as a slide.
3. Thumbnail test (can you tell whose and what at sheet size?), cover test (cover the logo), mid-change frames (`mid.jpg`: broken half-words, collisions, ghosts), real speed (reading time against on-screen time).
4. Fix in this order: anything untrue or broken; the idea and what the viewer must understand; connections between beats; hierarchy and scale; timing; surface and finish; sound polish. Two or three honest passes beat ten cosmetic ones.
5. Describe what you checked, quote the numbers the scripts printed, say what you'd still improve. Never certify your own film as good; only the user decides taste (`blind_review.py`).
A 15 s black render was once certified "VERIFIED / CLEAN" by its agent. That is why gates are computed on the render.

## 7. The default mind

Slop is what comes out when no decision was made. Notice these in your plan and in the render. None is banned; each is fine if you chose it for a reason you can say in one sentence about this brand.

| # | The reach | Notice-it question |
|---|---|---|
| 1 | A page, not a picture: left headline + sub-line + phone; centred title + subtitle; content swapped into slots | Would this frame work as a slide or a website hero? |
| 2 | Showing everything: every feature gets a beat, equal weight | What is the ONE thing? What did I leave out on purpose? |
| 3 | States, not events: things fade in and hold | What moves, what does it cause, what does the viewer see change? |
| 4 | Premium pastiche: near-black, radial glow, gold/coral spark, serif-italic accent, tracked small caps | Is the ground dark because the brand is, or because dark feels expensive? |
| 5 | Production metadata as decoration: HUD corners, "BAR 1/8", "01 / 04", versions, disclaimers | Does the viewer need this to follow the film? (They never do.) |
| 6 | Invented proof: stat walls, unsourced counters, skeleton bars, redrawn logo, emoji icons, "Good morning" cards | Is every number, name, UI string real or declared illustrative? |
| 7 | The name's first association (a star-like name to stars, a fire-like name to glow, launch to rocket, security to shield) | What was my first idea? Did I generate two others of a different kind? |
| 8 | Effects as quality: a new technique every beat | Which effect does the idea need? Delete the rest. |
| 9 | A script with illustrations: a picture under each noun | Does the picture have its own job apart from the sentence? |
| 10 | Sound as wallpaper: a loop at one level, an onset every half second, or silence by default | Where does it breathe, where does it hit, where does it leave? |
| 11 | The ending as a web footer: logo + tagline + pill + URL, held | Does the ending land once, quietly, and end? |
| 12 | Minimalism as a hiding place: a small UI on black, long holds, a lone logo | Is it empty because the idea wants silence, or because I didn't build the world? Where is the screenshot frame? |

The over-designed house style (what models do when told "don't make slides, be bold"): a giant word cropped off the frame, in every film; the repeated-word marquee; texture, video or gradient filling the letters; a colour flood or circle wipe between beats; a small dot that becomes the logo's dot or full stop; a text strip sandwiched between texture rows; everything always moving with holds forbidden; every film a chain of "X becomes Y becomes the logo". Measured in the 21-direction study: giant cropped word 20 of 21, material inside the letters 17, flood or circle wipe 19, dot-to-logo 11, lockup built from the motif 21. Eight brands read as one designer's reel in eight colourways. Each move is legitimate when it IS the idea for this brand. As proof of effort it is the new slop.

Self-check: with the logo and colour swapped, is this the same film I'd make for another brand? Which of my choices did I decide, and which did I reach for?

## 8. When the slop thing is right

Taste is conditional. Everything AI films overuse was used well somewhere in the study, under a condition.

| Usually a tell | Works when |
|---|---|
| Typewriter text with a caret | The product IS something you type into, or the caret becomes something (a divider, a letter of the logo, the UI). Fails as a reveal style on every line and on a headline. |
| Centred still end card | It follows sustained motion and echoes the opening; the logo arrived by cause, not a fade. Short (0.6-1.4 s). |
| Soft gradient or glow | It is the brand's own material, a named object with a job, or one light source that changes with the mood. Never the same floor glow under every scene. |
| Serif in a sans film | It is the brand's own face, or a deliberate second voice (the brand speaking against the UI), used rarely and large. |
| Dissolve, blur transition | The blur copies a real gesture (focus pull, scroll, whip) with a direction, or the dissolve IS the meaning (private = dissolving). Calm brands may fade. |
| Hard colour flips | The colour change is the story beat and an object carries across the cut. |
| Slide grammar (centred line, flat field, cuts) | Paced to a voice at speech rate, the type never changes position, and a second visual voice adds wit. Never as a page. |
| Mostly empty frame, small text | Exactly one subject, something leads the eye (cursor, voice, eyes), and it lasts under ~1.5 s; not at phone size. |
| A number counting up | The number is the real offer and its size is the point, tied to a cause. |
| Template moves | Deliberate quotation (satire): bland visuals against loaded copy is the joke. |
| Low frame rate, no blur | Used consistently as a chosen texture. |
| Monospace headline | It does a job (reads like a bill or a log) and gives way to the brand font when the product arrives. |
| A fade to black, a dead calm ending | The brand is calm and the film breathes throughout; 22 of 51 gold films end calmly. |


---

## FILE: references/layout.md

# layout.md: where things go

See also: type.md (word entry and timing; meaning on the word), motion.md (eases, camera), ui-demo.md (cursor and UI behaviour), close.md (lockup builds and holds), director.md (film system, film shapes), world.md (what the ground, light and depth are made of), brand.md (using the capture's real screens and photos), slop.md (Part 0 on the plan; patterns N1-N25), tools.md (`scripts/lint.mjs`, gate G5).

Placement rules for a motion-graphics film, measured from 53 short launch/explainer moments (IDs M913-M974). Use it to put every element on the frame without guessing: anchor, extent, size, how many things share the frame, what overlaps what.

Conventions. Frame = 1.0 x 1.0, origin top-left, x right, y down. W = frame width, H = frame height. Type sizes are **em (font-size) as % of H** unless marked "ink". Ink height (ascender to descender) is about 0.75 em (M921: 66 px em = 9.2% H, ink 7% H). Time as `s (f@30)`. Rule format: **WHEN** situation -> **DO** decision -- *because* effect (evidence IDs). Items marked PRACTICE are not evidenced in the source films; they are extrapolations.

---

## 0. Page chrome is never part of the film (gate G5)

A film is not a web page, a slide or a design-tool screenshot. Anything that makes the frame look like a page layout (labels, counters, headers, footers, kickers, brand strips) is page chrome. It comes from the renderer's house style and from the urge to look designed; viewers read it as a template, and this user rejects it hardest. The only text on screen is the claim, the product's own UI words (inside the UI fragment), and the logo once. Nothing is "justified": delete the element.

**Detectable patterns** (each one is a FAIL; `scripts/lint.mjs <index.html>` finds them on rendered DOM, see tools.md; you find the rest on the contact sheet):

| Pattern | What it looks like | Typical origin |
|---|---|---|
| Corner or edge label | small text in the outer 12% band (x < 0.2 or > 0.8, y < 0.14 or > 0.86) that repeats across frames | brand name, film title, scene name pinned to a corner |
| Tracked-caps brand label | uppercase text with positive letter-spacing at small size ("BRAND NAME", "A NEW MODEL FROM...") | "editorial" look |
| Chapter counter | "02 / SPEAK", "01 - THE WAIT", "Step 2", "Chapter 3", "Act II" | numbered chapters read literally |
| Timecode / metadata | "T+01.6s", "BAR 1/8", "120 BPM", "30 FPS", "1920x1080", version numbers, (c) | the look of an editing tool |
| Header or footer bar | a strip across the top or bottom holding a logo, nav, a price, a URL | landing-page habit |
| Kicker above a headline | a small line (often tracked caps) directly over a larger headline | eyebrow text |
| Progress bar or hairline | a thin line that fills or sits above a label | deck/player chrome |
| Corner brackets / crop marks | L-shaped marks in the four corners | "HUD" decoration |
| Scene label chip | "Messages", "Mail", "Editor" above a shot to name it | looks informative; the UI should show what it is |
| Deck layout | a left-aligned headline block at x < 0.2 (with or without a sub-line) beside right-side media; title-then-content | web and keynote priors |
| Pinned element | a pill, dock or caption at identical coordinates through 3+ shots | "recurring carrier" taken literally (slop.md N8) |

**The pro alternatives, stated:**
- A statement is **one centred line** at y 0.52-0.54 paced to speech (R1.1), or a **split phrase** whose far half becomes an object (section 2), on screen briefly, handing off to something already moving.
- Identity comes from the **logo placed once, at the end**, and from the world looking like the brand (its surfaces, type, colour logic), never from a label.
- A chapter or act break is a **ground change plus a carried object** (transitions.md T1 + T15), never a number.
- The product is a **camera-magnified fragment** of its real UI inside a built world (R5.1, world.md), and the UI names itself by showing its real icon, layout and words.
- A number is a **physical quantity inside a beat** (type.md section 8), not a caption in a corner.
- Edge cropping is of *content* (R9): figures, cards, a device. Text, labels and logos stay out of the outer 12% W / 10% H band unless the crop is the point.

---

## 1. The frame as coordinates

| Zone | Coords | What lives there | IDs |
|---|---|---|---|
| Centre band | y 0.43-0.55 (baseline 0.52-0.54) | Every one-line statement, headline, counter, lockup | M914 .53, M916 .44, M918 .53, M919 .54, M920 .45-.52, M934 .43-.55, M935 .47-.53, M936 .53, M941 .48-.53, M947 .50, M964 .52, M965 .50 |
| Optical centre x | 0.46-0.50 | Centred text. Final titles sit left of true centre | M947 .47, M957 .46, M973/M974 lockup spans .33-.67 |
| Upper band | y 0.14-0.28 | Heading stacked above a hero visual (square film only, where heading and card fan read as one picture; in 16:9 a heading over content is a title-then-content slide) | M932 |
| Sub-line | y 0.57-0.61 | One line under a *name or lockup* (R7.3), 0.05 H, light grey; never a sub-line under a held headline (that is a slide) | M916 |
| Lower caption band | y 0.86-0.95 | Voice-synced caption pill, small italic subtitle: only when it is the film's own idea (a caption that is part of the product's UI), never a recurring caption at the same y on every beat (feature-tour tell, slop.md N6) | M954 (pill top .86, 0.08 H tall; subtitle .92-.95) |
| Left text margin | x 0.10-0.14 | ONLY a one-line phrase with no sub-line and no kicker, on screen under 1.2 s, handing off to an object already moving on the right (a split phrase). Never a held headline block | M920 .14, M938 .14, M966 .10 |
| Content margin | 0.04-0.12 W | Nothing nearer the edge unless the crop is the point (section 9). No text, label, logo, counter or brand name lives in the outer 0.12 W / 0.10 H band; it is empty or it is cropped content (section 0) | M913 card x .12-.88 |

**Width of a statement (derived).** Ink width in W is about `0.45-0.5 x em(%H) x characters / 1.78` for tight-tracked Inter-class type at 16:9. Examples: a 20-character 3-word line at 6.7% H spans .32 W (M941); 5 words at 6.7% spans .54 W (M936); 26 characters at 10% spans .72 W (M920); 4 words at 10% spans .54 W (M920). Cap any held statement at about 0.8 W; wider than that breaks to two lines (line pitch 1.15-1.35 x em: M933 .065 em / .08 pitch, M938 .09 em / .12 pitch).

**R1.1** WHEN a statement is one line and centred -> DO put its baseline at y 0.52-0.54, ink span 0.30-0.56 W for 3-5 words at 6.5-10% H, up to 0.72-0.78 W for 5-6 word lines at 10% -- *because* the eye's rest point is slightly above geometric centre and 40-57% of the frame stays empty above and below (M914, M919, M920, M936, M941, M947).
**R1.2** WHEN the thing is a final title or last word card -> DO set it off-centre at x 0.46-0.47, y 0.50-0.53 -- *because* an exact-centre title reads as a default template; a 0.03 W offset reads as placed (M947, M957).
**R1.3** WHEN the opening word is the thesis -> DO centre it at (0.50, 0.49), 33% H em, ink 0.75-0.91 W, then shrink -- *because* one oversized noun fixes the subject before anything else exists (M937; M947 glyph-ring cluster 33% H). This is an arrival that decelerates (motion.md 3.3), not a recipe for a giant cropped first word in every film: spend scale once (director.md section 6) and give the word a physical cause or surface.
**R1.4** WHEN a phrase must be left-aligned (a split phrase whose far half becomes an object: M958, M965, M966) -> DO anchor its ink-left at x 0.10-0.14 (two-phrase splits: left phrase at .10-.14, right phrase at .72-.78), keep it to one line, give it no sub-line or kicker, and cut or move it within 1.2 s -- *because* the empty right side gives the next object a landing zone, whereas a held left-aligned block with anything under it is a slide (M920, M938, M966; rejected as "like slides" by the user).

## 2. Off-centre layouts and when to use them

| Layout | Coordinates | Use when | IDs |
|---|---|---|---|
| Statement + hero object, split | hero centre (0.27, 0.50), r 0.16 W; menu left-aligned at x 0.70, bullet x 0.69 fixed, 6 words at 2.4% H, pitch 2.8% H; right 30% beyond the menu empty | One object with parameters/modes to name | M963 |
| Headline behind a device | headline centred behind the device, one sparkle in front (R8.1); device cropped (R9.4) | Product/hardware hero | M955 |
| Icon left of wordmark | icon x .33-.47 (0.14 W), wordmark ink x .49-.67; or flame .32-.38 + word .40-.68 | Any lockup (section 7) | M974, M946 |
| Mark right of wordmark | wordmark x .32-.60, 5-dot ring tail at x ~.65 | Brand where the mark is a loader/pointer | M926, M927 |
| Split phrase | halves at x .10 and x .72 with a gap that equals the inserted object's width | Sentence continues into an icon or waveform | M958, M965, M966 |
| Prompt box, end off-frame | box left x .42, top y .38, right end off-frame, never centred | Wide view of a long field | M931 |
| Centred card | portrait card .24-.29 W x .37-.41 H, centre (.51, .55) | A single output/product shot | M930, M932 |

**R2.1** WHEN you place one hero object and need labels/modes inside a diagram -> DO put the object on the left third (x 0.27) and the labels at x 0.70 -- *because* the eye reads object then list; the dead right edge keeps the list from crowding (M963). This is a lit object with a parameter list, not a text headline beside media: if the left element is a headline block, it is a deck layout (section 0).
**R2.2** WHEN a lockup has an icon and a wordmark -> DO put the icon left, same vertical centre, and let the combined bounding box (not the wordmark) centre on x 0.50 -- *because* optical balance beats arithmetic centring (M946, M974, M920).

## 3. How many things, how much empty

**R3.1** WHEN you compose any beat -> DO put 1 hero + at most 2 supporting elements on screen (statement frames: 1-2; UI frames: card + 3 rows; hook peaks: up to 4 groups for under 0.5 s) -- *because* the viewer reads one thing at a time; a 4th element must replace one (M913, M914, M930, M939, M947, M962).
**R3.2** WHEN you judge density -> DO budget ink + objects at 5-44% of frame area; the corpus's statement frames leave 85-95% of the frame free of ink (CTA lockup ~95%: M920; top and bottom ~40% empty every beat: M947; top 28% and bottom 28% empty around a magnified card: M913; top 0.27 H empty and nothing below y .56: M930; right 30% empty: M963) -- *because* free space is what makes a single 7% H line feel loud. "Free of ink" is not "flat": the free part is a ground made of something (a plate, a lit surface, texture, depth: world.md), with one focal point inside it. A frame that is only a flat swatch with a small element is the "minimalism as a hiding place" default; empty is allowed only when it does a job (a breath before a payoff, isolation after a matched cut) and for under about 1.5 s.
**R3.3** WHEN a long log/page scrolls past -> DO let the viewport run empty (M939 at 2.40 s: mostly empty below the last card) instead of inventing filler -- *because* a legible landing after volume reads as competence.
**R3.4** WHEN the claim IS a comparison (before/after, us/them) -> DO give the two things equal height and a shared baseline (Diagrams, comparison frame) -- *because* equal weight reads as a fair comparison (M936). This is the only case for equal side-by-side panels; in a proof see R3.5.
**R3.5 (HARD GATE, G4)** WHEN a proof or demo shows two panels (code + result, form + email, before + after) -> DO put them side by side in one frame ONLY if one is clearly the hero (>= 2x the other's area, the other a supporting texture) or the camera moves between them (a pan / push from A to B). Otherwise show ONE object per frame and cut or move the camera between them, carrying one edge or position across the cut. -- *because* two equal panels side by side read as a slide and each ends up at half the size it needs to be read; a test film with two 0.43 W panels failed this. Check: count the panels in every proof frame and compare areas.

## 4. Type size by role (em, % of H)

| Role | em % H | Weight | Tracking | Notes | IDs |
|---|---|---|---|---|---|
| Annotation / texture | 1.3-1.9 | 400 | normal | Unreadable on purpose (9-14 px on 720p), and only INSIDE a UI fragment or a diagram. Never a free-standing label, chip or caption pinned to a shot or a frame edge (section 0) | M962, M913, M939 |
| Menu item | 2.4 (pitch 2.8) | 450 | normal | inactive ~#A3A3A3, active black; colour only, never weight | M963 |
| UI card title / sub | 2.2-2.5 | 400 | normal | | M939, M940 |
| Orb/diagram label | 4 | 400 | normal | no box behind it | M966 |
| Ident title | 4.4 | 500 | -0.4 px (about -1% em) | | M962 |
| UI prompt text | 4-5 (3.1 growing to 3.9 as box enlarges; 6 when the line is the hero) | 370-450 | normal | the one readable UI object | M914, M919, M942, M949, M969 |
| Status / log line | 11 then 5.5 | 400 | normal | halves as camera pulls back (80 -> 40 px) | M919 |
| Phrase (supporting line) | 5-7 | 350-450 | -2% to -3.5% em | | M927, M930, M931, M936, M962-M969 |
| Headline | 7-11 (9 typical) | 400 (500-550 when branded) | -1.5% to -5.5% em | | M917-M921, M941, M944, M947, M953, M958 |
| Act-two / emphasis word | 16 (after 11 in act one) | 550 | -1.25% to -2.5% em | enters at 0.73 scale and grows into slot | M967 |
| Hero number | 22-29 | 400-500 | normal | blurred entrance can be ink 47% H at weight 900 (signature) | M936, M945 (24), M954 |
| Opening thesis word | 33 (ink .91 W) | 400 | normal | | M937, M947 |
| Name/brand word typed | 21 (cap 16) | 650 | -4% em | | M968 |
| Wordmark (sign-off) | 9-14 (cap 8-9; ink .22-.38 W) | 500-600, semibold only here | tight (collapses +20 -> -3 px while resolving) | | M920, M929, M932, M938, M946, M973 |

**R4.1** WHEN you need hierarchy -> DO change size by role (table above), not weight; weight rises only about 20% as copy becomes brand (400 -> 450 -> 480, M930-M932) and 600 appears only on the wordmark -- *because* bold reads as template; scale contrast reads as design (M930-M938, M962-M969).
**R4.2** WHEN a statement and a figure share a frame -> DO keep the sentence at 6.5-8% H and the figure at 22-29% H (about 3.5x) -- *because* the number is the claim and the sentence is its label (M936).
**R4.3** WHEN text must be read -> DO make it at least 4% H; below 2% H it is texture and no one should be asked to read it -- *because* readers need a stable target (M913, M914, M939).

## 5. UI framing

**R5.1** WHEN the UI is proof -> DO crop to a magnified fragment: modal/dashboard/rail 1.4-2x (M914 1.6, M916 1.5, M917 1.675, M918 1.42, M931 2), one card or one button 2.3-4.4x (M913 3.3, M943 2.33, M949 3.86, M919 4.39; M956 button .04 -> .27 W is an outlier at 6.8x), then pull back to reveal the product -- *because* one readable object at a time, and the pull-back becomes the "it was inside a real product" beat.
**R5.2** WHEN you show a screen -> DO show no *browser* chrome (no browser frame, URL bar, bezel, OS menu; the surface is a floating card, rail, modal or dashboard plane in a built world, world.md) -- *because* chrome says screenshot; a floating plane says designed (M913-M920, M939-M946). The plane still needs **identity**: the real icon, sender, time and sentence from the product, real density, a surface that contrasts with its ground. A generic white rounded card with a toolbar of three circles and a send arrow, or a dark card saying "Good morning" with a status dot and "label - value", is vibe-coded UI (slop.md N5); build from the capture's real screens (brand.md section 3).
**R5.1b (HARD GATE, G1)** WHEN the UI is the proof -> DO check the render: the one readable object's text is >= 0.04 H AND the fragment fills >= 0.55 W (or is deliberately cropped by the frame edge). A small card (~0.3 W, text ~0.03 H) in a large empty ground FAILS; the only exception is a wide establishing shot shown < 1 s directly before a push-in to readable size. Captured code and UI are small (12-14 px = 0.015 H): magnify the fragment 2-3x, crop it, or build it larger; do not keep it at capture size because it is "real". Magnify with the camera, not by resizing the UI's type, and let the fragment sit in a world (a lit surface with depth), not on a void. -- *because* the viewer reads one thing per beat and cannot read 0.03 H text at 30 fps on a phone.
**R5.3** WHEN you choose what to make readable -> DO make exactly one object readable at 0.04-0.12 H (prompt .04-.05, row text .05, tab label .05-.07, modal header .055, status .11 then .055, headline .10-.12) and set everything else at 1.3-1.9% H as texture -- *because* texture proves "real product" without competing (M913 editor labels 1.4-1.7%; M939 9-14 px).
**R5.4** WHEN the screen must feel physical -> DO make the window the camera: one transform on one group (card, panels, chips, scrubber, video together), dot grid and ground screen-fixed, text never zoomed separately; scale the window 0.70 -> 0.78 W over 1.2 s rather than scaling its bars (M913, M918, M919, M953, M958) -- *because* parallax between group and ground sells depth (mechanics: motion.md R6.1, R6.2).
**R5.5** WHEN a container's real size is bigger than the frame -> DO let it overflow: box 1.78 W (M974), dropzone 1.36x its settled size (M918), prompt box end off-frame (M931), status line overflowing right on purpose (M919), card 0.90 W with lower half cropped (M922) -- *because* the viewer infers a larger system from the part.
**R5.6** WHEN text sits in a field wider than the box -> DO crop it by the box edge instead of wrapping (M974, M913 clipped chip labels) -- *because* clipped labels read as real data.
**R5.7** WHEN one clip hands to the next -> DO carry geometry across the cut: same right edge x 0.20, same 5 rows at y .06/.28/.50/.72/.94 (M933 -> M934); same lattice cols .18/.39/.62/.83, rows .12/.50/.88 (M934 -> M935); same prompt card x .23, y .50, .54 x .27 (M941 -> M942); same title ink x .25-.69 (M947 -> M948) -- *because* a pixel-matched cut disappears.

## 6. Cards, grids, rings, orbits (geometry seen)

| Pattern | Geometry | IDs |
|---|---|---|
| Fan of 3 portrait cards | centre .29 x .41 upright at (.51, .55); left .26 x .36 at -18 deg centre (.29, .58); right .26 x .35 at +8 deg centre (.68, .57); centre card hides 1/3-1/2 of each; symmetric about x .50 | M932 |
| Fan of 3 coming out of a pocket | .09 W x .20 H at -18/-3/+10 deg, tops .10-.12 H above rim | M925 |
| Fan of 4 dragged | each .11 W x .25 H, radius 20 px, +/-4-5 deg | M918 |
| Token ring (ellipse) | centre (.52, .62), radii .10 W x .15 H, 9 discs .03-.06 W (upper smaller than lower for depth), each at its own slot, glyphs upright | M956 |
| Dot ring (mark) | 5 dots, ring r .03 W, dot .014 W; settled ring .055 W total | M926 |
| Orbit of mixed cards | 10 upright cards, sizes .08 x .29 to .21 x .21, tall ones further out, not an equal decagon; start r 650-800 px, rest 330-450 px | M941 |
| Orbit of icon tiles | 9 tiles at 40 deg, nominal .06 W swelling to .11 W; radius .63 H -> .29 H -> floor .275 H -> hold .38 H | M945 |
| 2 x 5 avatar grid | discs .17 H, columns x .84/.96 (right column touches the edge), rows y .06/.28/.50/.72/.94 (top and bottom rows cropped) | M933 |
| Badge lattice | pitch .12 W with 5-10 px hand jitter, orthogonal, badges .09 W; zoomed to .16 W, cols .18/.39/.61/.83, rows .12/.50/.88 | M934, M935 |
| Logo grid | pitch .125 W at scale 1; tiles one cell each; 5 tiles ringed around a 2 x 1 title hole (x .38-.62, y .39-.61) | M937 |
| Carousel | 6 cards .26 x .52, pitch .27 W, y .26, gap about 13 px; stop position is the selection (selected card ends at x .38) | M942 |
| Card list | .66 W x .17 H, pitch .19 H, no enclosing box | M940 |
| Service cards in a row | 3 at x .16/.40/.63, each .20 x .09, y .57 | M939 |
| Tile reveal | 13 tiles (5+5+3), each .13 W, radius ~10 px | M918 |
| Dot grid ground | pitch .056-.06 W (M913, M914), .11 W (M931 wide, doubles to .22 W when the camera is 2x), tile ground .057 W (M964), .05 W (M965); dense lattice 14.6 px pitch (M967); dot-matrix object: 271 dots on 1+6n rings, ring pitch 22.8 px, outer r .16 W (M963) | M913, M914, M931, M963-M967 |
| Rear peek stack | previous card retreats to left edge .50 W, .21 W x .41 H | M927 |
| Shape columns | outline shapes at x .77 and x .94, 0.13-0.17 W | M938 |

**R6.1** WHEN you stack cards -> DO put the centre card on top and the sides behind, hiding 1/3-1/2 of each; angle sides -18 and +8 (asymmetric) -- *because* symmetric fans read as clip art (M932).
**R6.2** WHEN you build a ring of items -> DO use an ellipse around the hero, depth by size (upper smaller), items entering at their own slot, never from one centre point -- *because* the ring counts inventory and never reads as particle dust (M956, M945).
**R6.3** WHEN you build an orbit of photos -> DO use irregular sizes, tall ones outside, upright cards (never rotated), constant size during motion -- *because* irregularity reads as photographed, an equal decagon reads as generated (M941).
**R6.4** WHEN you show a grid that could be a chart -> DO make it an orthogonal lattice with 5-10 px jitter, not hex or random -- *because* the viewer reads "spreading" as geometry (M934).

## 7. Lockup geometry (icon / wordmark / tagline)

| Lockup | Icon | Wordmark | Gap | Spans | IDs |
|---|---|---|---|---|---|
| Character-built | avatar .06 W (starts .14 W, shrinks about its centre) | .22 W x .07 H semibold, centred below the CTA line at (.39, .54) | avatar 25 px (~.02 W) left of CTA first word | block .30 W x .20 H centred | M920 |
| Icon left, word right | emblem .14 W x .25 H | ink .18 W (cap 8% H) | .02 W | .33-.67 | M973, M974 |
| Flame + word | .06 W x .15 H, base y .58 | ink .28 W (cap 9% H) | .02 W | .32-.68, centre (.50, .50) | M946 |
| Bars + wordmark | .11 W x .20 H at (.23, .40) | .38 W x .14 H semibold at x .40 | ~.06 W | .23-.78 | M938 |
| Emblem + typed name | .10 W x .18 H, final centre (.37, .50) | .24 W, cap .16 H, left edge .46 | ~.04 W | .32-.70 | M968 |
| Wordmark alone | none | ink .27-.28 W | n/a | centre (.50, .50) | M929, M932 |
| Stacked icon | rounded triangle .13 W x .20 H over .05 W dot | none | .04 H between | centre x .50 | M959 |
| Line icon alone | .07 W x .12 H | none | n/a | centre | M929 |

**R7.1** WHEN you size a lockup -> DO use wordmark ink 0.22-0.38 W (modal value 0.27-0.28 W), icon 0.05-0.14 W, gap 0.02-0.06 W, centre at y 0.50 (0.50-0.54 if a CTA line sits above) -- *because* small marks in an empty field feel confident and leave room for glow/motion (M920, M929, M932, M946, M973, M974).
**R7.2** WHEN a lockup follows a contracting UI -> DO match sizes at the cut (UI card .16 W -> mark .11 W at the same centre, M932) -- *because* the hand-off looks like one object becoming another.
**R7.3** WHEN the film has a single tagline -> DO set it one line, 0.05 H, light weight, light grey, 0.38-0.45 W wide, under the name at y 0.57-0.61 -- *because* it supports and never competes (M916); most closes carry no tagline (M929, M932, M946, M959).

## 8. Depth and layer order

Back to front:

1. Ground (a surface: a plate or screen from the capture, a material, a lit gradient with a source; flat only when the brand is flat or for a flood under 1 s. world.md).
2. Texture: dot grid, lattice, grain, small sparkles, or a real material from the capture. Screen-fixed, never inside the camera group, never above text (M913 dot grid screen-fixed; M964 tiles never scale with blocks; M967 lattice delayed 0.2 s). No ghost decoratives: faint giant words at 3-9% opacity, hairline rules, grid patterns used as "depth" are house-style slop (slop.md N20).
3. Background UI/panels, defocused 4-11 px or dimmed (M918 peak 11 px; M942 4 px; M956 7-15 px).
4. Hero object / camera group.
5. Claim text (headline). Screen-fixed, not parented to the camera, never blurred while the UI behind it is (M918, M958).
6. In-front accents only when the story needs depth: a sparkle over a phone corner, stickers over a card edge (M955, M930).
7. Caption/status pill: always frontmost text (M954).
8. Cursor: single instance on its own top layer outside the camera group, size follows camera scale (M914, M918, M919, M953, M969).

Allowed inversions (condition in brackets):
- Photo cards paint above a huge centred headline [cards irregular, overlap only the last letters, 3.27-4.20 s, M941].
- A stroke runs above phrases and below the product cluster [M947]; a hand-drawn loop runs behind both text and card [M933].
- A card rising from below occludes the headline bottom-up instead of fading it [M916].
- The cursor may drop behind a card between beats, blurred, and an orb may pass behind the cursor [M943].

**R8.1** WHEN a headline and a device share the frame -> DO put the headline behind the device and one sparkle/sticker in front of its corner -- *because* the device then sits in the same space as the type (M955).
**R8.2** WHEN you defocus the backdrop -> DO blur the UI (cap 11 px) and keep the type sharp -- *because* legibility holds and the UI still reads as proof (M918, M958).
**R8.3** WHEN something must disappear under another object -> DO occlude it (card rising 62% of travel in 0.13 s, hiding headline and bottle bottom-up) -- *because* occlusion implies physical space; fades imply a slide deck (M916).

## 9. Edge cropping as a device

**R9.1** WHEN a figure/avatar set shows reach -> DO crop it at the frame edge: right column touching the edge, top and bottom rows cut, 10 discs at .17 H (M933); 4 photo cards still on screen at the last frame at (.04, .17), (.98, .21), (.95, .82), (.03, 1.0) while the others have left (M941) -- *because* cropping says "there is more than you see".
**R9.2** WHEN a panel anchors a settle -> DO leave 0.20 W of its edge on screen at rest (card right edge x .20, only the last letters of its title showing) -- *because* an edge anchor keeps the composition tied without a visible box (M933, M934).
**R9.3** WHEN a second figure arrives to compare -> DO leave it cropped and moving at the cut (the second figure and its unit cropped at the right edge, never centred) -- *because* motion at the edge implies more (M936).
**R9.4** WHEN a device is the hero -> DO crop its top corners off-frame, bottom at y .97, screen ~.39 W (M955) -- *because* a fully visible phone is a mock-up; a cropped one is a hand-held object.
**R9.5** WHEN a late element enters from an edge -> DO have it arrive already filled as the pull-back reveals its cell (M937) -- *because* it reads as "the grid was always bigger".
**R9.6** WHEN you place type near an edge -> DO let a first word start oversized and clipped at the left edge as it shrinks (M918 first word at 1.39x, M947 first word at 0.39 H, M937 ink .91 W) -- *because* the crop reads as impact. Use it as an *arrival* (decelerating from oversize), once per film, and only when the idea wants that word to be huge: a giant cropped word in every film is the house style of one over-used generation (slop.md N15), and a giant word on a flat ground with no object is a slide.

## 10. Aspect ratios

**16:9 (1280 x 720 reference)** all numbers above; px values are on this stage (x1.5 at 1920x1080). Majority of the films.

**Square 720 x 720** (M930-M932 evidence). W = H, so a % of H equals the same % of W: the same line is 1.78x wider as a fraction of W.
- Keep em at the same % of H (white 54 px = 7.5% H on dark, black 45 px = 6.25% H on pale, heading ~7% H, sign-off 8% H at rest).
- Titles of ~3 words fit one line at ink .56 W (M930, x .16-.72, y .47-.54). Anything longer: break to 2 lines. The pale-phase heading is stacked 2 lines at top y .14-.28, ink .39-.42 W, with the card fan at y .32-.55 below.
- Portrait cards grow to .24-.29 W x .37-.41 H; logo mark .11 W x .10 H; sign-off name lands at .28 W and starts at 1.7 W (3.5x).
- Empty zones become bands: top .27 H empty over the title row in M930.

**9:16 (PRACTICE, not in the sample)**
- Set em by W, not H: headline about 8-10% of W (about 4.5-5.6% H). Apply the width formula above with W = 0.5625 H.
- Break statements to 2-3 lines of at most 0.8 W; keep the centre band at y 0.40-0.52 so platform UI (top ~0.10, bottom ~0.20) never covers it.
- Stack instead of splitting: hero object at y .30-.40, menu/labels below at y .62-.70; icon above wordmark (M959 stacked mark).
- Cards: fan at .55-.70 W; lockup wordmark .45-.60 W; keep the same 1-3 elements rule.

---

## Diagrams

The diagrams show the *geometry of the ink*. Every empty area in them is a built ground (world.md), not a flat swatch, and none of them has a label, counter or caption in a corner (section 0).

Statement frame (3-5 words, M914/M919/M941):
```
x 0      .25      .50      .75      1.0
y0 +----------------------------------------+
   |                                        |   top 40% empty
.25|                                        |
   |                                        |
.43|        .---------------------.         |   ink band
.53|        |  three to five words|  drift  |   baseline y .52-.54
.55|        '---------------------'  <--    |   x .23-.77, drifts left 1-2%/s
   |                                        |
.75|                                        |   bottom 40% empty
y1 +----------------------------------------+
```

Lockup frame (M946, M974, M920):
```
x 0      .25      .50      .75      1.0
y0 +----------------------------------------+
   |                                        |
.41|            Try it now   (CTA line)      |   x .40-.66, top y .41 (M920 only)
.50|       [icon] Wordmark                  |   icon .33-.47 | word .49-.67
.54|         ^ gap .02 W                     |   y centre .50
   |                                        |
y1 +----------------------------------------+   95% empty, glow/sweep alive
```

UI-proof frame (M913, one magnified card, camera = one group):
```
x 0      .25      .50      .75      1.0
y0 +----------------------------------------+
   |   (top 28% empty, dot grid screen-fixed)
.28|     .--------------------------------.  |
.38|     | o  row one       (.17 | .20)    |  |   rows 0.05 H, pitch .11 H
.49|     | o  row two                      |  |
.60|     | o  row three                    |  |
.72|     '--------------------------------'  |   card x .12-.88, 44% H tall
   |   (bottom 28% empty)                   |
y1 +----------------------------------------+   cursor above everything
```

Comparison frame (M936, 30:00 vs the next figure):
```
x 0      .25      .50      .75      1.0
y0 +----------------------------------------+
   |                                        |
.33|            30:00      (0.22 H em)      |   claim figure, pure black
.50|                                        |   same baseline, same height
.66|            unit label (0.067 H)         |   label fades in 0.2 s after figure lands
   |                                        |
   |  later: [6] slides left  | weeks ->    |   second figure same 0.22 H, cropped at
y1 +----------------------------------------+   right edge, never settles
```

Menu + hero (M963):
```
.50  (.27,.50) disk r .16 W               * Item A     x .70, 2.4% H
                                            Item B     bullet at x .69 fixed,
                                            Item C     list scrolls behind it
```

---

## Slop tells for layout

| An AI default would | A designer does |
|---|---|
| Put a brand label, counter, timecode, kicker, header or footer on the frame | Nothing: the frame holds the claim, the product and the logo once (section 0, `scripts/lint.mjs`) |
| Left-align a headline with a sub-line and put a grid or device on the right | One centred line, a split phrase whose far half is an object, or a headline behind a cropped device (R8.1) |
| A flat swatch plus one small element as the whole frame | One focal point inside a built world: ground, light, depth, texture (world.md) |
| Name each shot with a small chip or caption ("Messages", "Mail") | The UI shows what it is through its real icon, layout and words |
| Centre everything at exactly (0.50, 0.50) | Statement baseline .52-.54; final titles at x .46-.47; lockup bounding box centred, not wordmark |
| Fill the frame with a full app screenshot plus browser chrome | One magnified fragment (1.4-4.4x), floating, no browser chrome, one readable object, built from the capture's real screen with its real identity |
| Leave a small card (0.3 W) floating in a dark void as the proof | Fragment >= 0.55 W with text >= 0.04 H, or cropped by the frame edge (R5.1b) |
| Put code and result side by side at equal size | One object per frame; side by side only if one is >= 2x the other or the camera moves between them (R3.5) |
| Add 6-8 supporting elements per beat | 1 hero + 1-2 supporting; most of the frame free of ink, and that free part is a built ground |
| Use bold for hierarchy | Size by role (7-11% headline, 22-29% hero number); 600 only on wordmark |
| Make a symmetric fan with equal angles | Centre on top, sides -18 and +8, hiding 1/3-1/2 of each |
| Spawn rings from one centre point | Items at their own ellipse slot, upper smaller, 1-2 frames apart |
| Equal-sized orbit cards, rotated | Irregular sizes, tall outside, upright, constant size |
| Keep everything inside safe margins | Deliberate crop of *content*: avatars on the edge, panel anchor at x .20, phone corners off-frame, box wider than frame; text and labels stay out of the outer 12% band |
| Put the headline over the device or the cursor under cards | Headline behind device, sparkle in front, cursor always top |
| Blur the whole frame to focus the type | UI blur cap 11 px, type never blurred |
| Reuse 16:9 numbers unchanged in square or vertical | Same em % of H in square with wider fraction-of-W lines; 9:16 sized by W |
| Place a tagline under every logo | Zero or one line, 0.05 H, light grey |


---

## FILE: references/motion.md

# motion.md: how things move

See also: transitions.md (joins between beats), type.md (word cadence and arrival; meaning on the word), ui-demo.md (cursor, press and camera inside UI beats), layout.md (sizes and placement), director.md (film-level clock and grammar), world.md (light, depth, finish, grain; when to use shutter blur), slop.md (review after rendering; conditions for fades and holds), tools.md (`render.mjs --shutter`, `look.py` motion note).

Durations, curves, smear, clocks, camera and physical behaviour for a launch/explainer film. Two kinds of evidence are used. **MEAS** = frame-sampled statistics over 50 moments and 4,288 distinct moves (hook 12, turn 8, proof 24, cta 6; staggered siblings counted once; three tile-mosaic moments excluded). **Moment IDs** (M913...) = single-film observations. Where they disagree the MEAS number is the default and the anecdote is a **signature move** (use rarely, one per film). Transitions between beats are in transitions.md.

Conventions. Time as `s (f@30)`; 1 f = 0.033 s, 3 f = 0.10, 6 f = 0.20, 10 f = 0.33, 15 f = 0.50, 30 f = 1.0. Sizes: % of frame height H or width W; px are on the 1280x720 reference stage (multiply by 1.5 at 1920x1080). Eases are named `M.ease.<name>`: plain t -> value functions (GSAP takes them directly, `ease: M.ease.softLand`, `duration: frames/30`); the runtime exports exactly crashIn, popOver, bounceHard, snapSettle, softLand, whip, glide, cruise, softInOut, gentleIn, accelExit, crashOut. Rule format: **WHEN** situation -> **DO** decision -- *because* effect (IDs).

---

## 1. The measured defaults

### 1.1 Duration by property (MEAS, distinct moves, frames @30)

| Property | n | p10 / p25 / **median** / p75 / p90 | Travel (p25 / median / p75) |
|---|---|---|---|
| translate x | 1121 | 3 / 6 / **12** / 24 / 38 | 19 / 61 / 194 px (1.5 / 4.8 / 15% W) |
| translate y | 1023 | 3 / 6 / **12** / 22 / 33 | 15 / 61 / 179 px (2 / 8.5 / 25% H) |
| scale | 626 | 3 / 5 / **10** / 22 / 36 | 0.11 / 0.25 / 0.55 (delta) |
| rotation | 271 | 3 / 6 / **11** / 21 / 34 | 11 / 25 / 124 deg |
| opacity | 360 | 2 / 4 / **6** / 12 / 20 | 0.73 / 0.96 / 1.0 |
| blur | 391 | 3 / 4 / **7** / 10 / 14 | 2.5 / 5 / 10 px |
| size (w/h) | 175 | 2 / 4 / **8** / 16 / 23 | 15 / 56 / 228 px |

All moves pooled: median **10 f (0.33 s)**. Histogram of k: 2 f 8%, 3 f 5%, 4-5 f 13%, 6-8 f 18%, 9-12 f 15%, 13-18 f 14%, 19-30 f 15%, 31-60 f 10%, 61+ f 2%. So 13% are 2-3 f snaps and 12% run longer than 1 s.

**R1.1** WHEN you set a duration with no other information -> DO use translate/scale entries 12 f (0.40 s), opacity 6 f (0.20 s), blur 7 f (0.23 s), exits 13-14 f for translate and 10 f for scale; treat 6 f and 24 f as the p25 and p75 edges -- *because* these are the measured medians and any film built on 20-30 f ease-outs for everything is slower than the whole sample (MEAS).

### 1.2 Entry vs exit, and role (MEAS)

| Property | Entry median k (p25/75) | Exit median k (p25/75) |
|---|---|---|
| translate x | 12 (6/23) | 14 (7/27) |
| translate y | 12 (6/22) | 13 (7/24) |
| scale | 11 (6/22) | 10 (5/24) |
| rotation | 10 (5/25) | 10 (5/20) |
| opacity | 6 (4/12) | 7 (4/12) |
| blur | 8 (5/11) | 7 (4/9) |

| Role | Translate/scale entry | Translate/scale exit | Opacity entry/exit | Blur entry/exit | Share "snap" curves | Share ease-in | Overshoot share |
|---|---|---|---|---|---|---|---|
| hook | 12-14 f | 10-12 f | 6 / 6 | 7 / 9 | 17% | 23% | 12.3% |
| turn | 12-15 f | 14-16 f | 5 / 6 | 8 / 9 | 10% | 33% | 11.3% |
| proof | 12-14 f | 12-16 f | 7 / 7 | 9 / 6 | 11% | 27% | 5.7% |
| cta | **6 f** | 9-13 f | 4 / 6 | 6 / 6 | **39%** | 30% | 4.3% |

**R1.2** WHEN the beat is a CTA/sign-off -> DO halve the entry times (6 f), make 23% of moves snapSettle and 25% softLand, and keep overshoot out; the 6 f median is for supporting moves (stack, pills, copy), while a hero mark or button runs 18-30 f on snapSettle (close.md C1, C8) -- *because* the close is the most staccato part of a film (CTA median move 6 f vs 10-11 f elsewhere; MEAS).
**R1.3** WHEN the beat is a turn -> DO give it the longest exits (14-16 f) and lean on acceleration (33% ease-in), with up to 11% of moves carrying a late overshoot -- *because* turns are built on things being pulled away and replaced (MEAS).

### 1.3 Landing decelerates, leaving accelerates (MEAS)

| Direction (x/y/scale/rot/blur toward or away from neutral) | Ease-out | Linear | In-out | Ease-in |
|---|---|---|---|---|
| Landing (ends closer to 0 / 1) | **58%** | 14% | 10% | 16% |
| Leaving (ends farther) | 35% | 17% | 11% | **37%** |
| Scale leaving | 33% | 15% | 9% | **42%** (49% of labelled scale exits) |
| Blur leaving | 3% | 19% | 15% | **63%** |
| Translate exits (labelled) | 26-29% | 14% | - | 47-48% |

Typical shapes, % of travel done at 10 / 25 / 50% of the time: snap 50/86/95, firm 26/60/85, soft 9/35/73, linear 9/24/50, S-curve 2/11/41, gentle accel 2/7/23, hard accel 0/2/8. Where ease-in sits: exits 45%, depart 29%, mid-move 24%, entries 16%, settles 14%, moves still going on the last frame 68%.

**R1.4** WHEN an element lands -> DO ease-out (softLand 12 f, glide 10 f, snapSettle 11 f for hero/CTA) -- *because* it reads as heavy and certain; 58% of landings do this (MEAS; M913, M914, M916, M919 land 60-72% of travel in the first 4 f).
**R1.5** WHEN an element leaves across the frame or into a cut -> DO accelerate (accelExit 13 f, crashOut 17 f, gentleIn 9 f) and end at peak speed; 23-29% of exits still ease-out or run linear (shrink-to-centre, blur-outs, things swept by a camera move) so do not make every exit ease-in -- *because* an accelerating exit is "thrown away" and clears the frame with no dead frames; peak speed sits at t~0.9 (MEAS; M920 card 17 -> 111 px/f = 6.5x, M919 button edge 0.37 -> -0.16 W in 5 f).

### 1.4 Opacity, blur, cuts versus fades (MEAS)

- Opacity: 6 f entry, 7 f exit (p25-75: 4-12 f). 23% of opacity tweens are 2-3 f (near-cuts), 44% 4-9 f, 33% >= 10 f. Shapes: linear 32%, softInOut 27%, glide 19%, gentleIn 10%.
- Blur: median travel 5 px (p25-75 2.5-10), 7-8 f. Blur-in lands ease-out 58% / blur-out accelerates 63%.
- Elements mostly arrive and leave by **moving**, not fading: 3,392 transform entries vs 584 opacity fades; exits 60% moves, 15% fades, 25% hard steps. Where an element simply appears or disappears: entry 57% hard 1-frame cut / 43% fade, exit 63% cut / 37% fade.
- 90% of moments use an opacity tween; 42% also use an opacity jump >= 0.5 in one frame; 96% use hard visibility switches (median 20 distinct cut-frames per moment: hook 27, turn 16, proof 22, cta 6).
- Slow colour/opacity ramps exist as a minority (>= 10 f is 33% of opacity moves): ground tint 0.5-0.7 s, grey -> black word 0.33-0.67 s, title alpha 0.8 s, last-phrase fade 10 f linear (M926, M941, M944, M920).

**R1.6** WHEN something enters -> DO make it move (offset, scale or blur decaying) and use opacity only as a 4-6 f helper (0.12-0.3 -> 1) -- *because* motion carries the arrival; a pure opacity fade is the AI default (MEAS; M919, M920).
**R1.7** WHEN a UI piece, row or word should read as a system event -> DO hard-cut it on (1 frame, no fade) -- *because* 16% of entries and 25% of exits in the sample are hard steps and a step reads as state, not animation (MEAS; M939, M940, M921).

### 1.5 Stagger and overlap (MEAS, 97 stagger groups in 25 moments)

| Interval between sibling onsets | 1 f | 2 f | 3 f | 4 f | 5 f | 6 f | 7-9 f | 10-14 f | 15-24 f |
|---|---|---|---|---|---|---|---|---|---|
| Share of all gaps | **56%** | 13% | 8% | 6% | 7% | 2% | 3% | 1% | 4% |

- Per-group median interval 3 f (p25-75: 1-5 f; p10-90: 1-8.6 f). By class: translate 2.2-2.5 f, scale 3, opacity 3, blur 4.8. By role: hook 3.0, turn 1.5, proof 2.2, **cta 8.0 (widest)**. Median group size 4 (p90 15).
- Metronomic (CV < 0.25) 45%, uneven 55%. Overlap: interval / move duration median **0.5** (p25-75 0.27-0.83): siblings overlap, each tail runs under the next entrance.
- What the 1-f gaps are: letters in a row, tiles in a cascade (13 tiles 1 f apart, M918), rows. Whole **words** run slower (2-5 f; 8-12 f when voice-led; see type.md).

**R1.8** WHEN repeated siblings (letters, tiles, rows, avatars) arrive -> DO space onsets 1-3 f apart with uneven gaps (e.g. 3,2,2,2,2,2) and run each move ~2x longer than the gap so tails overlap -- *because* a whole wave under ~0.6 s reads as one gesture; a uniform timer-delay reads as a loading list (MEAS; M933, M935, M918).
**R1.9** WHEN a CTA stack of elements arrives -> DO widen the gaps to ~8 f (0.27 s); CTA words in a blur-resolve still run back-to-back at 4 f each (type.md 3.4) -- *because* the sample's CTA groups are the only ones that slow down (MEAS, 5 groups).

### 1.6 Overshoot: rare, late, small (MEAS)

- 8.8% of moves (k >= 4) overshoot by > 3%: translate x 9%, y 12%, scale 9%, rotation 15%, opacity/blur ~1%. 37 of 50 moments contain at least one. Median overshoot = 19% of that move's own travel (p75 38%, p90 66%).
- Shape: **88% of overshoots > 5% peak after 35% of the duration (median t = 0.65-0.70)**: a slow lean past the mark and back over 15-24 f, not a fast spring. 5% have an anticipation dip first. Early-peak crashes (peak before 35%) are ~1% of moves.
- Where: entries 147, exits 91, depart 31, settle 26. Roles: hook 12.3%, turn 11.3%, proof 5.7%, cta 4.3%.
- Absolute sizes seen in single films are small: button 1.055 (M914), bullet +4.7% (M963), badge +4% (M973), pill 0.51 -> 0.58 W (+14% width) held 3 f then back (M957), card width 0.63 -> 1.06 -> 0.82 W once (M939), phone/rim none (M922).

**R1.10** WHEN you want a bounce -> DO use popOver (peak 1.08 at t=0.72, 15 f) as a small late lean, at most once per beat (hook/turn ~1 in 8 moves, proof/cta ~1 in 18); the one VISIBLE spring of the film is R1.11 -- *because* an overshoot on everything is the AI default; the sample puts it on under 9% and mostly late (MEAS; M914, M948, M973).
**R1.11** WHEN the payoff of a beat needs a physical reward (a card docks, a pill springs out) -> DO make it the film's ONE visible spring: snap to 0.9x of the target, spring to 1.0 over ~0.17 s with a small wobble, children on 2-f stagger with ~0.06 H overshoot (signature move; M948, M957, M939).

### 1.7 Drift and no dead frame (MEAS)

- **Drift moves** (k >= 20 f, flat velocity, linear within RMSE 0.01): 221 distinct in 35 of 50 moments. Median 26 f (0.87 s), translate ~2.5 px/f (median travel 69 px), scale ~1.16x. Slower background creeps seen in single films: 1.1-1.5 px/f (M920, M921 -88 px = 6.9% W over 67 f@60), 0.02 W per 2.9 s (dot grid, M914), 0.027 W/s (M923), 0.07 W/s (tile field, M964).
- **Motion on ~99% of frames (in short moments).** This was measured on **3-7 s moments** from a gallery of dense, prompt-card clips; it is context for how much a held frame should stay alive, **not a target for a whole film**. Human-made whole films are calmer: their mean frame-to-frame luma motion has a median of **6.8 (IQR 4.4-9.8)**, a bright-ground film such as a major hardware launch is still for about 55% of its length, and the user has picked the calm, legible film over the frantic one. `look.py` prints your film's number as a *question*, not a gate: above ~10, does the film breathe anywhere? Below ~3, does it exist? Median share of perceptually still frames 1.1%; median longest still run 1 f; p90 3 f. Overall 8.5% of frames in the sample are still (604 of 7,091), mostly short stepped-motion stills. Still runs >= 6 f in 20% of moments, >= 12 f in 10%, >= 24 f in 2% (one end-card hold, 110 f, M946). At the "noticeable" threshold (0.5 px/f) 28% of moments park for >= 6 f; CTAs park longest (median run 12 f, 50% of CTAs >= 12 f; hook 0.6% parked frames, turn 6.8%, proof 3.0%, cta 9.0%).
- Legit long holds are all payoffs: readable list 0.8 s (M939), shape pile 0.8-1.0 s (M938), static lockup 0.67 s (M968), headline 0.67 s with solid caret (M969), living mark 3.66 s with tip sway +-1% W (M946, a measured outlier: your end hold stays <= 1.4 s, gate G3), single number 0.47 s (M945).

**R1.12** WHEN a thing must hold for more than 3 f -> DO keep something alive on it (**no dead frame**): linear drift 1-3 px/f, 0.5-1% scale creep, a sweep, a caret, a counter tick, a sway, video, light moving on the ground -- *because* a locked frame reads as a slide. A **designed breath** (0.6-1.5 s, a reason you can state, immediately before a payoff or after a matched cut) is wanted and may be quiet, with one living thing on it; only the payoff the viewer must read may be perfectly still, and then for under ~1 s (hero figure up to 1.2 s; a resolved CTA lockup 0.6-1.4 s with something alive, close.md R2.6) (MEAS; M913, M916, M920, M946, M955).
**R1.13** WHEN a clip ends -> DO end mid-motion (accelerating exit, still-shrinking lockup, half-faded field) -- *because* the cut is the edit and the next frame inherits the speed (M913, M916, M920, M929, M931, M944; ends-at-rest only in M946).

### 1.8 Statistic vs signature move

| Topic | Default (MEAS) | Signature move | Use the signature when |
|---|---|---|---|
| Entry curve | softLand 15%, glide 14%; snapSettle only ~8% | 54-72% of travel in the first 4 f + 0.4-0.6 s tail (M913, M914, M916, M929) | the entry is the hero object or the first beat; one per scene |
| Exit curve | 37% of leaving moves accelerate | every exit accelerates off-frame (M919, M920) | the exit crosses the frame or ends on a cut |
| Overshoot | 8.8% of moves, late lean | none at all except one spring (M948) or only +4-5% pops | pick "none" for technical films, "one spring" for consumer films |
| Word stagger | 1-3 f median (letters, rows) | 6-7 f @60 = 3-4 f@30 inside a phrase, 10 f@60 before the stinger (M921) | whole-word headline builds (see type.md) |
| Camera | 18 f push/pull, median 1.46x | one-frame snap 0.56-0.77x + 0.3-0.6 s tail (M913, M914) | the camera reveals or reframes the product |
| Stills | motion on ~99% of frames in 3-7 s moments (not a whole-film target; human films: mean motion median 6.8, IQR 4.4-9.8) | 0.67-1.0 s payoff holds (M938, M968; M946's 3.66 s is an outlier, not a licence past the 1.4 s end-hold gate); a designed breath 0.6-1.5 s before a payoff | after the claim has landed; never in hooks; always one living thing on the frame |

---

## 2. The 12 measured eases

Fitted to the median curves of clusters of real moves (RMSE over 21 points: 0.02 = identical, 0.06 = close). 89% of measured moves lie within 0.12 of one of these, 53% within 0.06; the eases are anchors on a continuum, interpolate in between. "Share" = distinct moves nearest this ease (n = 3,573).

| Runtime name | Shape: % done at 10 / 25 / 50 / 75% | Frames @30 (p25 / median / p75) | Share | What the humans used it for |
|---|---|---|---|---|
| `M.ease.cruise` | 10 / 25 / 50 / 75 (linear) | 6 / 9 / 16 | 18% | fades (32% of opacity moves), drift, camera creep, counters, ambient motion; every drift is linear |
| `M.ease.glide` | 16 / 39 / 69 / 91 (power 1.7, ~sine.out) | 7 / 10 / 18 | 14% | all-purpose medium x/y/scale/blur lands and some fades; entries and exits alike |
| `M.ease.softInOut` | 4 / 17 / 50 / 83 (S-curve) | 6 / 9 / 16 | 14% | opacity (27%), blur (21%), counters off a handle, ground/colour ramps; no entry/exit bias |
| `M.ease.softLand` | 30 / 59 / 85 / 95 (power ~3, expo k 3.4) | 6 / 12 / 21 | 9% | text rises, panels slide, scale-ins; 85% are entries; hook/proof workhorse |
| `M.ease.gentleIn` | 1 / 6 / 24 / 55 (power 2.07) | 6 / 9 / 17 | 9% | exits (44% of it), blur-out and fade-out starts, slow push-ins running into a cut |
| `M.ease.snapSettle` | 54 / 84 / 96 / 98 (fast snap + soft tail) | 6 / 11 / 29 | 6% | hero entries; **CTA 23% of moves**; hook 7%, proof 4%, turn 2%; 79% are entries |
| `M.ease.whip` | 23 / 52 / 83 / 97 (power 2.5) | 8 / 13 / 21 | 6% | big fast moves; true whips median 7-8 f; 78% of entry whips land with it |
| `M.ease.accelExit` | 0 / 3 / 16 / 47 (power 2.6) | 9 / 13 / 19 | 5% | the leaving curve: scale exits (44%), pans off-frame, peak speed t~0.9 |
| `M.ease.crashOut` | 0 / 0 / 6 / 32 (power 4) | 11 / 17 / 31 | 4% | camera pull-offs and exits that end in a hard cut at full speed; ends in an immediate stop |
| `M.ease.popOver` | 10 / 46 / 96 / 108 (peak **1.08 at t 0.72**) | 11 / 15 / 27 | 2% | the late lean past the mark: 168 source moves, 88% of overshoots; scale and translate entries |
| `M.ease.crashIn` | 91 / 118 / 110 / 103 (peak **1.18 at t 0.27**) | 9 / 10 / 27 | 1% | slams: ty/tx drops that touch the mark almost at once, pass it, relax back by t 0.9 |
| `M.ease.bounceHard` | 13 / 62 / 138 / 139 (peak **1.48 at t 0.62**) | 11 / 22 / 28 | <1% | the big overshoot (ty drops, scale pops, rotations); 1.5% of moves; use sparingly |

Share by role (nearest ease): CTA snapSettle 23% / softLand 25% / cruise 8%; hook glide 16% / cruise 17% / whip 8%; turn cruise 22% / softInOut 16% / gentleIn 11%; proof cruise 20% / softInOut 16% / glide 15%. By where: entries mostly glide 17%, cruise 15%, softLand 14%, softInOut 13%, snapSettle 9%, whip 9%; exits mostly cruise 18%, softInOut 17%, gentleIn 15%, accelExit 10%, crashOut 9%.

### 2.1 Pick the ease

| What is moving | Ease | Frames @30 | Notes (IDs) |
|---|---|---|---|
| UI card / panel / modal landing | `softLand` | 12 (6-21) | hero card in a close-up: `snapSettle` 11 f then a 0.4-0.6 s tail (M913 card 70% in 4 f; M916 card 62% in 4 f) |
| Card/panel inside a CTA | `snapSettle` | 6 | (CTA entries median 6 f) |
| Whole-word arrival | `softLand` | 12-15 | offset 0.03-0.07 H; hero first word `snapSettle` 10-18 f (M938 words ~15 f; M964 decays 0.6/f; M929 59% in 5 f, 91% by 16 f, tail to 36 f = `snapSettle` stretched) |
| Logo crash-in from 3.5-3.75x | `snapSettle` | 18-30 | 39% of the drop in frame 1, 86% by 6 f, 1.0 at 0.67 s (M929, M932); then `cruise` creep 1.0 -> 0.93 over 1+ s; use `crashIn` only if it should punch past the mark |
| Camera push (zoom in, pan toward) | `glide` / `cruise` | 10-22 | pushes are 48% ease-out, 31% in; slow creeps are linear |
| Camera punch / reveal snap | one-frame step, then `softLand` tail | 9-18 | ratio 0.56-0.77 in 1 f (M913, M914) |
| Camera pull / exit / pull-off | `accelExit` or `crashOut` | 13-17 | camera pulls are 62% ease-in (median 1.8x, 17 f) |
| Whip (entry half) | `whip` | 7-8 | peak speed t~0.25; blur-matched across a cut (see 6.4) |
| Whip (departing half) | `accelExit` | 6-10 | ends at peak speed on the cut (M916, M919, M931) |
| Drift / creep / ambient | `cruise` | 26+ | 1-3 px/f; 1.16x scale |
| Press down | `glide` | 2-6 | cursor 2 f; button 0.63-0.80 min (M914, M919, M956) |
| Release | `popOver` (or `softLand` for none) | 6-10 | +5% rebound (M914); none in M922, M931 |
| Fade in / out | `cruise` | 4-7 | `softInOut` for ground/colour ramps; `gentleIn` for fade-out starts |
| Blur-in (focus reveal) | `glide` / `softInOut` | 4-8 | 12 -> 0 px in 4 f (M919, M920) |
| Blur-out / defocus-out | `gentleIn` | 7 | 63% of leaving blurs accelerate |
| Counter / number roll | values stepped per frame, steps decaying; or `softInOut` for a number tied to a handle | 7-23 f | M936 (+8-9/step, 7 f), M954 (16 values, steps 0.75 -> 0.07), M923 (50 f ease-in-out) |
| Exit off-frame / shrink to cut | `accelExit` | 13 | scale exits 10 f |
| One-off physical reward | `popOver`, rarely `bounceHard` | 15 / 22 | once per film (R1.11) |

---

## 3. Entry and exit grammar

### 3.1 Entries

An entry spends **two or more decaying channels at once**, never opacity alone. Order of use in MEAS: transform moves 71% of entries, blur-in 8%, opacity-only 12%, hard cut 16%.

| Channel | Start state | Decays over | IDs |
|---|---|---|---|
| Offset, words/lines | 0.03-0.07 H below the slot (20-50 px) or 0.03 W beside it, +14-46 px to the entry side; hero first word 0.10-0.24 H, shrinking per word (24/18/13/13% H) | 12-15 f; tail 0.4-0.6 s | M941, M938, M958, M929, M920, M917, M955 |
| Offset, cards/panels | rise from below the frame 0.6 H; slide 0.14 W; already mid-open at frame 0 | 62-72% in the first 4 f | M916, M913, M933 |
| Scale | oversize start (see 3.3) or 0.46-0.75x of rest for identity-bearing objects | 8-30 f | M929, M947, M968, M967 |
| Blur | 3-6 px type, 8-12 px status words, 12-17 px hero counter, 18 px logo | 4-8 f | M919, M920, M954, M968 |
| Smear | directional, frame 0-1 only (see section 4) | 3-4 f | M916, M929 |
| Colour | accent tint -> ink | 4-17 f (6 f at 30 fps, 0.28 s at 60) | M967, M974, M966 |
| Opacity | 0.12-0.3 -> 1 | 4-6 f | M920, M919 |

**R3.1** WHEN anything enters -> DO start the beat already in progress on frame 0 (a card mid-open, a word half-risen, a hand at speed) and cut onto it -- *because* the first frame of the clip carries the momentum of the previous one (M933, M934, M938, M914, M918).
**R3.2** WHEN an item pops in whole -> DO give it a 1-f reveal of its final form with a small settle (3-10% over 7-14 f) rather than a morph -- *because* a hard cut into ~90% of the final state then a settle reads as engineered (M962, M964).
**R3.3** WHEN several entries share a beat -> DO give each a different offset size and ease tail (fan that closes), not one shared curve -- *because* different decays read as separate bodies (M937 words, M938).

### 3.2 Exits

| Exit type | Mechanics | Use when | IDs |
|---|---|---|---|
| Accelerate off-frame | ease-in 6-10 f, 17 -> 111 px/f; object stays sharp, only the label may smear | the element is "thrown away" | M920, M919, M914 |
| Shrink into the centre | scale to ~0.3 with ease-in 4 steps/0.24 s, strips jittered +-1 px for the last 0.4 s | the old act collapses before a hard cut | M947, M967 |
| Clip / mask wipe through glyphs | clip edge sweeps through the line in 5 f, accelerating, while the line slides the same way | text leaves | M962, M947 |
| Words out one frame apart | 1 f apart, 3-4 f each, up 0.07 H and grey; overlap the next entrance by ~2 f | phrase replaced | M938 |
| Dissolve to cells or strips | real cells, stepped coverage | the thing becomes the next scene | transitions.md |
| Hard cut off | 1 f; 25% of exits | state change | MEAS |
| Single-object fade | linear 10 f or stepped 4-5 f | one object only (a line, a last phrase), never between scenes | M920, M934, M938 |

**R3.4** WHEN an element is removed -> DO let it exit by moving (60% of exits) or by one hard frame, and give the exit ~3-4 f when it is a word (exits are faster than entrances) -- *because* a fade leaves a ghost that the eye has to wait out (MEAS; M938).
**R3.5** WHEN a drawn highlight or stroke leaves -> DO exit with NEW motion (the tail pushes out, curls to a smaller arc), not the entry reversed -- *because* reversed motion reads as an undo (M933).

### 3.3 Start oversized and come down

| Object | Start | Rest | Time and shape | IDs |
|---|---|---|---|---|
| Logo/wordmark sign-off | 3.5-3.75x (ink wider than the frame) | 1.0, then creep to 0.57-0.93 | 39% of drop in frame 1, 86% by 6 f, 1.0 at ~20 f (0.67 s) | M929, M932 |
| Brand mark (calm) | 1.86x | 1.0 | 48% in 0.13 s, 67% by 0.33 s, last 0.5% over 2 s | M959 |
| Logo plate | scaleX 1.46 | 1.0 | excess x0.72 per frame@24, 90% in 0.25 s | M965 |
| Logo emblem | 0.28 W, 18 px blur | 0.10 W | excess halves every 2 f, blur 18 -> 0 | M968 |
| Opening word | 0.39 H / 0.58 W ink | 0.09 H | 0.30 s strong ease-out; ~86% of the shrink in 0.13 s | M947 |
| Thesis word | 0.91 W ink, 0.33 H | slow shrink 18% in 0.6 s, then accelerate | then blur 0 -> 18 px | M937 |
| First kinetic word | 1.94x, accent tint | 1.0 | 1.94 -> 1.31 at 0.30 s -> 1.0 at 0.67 s | M917 |
| Cursor | 1.5-2.2x (name-pill cursors), 0.36 W (glossy), **5.1x** mostly off-frame and blurred | 1.0 | scaled about the TIP; 60% of travel in step 1, creep 0.5-0.9 s | M953, M956, M959 |
| Camera on a UI fragment | 3.3x (card), 1.4-1.6x (modal, card), 4.39x (button zoom), 2.5x (grid) | 1.0 | one-frame snaps + tail; or two surges | M913, M914, M918, M919, M937 |
| Logo grid / tiles | 2.5x, tiles are giant cropped squares | 0.875 | two surges, near-stall between | M937 |

**R3.6** WHEN an object with identity (logo, word, cursor, card, mark) enters -> DO start it at 1.4-5x and scale **down** to rest, never grow it from zero, never fade it up -- *because* "arrives from the camera" reads as authority and makes the hit without a bounce (M929, M932, M947, M959, M968).
**R3.6b** WHEN you apply R3.6 -> DO read it as a rule about *arrival* (the thing decelerates in from oversize, never grows from zero), not as a recipe for a giant cropped first word or a logo that crashes in at every end. Spend scale once per film and let the ending get smaller (director.md section 6); a calm brand's logo may arrive at 1.1x with a long ease (close.md C4) -- *because* "start big" repeated in every beat is a house style, and an arrival that is always the same size says nothing.
**R3.7** WHEN the rule seems to fail -> DO allow growth from small only in these cases: items in a 1-f-apart cascade (13 tiles 0 -> 1.12 -> 1.0 in place, M918), a growing object that IS the next scene (bead 0.04 W -> disk 17x, M922; dot -> disc 0.33 H, M962), a loader dot -> QR (M954), and identity objects that start no smaller than ~0.30-0.60x (cards 0.30, button 0.60, disc 0.46: M967, M959, M945) -- *because* in each the growth is the content.

---

## 4. Smear and blur

Three grammars, chosen once per film (R4.1): per-element smear, crisp steps, or camera shutter blur (R4.8). All use blur as a **focus** tool (type resolves, backgrounds rack-focus); only the smear grammar adds per-element directional smear on fast moves, and only the shutter grammar blurs everything by its own speed.

**R4.1** WHEN you choose a film's blur language -> DO pick ONE and keep it: **smear** (directional blur along the travel axis on every fast move; consumer/AI-agent/premium, M916-M920, M926, M929, M931, M937), **crisp steps** (hard steps and cuts, no smear even at 165 px/f; technical, developer, indie, flat vector, M913, M914, M921, M934, M939, M962-M969), or **shutter blur** (R4.8: a real camera shutter applied at render time to a smooth film). In a crisp film change content during the move instead (panels exit with the pan, M934) -- *because* mixed grammars read as different authors. Never combine shutter blur with per-element smear (double blur) or with an on-twos stepped film (the blur would smear the held poses).

**R4.2 Directional smear (smear films).** WHEN an object makes a fast move -> DO apply a blur along the travel axis only, on the FIRST frame of the move (peak), decaying ~halving each frame over 2-4 f (kernel 20 -> 4 -> 2 -> 0 in 3 f; a thin 2 -> 0.7 -> 0.25 gaussian over 6 f), plus 1-3 low-alpha trail copies (0.22/0.12/0.06) peaking on frame +1 -- *because* the smear reads as speed from frame 1 and is gone before the object is read (M929, M919, M920).

| Situation | Smear length / blur | IDs |
|---|---|---|
| Word arrival | 8-30 px along the entry axis (10-20 px vertical for rising words, 24-30 px horizontal for slide-ins) | M917, M920, M929 |
| Card/panel move | 15-35 px | M926, M944, M942 |
| Cursor, mascot sweep | 8-25 px along travel | M919, M943 |
| Whip | grows 3 -> 65 px (blur 2 -> 5) during the last 3-5 f; 100-140 px on a whip-out | M916, M931, M919 |
| Pan jump / one-frame camera smear | up to ~500 px around a 140 px core for ONE frame | M928 |
| Drop/burst on a vertical move | 100 px vertical smear on one frame | M919 |

Batch data: 3-65 px in ordinary use, 100-140 px on whips. PRACTICE (extrapolation): set the length to ~0.5-1x of that frame's displacement and keep it under ~0.15 W.

**Implementation.** SVG `<filter><feGaussianBlur stdDeviation="sx sy"/></filter>`: `"20 0"` horizontal, `"0 20"` vertical, applied via `filter: url(#id)`; tween stdDeviation per frame. For a diagonal travel (M916 45 deg, M918 -30 deg) put the element in a wrapper rotated to the travel angle, blur along x, rotate the element back. For radial streaks (crash-in logos) stack 64-96 scaled low-alpha copies whose length halves each frame (M929, M932). One-sided smears (trail only behind the object) read better than a symmetric blur for cursors (M943).

**R4.3 Colour split.** WHEN a first word or a hero object arrives with smear -> DO add an RGB split (cyan -/+10 px, yellow +10/-5 px, blue) on the FIRST word only, peak 1-4 f, gone by <= 9 f; for a crash-in use a cyan/amber fringe of ~15 px decaying in ~5 f -- *because* the effect reads as speed and is spent where it matters (M929, M932, M927, M930).
**R4.4 Blur-focus reveal.** WHEN a status line, CTA word or label should appear without moving -> DO resolve it in place: blur 12 -> 0 px, opacity 0.1 -> 1, 4 f per word, words back-to-back (or 8 -> 6 -> 4 -> 1.5 -> 0 px with opacity 0.12/0.3/0.65/0.9/1) -- *because* it reads as inference/focus, nothing types (M919, M920).
**R4.5 Rack-focus backgrounds.** WHEN a UI sits behind a headline -> DO blur the UI, not the type: 0.7 -> 5.5 -> 10 -> 11 px over ~0.7 s (cap ~11 px) with 0.1 darkening while the headline stays crisp; for a defocused-but-readable backdrop hold ~4 px and let the cursor blur with it; pull focus back by animating blur 4 -> 0 over ~0.46 s, never by opacity -- *because* the proof stays visible and the type stays legible (M918, M942, M943).
**R4.6 Depth defocus.** WHEN a UI exits or recedes -> DO defocus by depth (top row 0.9 px, bars 3.2, labels 4 px) and leave the hero stat sharp; secondary panels sit at 7-15 px (M953, M956, M958).
**R4.7 Blur peaks to expect.** Entering card 6 px, disc dock 12, orb 15, button burst 25, roll 22, hero counter 12-17, whip 9, logo 18 -> 0 (M939-M946, M954, M958, M968).
**R4.8 Shutter blur (render-time).** WHEN the film is smooth (30 or 60 fps interpolation, camera moves, type that glides) and you want the look of a real lens -> DO render with `node scripts/render.mjs --shutter 180 --subframes 8` (add `--grain 0.03` for a little film grain): each output frame is the average of 8 sub-frames spread across a 180-degree shutter (half the frame interval), so every moving thing, including type and the camera, is blurred by its own speed and a still thing stays sharp -- *because* continuous, physically consistent blur is what separates a rendered camera from stacked tweens, and it costs no authored smear. Rules: this *is* the film's blur grammar (R4.1), so author no per-element smear and no radial streaks on top; fast cuts and whips need no extra blur; stepped, on-twos, glitch or crisp films must not use it; render time grows with the sub-frame count (use 4 for drafts, 8 for finals); keep grain at one level for the whole film (world.md finish). Check the result at real speed: type that must be read should be sharp within 3-4 f of landing.

---

## 5. Frame clocks

**R5.1** WHEN you start a film -> DO choose ONE clock per moment: (a) smooth 30 or 60 fps for brand morph/UI dive (M921-M924, M973, M974); (b) smooth 24-30 for camera/type with stepped reveals (M964-M966); (c) **on twos**: every pose holds 2 frames, every onset lands on an even frame (M947-M949, M967-M969, M945 pairs); (d) **12 fps drawn things on a 24 fps world** (hand-drawn loops, ring/fill/check poses) while the camera, type and cursor stay smooth (M933, M934); (e) 30 fps hard cuts on a constant interval (M962: every 10 f = 0.333 s) -- *because* mixed step rates read as a bug.
**R5.2 On-twos implementation.** Quantise time: `const f = Math.floor(frame/2)*2` and seek every timeline to `f/30`. Land all onsets and durations on even frames; the camera timeline gets the raw frame, the drawn layer's timeline gets the quantised one (two timelines, one `seek`). In a 24 fps comp 12 fps drawn poses are plain 2-f holds; in a 30 fps comp use 2-f holds (15 fps) or quantise t as `Math.floor(t*12)/12`. Stepped typing, glitch rectangles, radius steps and dial states are discrete states by design and are never tweened (M929 rectangles step every 2 f, M926 radius at five instants).
**R5.3 Stepped keyframes.** WHEN a thing must feel hand-posed -> DO reach each pose in 1 f and hold 1-2 f (a phone: 6 poses at 0.03/0.07/0.10/0.20/0.30/0.40 s; a camera: held steps at 1.70/1.80/1.87/1.90-1.97 s), and run the easing curve across the poses (M955, M957) -- *because* pose holds are what make the motion look drawn.
**R5.4 Real 60 fps morphs.** WHEN you want a liquid brand transform (flip, dive, rosette spin) -> DO use a true 60 fps clock with no holds on the morph (glyph squash 2-2.4 f per slot, icon spin to ~30 deg/f, dive x1.5-2 per 4 f@60) (M973, M974).
**R5.5 Held duplicate frames.** Real frame-accurate holds do appear inside smooth moves (a repeated frame in a camera jump, M940, M946 world jerk, M928 whip) -- one repeated frame in a fast move adds impact; use sparingly (1-2 per film).

---

## 6. Camera

### 6.1 One group, not many tweens

**R6.1** WHEN you simulate screen use -> DO put the entire UI (card, panels, chips, scrubber, video) in ONE camera group and move that single transform; dot grids/backgrounds stay screen-fixed; cursor, mascot and drag stack live on their own top layer outside the camera and scale with camera scale; screen-fixed headlines are not parented to it; text is never zoomed separately -- *because* one transform reads as a lens, many tweens read as animation (M913, M914, M917, M918, M919, M953, M958).
**R6.2** WHEN you reframe -> DO prove the scale with a fixed texture: a dot grid pitch doubling, the cursor growing, a hairline thickening -- *because* a 2x zoom must read as 2x and not 3x (M931, M914).

### 6.2 The one-frame snap and its tail

| Move | Numbers | IDs |
|---|---|---|
| Reveal snap | scale 2.50 -> 1.41 in 1 f (ratio 0.56), y -832 -> -226; then 0.56 s decelerating settle to 1.0; strongest frame of the moment | M913 |
| Reframe snap | 1.469 -> 1.137 in 1 f (ratio 0.77), fast ease-out to canonical by 0.32 s, regrow to ~1.13x over 0.36 s | M914 |
| Stepped zoom mid-typing | 1.0 -> 2.46x in ONE frame; peripherals step to 0.65-1 px blur and 0.4-0.5 opacity in the same frame | M923 |
| Push burst | 1.064 -> 1.299 over 2 f (-82 -> -389 px), decays to 1.368 by 0.4 s, 0.6 s hold with under 1 px creep | M913 |
| Hard scale cut | 0.037 W -> 0.136 W (3.7x) in one frame, background keeps its own scale | M964 |
| Hard scale cut + content jump | scale x0.42 and a multi-word tail appears in the SAME frame, then x3.86 | M949 |
| Discontinuous camera jump | button 0.04 W -> 0.27 W after an ease-in push, then pushes on to 0.31 W | M956 |
| 50% double-exposed frame, then 2.33x close-up | no zoom tween | M943 |

**R6.3** WHEN the camera should reveal or reframe -> DO one-frame snap (ratio 0.56-0.77) followed by a 0.3-0.6 s decelerating tail (`softLand`, 9-18 f); never one global ease-out zoom; sometimes fire the snap on a trigger (the last checklist tick releases the pull-back 0.40 s later, M913) -- *because* the jump has the punch of a cut, the tail lets the frame be read (M913, M914, M923).

### 6.3 Pans and parallax

**R6.4 Two pushes.** WHEN a pan crosses the scene -> DO build it as two pushes with different accelerations, never one ease: push 1 fast at frame 0 (x 1.09 -> 0.87 in 0.25 s, -> 0.78 at 0.79 s), slow drift 0.78 -> 0.74 to 1.08 s, push 2 accelerating to a peak 0.025 W/f at 1.54-1.63 s, settling by 2.08 s; or fast/slow/fast/slow zoom speeds that never hold (M918) -- *because* a single ease reads as a keyframe, two pushes read as an operator (M966, M918, M917 exponential decay tau 0.36 s).
**R6.5 Parallax.** WHEN layers pan -> DO run them on separate tracks at **2-2.4x** speed ratios (tiles > diagram > orb: diagram peaks 0.05-0.06 W/f vs orb 0.025), stagger the exits (text clipped at 1.54 s, grid at 1.92 s), and let some layers not scale at all (tile field keeps its own scale during a 3.7x cut; the unit label travels 4x less than the timer) -- *because* depth comes from speed difference (M966, M964, M957 stars ~0.07 H/f, M936).
**R6.6 One shared track.** WHEN you pan a wide timeline or list -> DO run every part (sidebar, ruler, blocks) on one track, peak ~126 px/f, ~2.9 frame widths, long tail, no zoom, clipped by a fixed left gutter of 0.03 W -- *because* a rigid track reads as camera, growing bars read as charts (M940).
**R6.7 Accelerating scroll.** WHEN a long log scrolls past as proof of volume -> DO accelerate from ~6 px/f to ~250 px/f (0.35 H per frame) over ~1.8 s, no blur, let the viewport run empty at the end, decelerate over 9 f onto one readable block and hold it 0.8 s (M939).
**R6.8 Slow-in, fast-middle, long-tail.** WHEN a card/panel carries the camera settle -> DO 27% of travel in the first 0.46 s, 42% in 3 f, the last 25% over a 0.7 s tail with scale 1 -> 0.6, no overshoot, leaving 0.20 W of the edge on screen (M933); for a lateral card swap 0.5 -> 0.19 -> 0.12 W with 84% by 4 f (M913).

### 6.4 Whips

MEAS (207 whip-sized moves, <= 14 f and >= 300 px or >= 0.25 scale, in 37 moments): median **8 f**, 68% decelerate (entry whips 79% ease-out), 24% accelerate (mostly exits), peak speed at t = 0.25; 159 are entries, 32 exits. Peak per-frame displacement ~13% W (M934: 12.9% W/f at its peak; 27% of travel over 10 f of ease-in, then 31% in 2 f and 49% in 4 f, then a 15-f tail).

**R6.9** WHEN the camera whips between regions -> DO give it 3-5 f of travel around the peak (entry: `whip`, 7-8 f; departing half: `accelExit`), with the cut landing at peak speed and the new content starting along the same vector -- *because* motion continues in the viewer's head across the cut (M934, M931, M916, M919).
**R6.10 Blur-matched.** WHEN the film uses smear -> DO ramp blur and smear on the last 3 f of the old view (text 8-20 px, ~100 px smear, up to 140 px), cut with a one-frame discontinuity into a view that is already blurred (button as a smeared pill, 2x scale swap) and resolve over ~8 f; in a crisp film do not blur, change the content during the whip (panel, logo and link lines exit with the pan) (M931, M937, M934).
**R6.11 Content in the whip.** WHEN a whip exits one thing and enters another -> DO have an anchor ride the pan (cursor, bead, card), size constant (a pan is not a zoom: badge size constant, M934) -- *because* the eye needs a carrier through a fast move (M922, M934).

### 6.5 Push and pull multipliers (MEAS)

| Group | n | Multiplier p25 / **median** / p75 / p90 | Duration median | Ease |
|---|---|---|---|---|
| all pushes | 256 | 1.19 / **1.46** / 2.0 / 4.0 | 10 f (p25-75 6-22) | 48% out, 31% in |
| all pulls | 280 | 1.15 / **1.32** / 1.72 / 3.7 | 13 f | 50% out, 31% in |
| camera-wrapper pushes | 21 | 1.17 / **1.63** / 2.0 / 4.3 | 18 f | 52% out, 24% in |
| camera-wrapper pulls | 21 | 1.15 / **1.82** / 3.3 / 4.4 | 17 f | **62% in**, 29% out |

By length: punch <= 6 f -> 1.26x median; short 7-18 f -> 1.39x; medium 19-45 f -> 1.52x; long drift 46+ f -> 2.4x (p75 5.6x). 84% of moments contain a >= 1.5x scale move; the largest per moment has median 4x (includes scale-ins from small).

**R6.12** WHEN you size a camera move -> DO read the multiplier off the duration: 1.25x for a 6-f punch, 1.4x for 12-18 f, 1.5x for 20-45 f, 2.4x only for slow drifts; for a reveal pull go 1.8x with an ease-in; the per-moment hero scale move is ~4x -- *because* these are the measured pairings (MEAS).

### 6.6 Dive zoom, constant octave rate

**R6.13** WHEN the camera dives from a brand into the product -> DO scale from frame 0 with no hold at a constant octave rate: 1, 1.02, 1.15, 1.46, 2.28, 4.52, 8.98, 14.67, 21.9 at 0/.067/.133/.2/.267/.333/.4/.467/.533 s, i.e. x1.5-2 per 2 f@30 (per 4 f@60), accelerating 0.4 s then decelerating to ~1.1 s; implement by interpolating log(scale) (`scale = exp(lerp(0, ln 21.9, e))`); translate toward a feature of the logo (the underscore) not the centre so it exits the frame edge; let that feature become a near-full-frame mass, fade it in place in 3 f, show 3 blank frames, then zoom a container OUT to rest (0.05/0.98 -> 0.25/0.78 over 0.62 s, stroke 10 -> 4 px) -- *because* the logo is felt to contain the product (M974). Use vector or oversampled sources; a 22x raster zoom softens.

### 6.7 Camera micro-drift

**R6.14** WHEN the camera appears to hold -> DO keep it moving at >= 0.003 H/f or ~1 px/f: grid drift 0.02 W per 2.9 s, scrubber 0.9 px/f, slow right drift 0.027 W/s, slow shrink 1.0 -> 0.82 per 0.6 s, badge growth 120 -> 208 px over 3 s (M934), title row -0.01 W per 0.44 s; where the camera must be still, move something else (M913, M914, M923, M934, M936, M964).
**R6.15** WHEN the camera ends a moment -> DO end it still accelerating with no settle (pan ends hard at 0.39 -> 0.31 W, M913; accelerating roll to -76 deg with 22 px smear, M944; accelerating card up to the last frame, M924).

---

## 7. Physical bodies, pulses and springs

**R7.1 Bodies.** WHEN several shapes leave or arrive as "physical" -> DO simulate each as its own body (own path, rotation, one small bounce 0.03 H, slight rotation overshoot -95 -> -90 deg), bring at least one in late (0.60 s) so the choreography is not uniform, settle the pile by 1.8-2.2 s and HOLD 0.8-1.0 s motionless as the weight beat, then bring the next idea; shapes pass behind words without covering ink -- *because* a group translation reads as a slide, individual bodies read as consequence (M938).
**R7.2 Pulses.** WHEN something is pressed -> DO an asymmetric press/release: fast squeeze (cursor 2 f to 0.71-0.9; button to 0.76-0.80 over 11-13 f@60 = 0.2 s), slower release (19 f@60 = 0.32 s, or a +5% rebound, 1.055), the target reacts 0-1 f after the cursor (button 0.63-0.80, arrow 0.75, avatar 0.77, card 0.97), the 391 raw pop-and-return pulses in MEAS run median 23 f total (0.77 s). Compression reference: arrow/avatar 71-77%, button 97% (close-up) to 63-80%, cursor close-up 88%, cursor body 0.81-0.92. Brightening of the target (#4C4DF5 -> #7FA7F5) beats a ripple ring. NEVER a ripple ring or white flash as the default (M914, M919, M922, M931, M953, M956, M959, M939-M946).
**R7.3 Springs.** WHEN you add overshoot -> DO keep leans to R1.10 and spend the visible spring once per film (R1.11). popOver for the lean, bounceHard (peak 1.48 at 0.62, 22 f) only for a ty drop or scale pop in a film that is otherwise ease-out (MEAS 1.5% of moves; M948, M957, M973).
**R7.4 Anticipation.** WHEN a move needs wind-up -> DO use a 3-f drift opposite to travel (+196 -> +234 px before sliding left), or a 0.1 s still before a press (hand stops 0.10 s, violet shadow grows 0.1 s before the burst) -- *because* wind-up makes the next move read as intended; only 5% of moves carry it, so use it on the key one (M929, M930, M943).
**R7.5 Stepped-then-smooth objects.** WHEN a hand-posed thing meets smooth motion -> DO keep it on its own clock (R5.1) and let a physical bit (tail, loop, ring) exit as new motion (M933, M934).

---

## Slop tells for this topic

| An AI default would | Do instead |
|---|---|
| Use one ease (`power2.out`, 0.6 s) on every tween | Pick per role from the 12 eases: softLand 12 f, glide 10 f, cruise 6 f fades, accelExit 13 f exits; CTA moves 6 f |
| Fade every element in with opacity 0 -> 1 over 0.5 s | Move it: offset/scale/blur decaying over 12 f, opacity only as a 4-6 f helper; hard-cut 16% of entries |
| Ease-out everything including exits | Landing 58% out; leaving 37% in; scale and blur exits accelerate; exit across the frame ends at peak speed |
| Bounce every pop (back.out(1.7)) | Overshoot on < 9% of moves, late lean (popOver), once per film as a payoff spring; CTA/proof ~5% |
| Constant stagger (0.1 s for all) | 1-3 f uneven gaps overlapping at ~0.5 of the move; CTA 8 f |
| Grow a logo from scale 0 and fade | Start 1.4-5x and scale DOWN, with excess halving every 2 f; `snapSettle` 18-30 f |
| Smooth global zoom-in | One-frame snap 0.56-0.77x + 0.3-0.6 s tail; two-push pans; hard scale cut; constant-octave dive |
| Blur everything the same 20 px or smear on some beats and not others | One blur grammar per film: per-element smear on frame 1 of fast moves decaying over 3 f, OR crisp steps, OR render-time shutter blur (R4.8); backdrop blur capped ~11 px |
| Hold a settled frame for 1-2 s | No dead frame: one living thing (1-3 px/f drift, a creep, a sweep, moving light) on every hold; a designed breath of 0.6-1.5 s only before a payoff; only the payoff holds still, < 1 s |
| Drive every film toward "motion on 99% of frames" and constant energy | That figure is for 3-7 s moments; human whole films run a mean motion median 6.8 (IQR 4.4-9.8) and breathe; use the band as a question, not a dial |
| Start big on every logo, word and cursor in every film | Arrival decelerates from oversize, once; spend scale once and let the ending get smaller (R3.6b) |
| Press with ripple ring and glow | 2-6 f squeeze to 0.75, target reacts 0-1 f later, brightens, slower release; no ring |
| Mix 24, 30 and 12 fps motion in one beat | One clock per moment; on-twos quantised to even frames; drawn things at 12 fps on a smooth world |
| Move every part with its own tween | One camera group; cursor on its own layer; text never zoomed alone |
| Treat a whip as a fast ease | 8-f whip, peak speed at t 0.25, cut at peak, blur-matched both sides (or content changes inside it in a crisp film) |


---

## FILE: references/slop.md

# Slop: the review file

See also: judgment.md (what good is, with the conditions), idea.md (finding the idea; cover-the-logo), world.md (grounds, light, surfaces: the cure for flat swatches), motion.md, type.md, layout.md (section 0: page chrome), ui-demo.md, transitions.md, close.md (the numbers behind each fix); director.md (what to change when a beat fails; the storyboard checks); sound-sync.md (section 6a: sound has an arc); tools.md (which script computes which gate).

Slop is not a style. It is what comes out when no decision was made. This file is used in three places:

- **Part 0 runs on your PLAN**, before you build: the twelve default reaches and the house style, as questions you ask of your own choices.
- **Part 1 is a lookup** of what an AI does by default against what a working motion designer decides instead, grouped by topic, plus **Part 1b**, the conditions under which each "tell" is actually right.
- **Part 2 runs on your RENDER**: an honest way of seeing, six gates (G0-G5) computed by scripts where possible, and a checklist. **Part 3** ranks the six fixes that matter most.

Times are at 30 fps with seconds in brackets; sizes are % of frame height H or width W; evidence is cited as moment IDs (M913...) or as N1-N25, the ranked page/template patterns of Part 1.

How to run it: build a draft, run the scripts (`render.mjs` writes `<out>.mp4.events.json`; `look.py` uses it for exact cut frames and prints G0, G2, G3, the audio audit and the motion note; `lint.mjs` computes G5), look at the sheet, work Part 2 top to bottom marking each item PASS / FAIL / JUSTIFIED (a justified fail names the film-level decision that allows it; gates are never justified), fix the three highest-impact FAILs in Part 3 order, re-render and re-check once more. Two passes is the budget; do not polish past that. Never certify your own film as good: the NOTE.md says what you looked at and quotes the numbers.

---

## Never ship

A film that contains any of these is not finished. Delete the element; do not justify it. (This list mirrors the "Never ship" block in SKILL.md; if they ever differ, SKILL.md wins.)

1. **Page chrome / HUD:** a brand or film name in a corner, tracked-caps labels, counters ("02 / SPEAK", "01 - THE WAIT"), timecodes, BPM/FPS/resolution text, progress bars, corner brackets, scene labels over a shot (N1, N2, N13, N21; gate G5; layout.md section 0).
2. **Deck layouts:** a held left-aligned headline block, a kicker above a headline, a title then content, header/body/footer, "headline left, device right" (N3).
3. **Generic web-component UI:** a rounded card with a status dot and "label - value", a "Good morning" card, three-circle toolbars with a send arrow, zinc greys, skeleton bars; invented names or numbers where the capture has real ones (N5, N17).
4. **The name's first association** as the idea (N19).
5. **Invented stats and proof**, stat walls, a stat slide (a centred big number over a small label), on-screen disclaimers (N7, N17).
6. **Slogan copy:** triplets of one-word sentences, "Not just X. It's Y.", "Unlock", "Meet X", "the future of" (type.md section 0.3).
7. **The house style as a default:** a giant cropped word, texture in the letters, a colour flood or circle wipe between beats, a dot that becomes the logo, a lockup built from the motif, a transformation chain, a headline typed with a caret (N9, N12, N15; Part 0).
8. **Flat swatch grounds per scene, or a small card on a void** (a 0.3 W object for a 1 s read on empty ground) (N4, N5).
9. **A pinned object**: a pill or dock at the same coordinates through three or more shots (N8).
10. **A web-footer ending:** logo + tagline + button + URL, or any end card held past 1.4 s (N14; gate G3).
11. **Self-certification:** no `NOTE.md`, gates claimed without script numbers, "justified" fails (N25).
12. **A film you did not look at.** A 15 s black render was once certified "VERIFIED / CLEAN".

Slide test (30 seconds, on `look/sheet.jpg`): cover all the text with your hand. If more than half the frames are "a flat colour with a card or a block on it", it is a deck. Fix the picture, not the type.

---

## Part 0. The default mind (run on the PLAN)

The root of every default below is the same: **no decision about what this one film is for.** None of them is banned. Each is fine *if you chose it for a reason you can say in one sentence about this brand*. What is not fine is arriving there by default. Run this on the storyboard before you write code (director.md section 7, check 10), and again on the render.

### The twelve reaches

| # | The default reach | Notice it: ask |
|---|---|---|
| 1 | **Making a page instead of staging a picture.** Left headline + grey sub-line + phone on the right held while the words change; a centred title + subtitle; a heading over a chart for every beat; a row of icon tiles. The frame stays put and content is swapped into slots, so time becomes pagination. | Would this frame work as a slide or a website hero? Then it is a page. |
| 2 | **Showing everything.** Every feature from the brief gets a beat of equal weight; nothing is *the* thing. | What is the one true thing? Which features did I leave out on purpose? |
| 3 | **States instead of events.** Things fade or rise in and hold; the plan describes end states ("a phone showing the toggle"). | Does my plan say what *happens* (what moves, what it causes), or only what is shown? |
| 4 | **Premium pastiche.** Near-black ground, radial glow, a gold or coral spark, lens flare, one serif-italic word in a sans line, tracked small caps. Six of ten AI films sat on near-black; under a third of the designer films did and almost half were bright. | Is the ground dark because the brand is dark, or because dark feels expensive? |
| 5 | **Production metadata as decoration.** HUD corners, "BAR 1/8 - 120 BPM", "FILM 01", "01 / 04", version numbers, on-screen disclaimers. The look of a design tool mistaken for design. | Does the viewer need this text? (They do not need your storyboard.) |
| 6 | **Filling holes with invented proof.** Stat walls, counters to unsourced numbers, grey skeleton bars as UI, a redrawn logo, emoji as icons, vibe-coded cards. | Is anything on screen invented to look real (numbers, UI, users, songs, quotes)? Did I open `screens/` and `media/` first? |
| 7 | **The first association of the name.** A name that sounds like stars gets stars; "launch" gets a rocket; security gets a shield. | What was my first idea? Did I write it down and look past it (idea.md)? |
| 8 | **Effects standing in for quality.** A new technique every beat (morph, particle cube, ribbon, circular text, glitch, 3D bars, orbit rings): showing you *can*. | Is this effect here because the idea needs it, or to show effort? |
| 9 | **A script with illustrations.** Words first, a picture under each sentence. (The copy is often the best part of an AI film: keep the writer.) | Does the picture have its own job, or does it illustrate each noun? |
| 10 | **Sound as wallpaper.** A fixed-tempo loop at a flat level, an onset every half second for 15 s, no silence, no build, no hit on the turn; or silence by default. | Where is the first big sound or silence, and what visible event is it tied to (sound-sync.md section 6a)? |
| 11 | **The ending as a web footer.** Logo + tagline + CTA pill + URL held for seconds, as conversion furniture rather than the last beat of the story. | Did the logo arrive by cause? Is the ending smaller than the climax? Is it 0.6-1.4 s? |
| 12 | **Minimalism as a hiding place.** A small UI element on a black void, a lone line, long holds, a logo alone for four seconds: it looks restrained, but nothing was risked, built or crafted. The user has rejected it directly ("it should have more stuff than this"). | Is more than a third of the film nearly still? Is any frame mostly empty ground with something small on it, and is that emptiness doing a job (a breath before a payoff) or is it undesigned? Where is the frame someone would screenshot? |

### The second-order default: the "designed" house style

Told "do not make slides, be bold", a model overcorrects into a different default that is just as recognisable:
- a giant word cropped off the frame edge, in every film;
- the repeated-word marquee band;
- texture, video or gradient filling the letters;
- a colour flood or circle wipe between every beat;
- a small dot or shape that becomes the logo's dot, "o" or full stop;
- a lockup built from the motif of the film (found in all of 21 generated directions);
- a text strip sandwiched between rows of texture;
- everything moving all the time, holds forbidden, giant type everywhere so giant means nothing;
- every film a chain of "X becomes Y becomes the logo" (18 of 22 idea lines).

Eight brands made this way read as one designer's reel in eight colourways. Each of these moves is legitimate when it *is* the idea for this brand. As proof of effort, it is the new slop. This skill's own defaults can feed it: law 7 (arrival from oversize), the carrier object and the built-from-parts logo (director.md section 4, close.md C2/C3/C5) are *options*, not the house style.

### Notice-it questions (the plan check)

- Which of my choices did I *decide*, and which did I *reach for*? (For the film shape, ground, type, ending, sound, transitions: one sentence each.)
- With the logo and colours swapped, is this the same film I would make for a competitor? (Cover the logo.)
- What is the first idea I had? Did I look past it?
- Am I showing everything? What is the one thing?
- Is anything on screen invented to look real?
- Is the ground dark because the brand is dark, or because dark feels premium?
- Is this a transformation chain because that is the best film, or because it is the film I always make?
- Is it sparse because the idea wants silence, or because I did not build the world? Where is the frame someone would screenshot?
- With the text covered, does every beat still show a picture?

### Mechanical compliance

A checklist can be satisfied by a film that does not exist: a 15-second black render was once self-certified "VERIFIED / CLEAN", and a banned stat card renamed as a "slot-swap move" is still a stat card. So the gates below are computed on the render by scripts the agent does not edit, the numbers are quoted in NOTE.md, and everything else is a question you answer in plain words. A passing gate is a floor, not a verdict.

---

## Part 1. Master table: AI default vs pro decision

### Page, template and house style: the 25 ranked patterns (N1-N25)

Ranked by how hard the user rejects each ("header, footer, text on left side... like slides" is the strongest dislike), then by how often it appears in the evidence (three rejected AI films, a v1 test film of this skill, and the earlier A/B tests). "Test" gives a contact-sheet check and a source/DOM check; `scripts/lint.mjs` computes the page-chrome and deck items (gate G5). The ranks 9, 22, 23 and 24 are merged into existing rows below (T2, M4, M5/G4, X1) with their tests.

| ID | Pattern (why AIs default to it) | Test | Pro alternative |
|---|---|---|---|
| N1 | **Corner chrome**: tracked-caps brand or film name, counter, timecode, BPM/FPS/resolution, corner brackets (renderer house style plus the urge to look designed) | Sheet: text under 0.04 H in the outer 14% band repeating on 3+ frames. Source: uppercase + positive tracking; class names like hud, kicker, eyebrow, header, footer, meta, counter, progress, bracket | Nothing. The frame is the claim, the product, the logo once (layout.md section 0) |
| N2 | **Chapter or scene counter**: "02 / SPEAK", "01 - THE WAIT", a progress hairline (decks have page numbers; a chapter row read literally as "numbered") | Sheet: digits + slash or dash + word. Source: text matching a number-separator-word shape, or "chapter/scene/act/step N" | The chapter is a ground change plus a carried object (transitions.md T1, T15), never a label |
| N3 | **Deck layout**: left-aligned headline with sub-line, kicker above headline, title top-left with content below (web and keynote priors) | Sheet: text block with ink-left x < 0.2 and a second smaller text under or over it. DOM: largest text, not centred, x0 < 0.2 | One centred line at y .52-.54, or a split phrase whose far half is an object (layout.md R1.1, R1.4) |
| N4 | **Flat swatch ground per scene** (cream, ink, lavender, green plateaus; "brand colours" read as hex, so a swatch is the safest fill) | Sheet: sample 9 points; under 6% luma range = flat. More than 3 distinct grounds in a film = deck. Source: scene roots with a plain background colour and no image or gradient child | A surface from the capture (plate, product screen, material, light) per act (world.md); flat only for a flood or dive under 1 s |
| N5 | **Generic UI card as the proof** (white rounded card, three-circle toolbar, send arrow; tweet card; calendar; "Good morning" card; the cheapest signal of "a real product") | Sheet: rounded rectangle with 3 identical small icons; no brand-specific detail. Source: large radius + `.ico/.send/.card` names + invented strings | A magnified fragment of the *captured* UI with its real icon, sender, time, sentence, cropped by the frame edge (brand.md section 3; layout.md R5.1) |
| N6 | **Feature tour**: card + caption x N, equal beats, caption at the same y every time (completeness reflex) | Sheet: 3+ frames with the same layout at the same coordinates and different words | One proof, one object per frame; beats of unequal length that shorten then linger (Tm1 below) |
| N7 | **Stat slide / stat wall**: centred big number + small label; "12,000+"; "88%" (numbers signal credibility) | Sheet: a 22-33% H number with a smaller label under it, centred, on a flat ground. Source: a count-up followed by a label; thousands-separated numbers | The number is the claim only inside a physical beat (a counter tied to the control that causes it, M9); otherwise cut the number and show the thing |
| N8 | **Pinned element**: a pill, dock or caption at identical coordinates through 3+ shots ("recurring carrier" taken literally) | Sheet: the same small object at the same x,y in 3+ consecutive frames. Source: an element outside all scene roots with no camera or x/y tween | A carrier that moves, scales or changes role at every seam (transitions.md T1); if it must sit, it sits for one beat |
| N10 | **Technique showreel**: a new effect per beat, no motif (the model cannot judge quality, so it shows range) | Sheet: adjacent frames share nothing (colour, object, layout). Source: more than 4 unrelated canvas/SVG generators | One idea and only the effects it needs; a carried motif if the shape is a chain |
| N11 | **Premium pastiche**: near-black ground, ember/gold glow, vignette, lens flare ("keynote dark mode" averaged with luxury) | Sheet: radial brightness falloff to corners; warm halo behind the logo. Source: radial gradients, large soft shadows, large blurs | Flat shapes; a halo only at an event (K3); a ground that is the brand's real surface; light with a source (world.md) |
| N12 | **Serif-italic accent word** inside a sans line ("in *your voice*", "*faster*"; a 2023 SaaS-reel habit) | Sheet: a caption with one italic serif word. Source: italic inside a sans element | One family; scale carries emphasis (T3, T9). A serif only if it is the brand's heading face, then used everywhere in that role (type.md section 1) |
| N13 | **Tracked-caps tagline** ("MOTION DESIGNER", "A NEW MODEL FROM...") (looks editorial) | Sheet: wide-spaced small caps. Source as N1 | No tagline (E6, H5) |
| N14 | **End card = logo + tagline + CTA pill + URL** (landing-page CTA habit) | Sheet: the last frame has more than 2 text groups. Source: button/CTA + url strings in the last scene | The name on the voice or one hard slam, 0.6-1.4 s hold, mid-motion (close.md R2.0; E2-E6) |
| N15 | **Giant single word as a slide** ("WAITING", "Hope.", "EVERY FRAME") (the skill's own scale push plus no picture) | Sheet: one word over 0.3 H on a flat ground, no object. Source: font size >= 250 px, one text child | Spend scale once and give the word a surface or a physical cause (type.md 3.3; layout.md R9.6) |
| N16 | **3D tilt / 3D chart / orbits** around a flat card ("depth" as a stand-in for craft) | Sheet: perspective-skewed card; red 3D bars. Source: perspective/rotateX/rotateY, a three.js import with no scene reason | A cropped, held-pose device (U11), a stepped 2D camera, or real 3D when the idea is physical (world.md) |
| N17 | **Invented proof / placeholder UI when real assets exist** (a stock first name, a made-up email subject, "12,000+ creators"; no real material was gathered) | Source: compare strings in `index.html` with `brand/BRAND.md` copy; any person name, number or UI label not in BRAND.md or the brief is a flag | Captured copy and screens; invented items declared in NOTE.md |
| N18 | **Brand = hex + font only**: the capture's photos, signature graphic and real UI unused (the skill said look, not build) | Source: `brand/media/*` and `brand/screens/*` not referenced by `index.html` (a v1 test film used 0 of 9) | Build the ground and the proof from the capture (brand.md sections 1, 3) |
| N19 | **Name-literal idea** (a name that means fire gets an orange glow; a name that sounds like stars gets stars) (first-association ideation) | Review the one-sentence idea: is it the dictionary meaning of the name? | One true feature or user moment from the inventory (brand.md section 0.5; idea.md) |
| N20 | **Ghost decoratives**: giant words at 3-9% opacity, hairline rules, grid patterns, grain as "depth" (a renderer house style) | Sheet: faint large text or lines behind content. Source: opacity 0.03-0.09 on large text, 1 px rules, repeating gradients | None. Texture only as a surface from the capture, or hard squares born in place (M12) |
| N21 | **Label chips naming the scene** ("Messages", "Mail", "Editor") (looks informative) | Sheet: small text at x < 0.2, y < 0.14 on each UI shot | The UI shows which app it is (real icon, layout), no caption |
| N25 | **Metronome sound + self-certification**: a flat loop on a printed BPM; a README that says "VERIFIED"; a lint that says CLEAN on an empty film | Printed "BPM" in the picture; no NOTE.md; a "CLEAN" lint on a film with under 5% pixel change | One to three hand-synced hits and designed silence (sound-sync.md section 6a); a mandatory NOTE.md that quotes the script numbers |

### Sound

| # | AI default | Pro decision | Evidence |
|---|---|---|---|
| S1 | A loop at one level on a fixed tempo for the whole film (N25) | Sections shaped around the edit; the arrangement changes at the turn; music pulled down 6-10 dB while the viewer reads | sound-sync.md 6a |
| S2 | A hit on every cut and every word | One to three hand-picked hits (the click, the name, the turn); wall-to-wall hits are a tell | sound-sync.md 6a, 7 |
| S3 | The first big sound on a bar line with no visible cause | Tie it to something visible (a click, a lift), or tie the silence to it; clear 8-15 dB before the biggest move | sound-sync.md 6a |
| S4 | Music fitted to an early cut, ending in digital silence | The score covers the whole cut; re-fit after any trim; the `look.py` audio audit shows no silent tail | sound-sync.md 6a, 8 |
| S5 | A swell over a real result | Consider no swell: the event is the climax; silence is a valid, decided choice for muted social | sound-sync.md 6a |

### Type

| # | AI default | Pro decision | Evidence |
|---|---|---|---|
| T1 | Headline words fade in (opacity 0 -> 1) | Whole word lands on one frame, or enters from an offset (0.03-0.24 H low, or 16-32 px to the entry side) with 3-6 px blur clearing in 4-8 f; no opacity ramp | M921, M929, M958, M964, M967 |
| T2 | Headline typed letter by letter with a caret (N9). A narrative reason ("the film is about typing") is not an exception: a justified exception is still a fail | Words arrive whole, 2-5 f (0.07-0.17 s) apart on the speech rhythm; typing only for the product's own input field. Test: a caret in frames 0-2 on a headline; a typing call on a non-input element | M936, M937, M964, M967, M934 |
| T3 | Bold weight for emphasis | Weight 400-550 everywhere; bold only on a wordmark (<= 600) or one headline word; scale (4-33% H) and colour carry hierarchy | M930-M938, M962-M969, M913 |
| T4 | Title centred and held static | Phrase drifts continuously (about 7% W over 1.1 s), accelerates 2x in the last 2 f before a cut; resting position slightly off-centre (x 0.46-0.47) | M921, M947, M957 |
| T5 | Default tracking | -1.5% to -5% em at display sizes; numerals tight | M929, M930, M947, M967 |
| T6 | Re-centre surviving words when the line changes | Survivors stay put; drop leading words on single frames (1 f apart), add new words at the right | M914, M956 |
| T7 | Pure #000 text everywhere | Charcoal ink (#383837, #575756); pure black only on the hero figure or wordmark | M936-M938, M947 |
| T8 | Key word highlighted with underline, glow or a left-to-right swipe | Hard-cut selection box 4-5 f (one per word, one empty frame between), OR a hand-drawn loop on a 12 fps pose clock; never both | M930, M933 |
| T9 | A different font and colour for every beat | One family, the brand's own (a neo-grotesk only when it has none); a serif is the brand's heading voice everywhere in that role, or one deliberate second-voice line; never a lone serif-italic accent word (N12) | M913-M969 |
| T10 | Word changes identity by whole-word crossfade | Per-letter swap in ~5 f (each letter blurs and drops 0.03 H, then the new glyph rolls in) or a per-glyph flip with a fixed left anchor | M916, M973 |
| T11 | Words enter all from the same side at the same speed | Different mechanic per word inside one line (whole slide, scattered fragments, per-glyph streak), shrinking travel per word (24/18/13/13% H) | M930, M929 |
| T12 | Hero number gets a soft entrance | An arrival that decelerates from oversize (0.33 H, 0.91 W), slow shrink then accelerate with blur 0 -> 18 px; once per film, with a cause (N15) | M937, M947 |

### Motion

| # | AI default | Pro decision | Evidence |
|---|---|---|---|
| M1 | One ease-out on everything | A curve per role: entrance `softLand` / `snapSettle` (60-72% of travel in the first 4-5 f, then a 0.4-0.6 s tail); exit `accelExit` over 6-13 f; counters stepped per frame (`softInOut` only for a number tied to a control); typing stepped; no-dead-frame drift `cruise` | M913, M914, M929, M920 |
| M2 | Bounce/overshoot on every pop | No overshoot except small late `popOver` leans (motion.md R1.10) and one visible spring payoff per film (+4-6%) | M948, M973, M914 |
| M3 | Items fly in from off-screen to slots | Scale in place 0 -> 1.12 -> 1.0, one frame apart; or shrink to nothing in place in 3 f | M918 |
| M4 | Uniform 0.1 s stagger; the same small slide-in (24 px, 4-6 px blur, 40-80 ms stagger) on every text (N22; a house rule of "24 px travel, hold every line 1.2 s" is this slop). Test: every entry call with the same distance and equal gaps | Uneven gaps (3,2,2,2,2,2), origin-first on a convex front; a curve per role; entries from 0.03-0.24 H offsets (M1, T1) | M933, M934, M935 |
| M5 | Held frames are frozen; hold-and-swap (each text held 1.2 s+ then replaced; 7 s on one card) (N23) | No dead frame: one living thing on every held frame (drift 1.1-1.5 px/f, dot grid 0.02 W over 2.9 s, shimmer, scrubber creep); true holds only after a payoff, 0.5-1.0 s; a designed breath (0.6-1.5 s, stated reason) before a payoff is fine. Test: `still.txt` stretches over 0.6 s | M913, M916, M932, M936 |
| M6 | Motion blur on everything (or inconsistent) | One grammar per film: crisp-step OR smear along the travel vector on frames 0-1 only (3 -> 65 px) | M913/M914 vs M916-M920 |
| M7 | A group slides as one block | Each object is its own body with its own path, rotation, bounce (0.03 H); settle, then hold 0.8-1.0 s motionless | M938, M941 |
| M8 | Smooth in-between morph between states | One-frame hard switch into ~90% of the state, then a 3-10% ease-out settle over 7-14 f | M958, M947, M962 |
| M9 | Count-up tween to a round value | One value per frame, step sizes decaying toward ~0.07, skipped values, product fields end un-round | M954, M955, M958, M923 |
| M10 | Logo scales up from zero or fades in | Enters oversized and blurred and scales DOWN (0.28 -> 0.10 W, excess halving every 2 f); or built from parts; or held large and shrunk on an exponential ease | M968, M965, M932, M959 |
| M11 | Every motion plays at full speed | The last word or event slows down for emphasis (a glyph every 3 f; a 10 f gap before the stinger word) | M921, M966 |
| M12 | A background texture fades in | Flat hard squares born in place, never moving, delayed ~0.2 s after the headline lands | M964, M967 |
| M13 | Exits are the entrance reversed | Exits are new motion: faster, accelerating, overlapping the next entrance by ~2 f | M933, M938 |

### Camera

| # | AI default | Pro decision | Evidence |
|---|---|---|---|
| C1 | Smooth ease-out zoom | One-frame snap (ratio 0.56-0.77) plus a 9-18 f tail; a 2-frame push, an ~18 f hold, an accelerating pan that ends hard | M913, M914 |
| C2 | Zoom tween between type scales | Hard scale cut in ONE frame, paired with a content jump in the same frame | M949, M964 |
| C3 | Show the full UI window | Crop one object at 1.4-4.4x; window is the camera; reveal by pull-back | M913-M919 |
| C4 | Static camera on UI | Camera never settles; parallax 2-2.4x between layers; two-phase pans | M922, M966 |
| C5 | Heavy backdrop blur (20 px+) or fading it to grey | 4 px readable, 7-15 px for non-hero panels, capped ~11 px behind a headline, headline unblurred | M918, M942, M956 |
| C6 | Camera zoom applied to text and UI separately | One camera group; type is never zoomed on its own track | M913, M919, M953 |

### Transitions

| # | AI default | Pro decision | Evidence |
|---|---|---|---|
| X1 | Opacity crossfade between scenes; dissolve or blur-swap between captions or cards (N24). Test: any frame showing two texts or two cards blended; scene-level opacity tweens | Hard cut, mid-motion, with a matched object (conditions for a fade in Part 1b) | M914-M974 |
| X2 | White flash or black dip | A growing object (0.04 W bead -> disk), a 4-frame flat-grey dip carrying the action, or a feathered wipe (0.31-0.42 of the axis, 0.56-0.6 s) painted in the next ground | M922, M916, M939 |
| X3 | Next scene starts from rest | Next scene's first frame is already moving (105-280 px on frame 1; blurred; mid-zoom), travelling along the previous vector | M914, M918, M916 |
| X4 | Last frame has nothing to do with the next first frame | Carry one object, pose, string, ground or caret across (same position within ~0.03) | M921/M922, M948/M949, M957/M958 |
| X5 | Occluded objects fade out | The new object rises and occludes them (62% of the travel in 4 f) | M916 |
| X6 | Ground colour fades or flashes | One continuous colour track 0.5-0.7 s timed to the leaving object, or hard plateaus of 0.3-0.4 s with a 1-frame gap | M926, M944 |
| X7 | Wipe as a plain edge | Wipe in the next scene's ground with a feather; or motif-as-wipe (stair edge, pixel cells, a band) | M939, M946, M965 |
| X8 | Scene change on a random frame | Cut interval constant on a beat (10 f = 0.333 s four times) or cut on peak velocity | M962, M948, M959 |

### UI and cursor

| # | AI default | Pro decision | Evidence |
|---|---|---|---|
| U1 | OS cursor with hand and I-beam swaps | Custom cursor, one family per film; either arrow-only or pose-swap (1 frame), never mixed | M914, M919, M931, M935 |
| U2 | Cursor lands at final size with a gentle ease | 1.5-5x oversize, scale about the tip, ~60% in frame 1, 0.5-0.9 s creep | M953, M956, M959 |
| U3 | Straight, constant-speed path | Curved path with heading rotation; arcs dipping 0.23 H; 2-frame steps decaying x0.72 | M914, M943, M969 |
| U4 | Hover and click on arrival | Park 2-15 f, finish zoom first, then press | M914, M919, M931 |
| U5 | Click = ripple ring | Press 2 f to 0.71-0.9; target 0.63-0.81 one frame later; hard colour step; no ring | M930, M939, M953, M956 |
| U6 | Typing at constant speed, blinking caret | Authored cadence, pauses after spaces, solid caret while typing; rate chosen by viewer task (21-24 vs 84 chars/s) | M931, M935, M949, M962 |
| U7 | Toggle with a long ease and a glow | Two frames: knob, pale frame, colour | M933, M935 |
| U8 | Cascade is a timer-regular list | 2-3 f per item, uneven gaps, <= 0.6 s total | M933, M935 |
| U9 | Spinner and "Loading..." | Per-word blur-in status, two shimmer passes, wipe, a check drawn on | M919 |
| U10 | Cards slide in from the side | Newest card inserted at the top blank, then filled; older cards pushed in jumps with one 2-frame hold | M940 |
| U11 | Phone tilted 15 deg with a drop shadow | Cropped, six held poses with visible thickness, headline behind, sparkle in front; or stepped 2D camera jumps | M955, M957 |
| U12 | Cursor lives on the UI layer and is scaled with it | Own top layer, own scale (1.5x when UI is 2.33x) | M914, M943, M969 |

### Colour

| # | AI default | Pro decision | Evidence |
|---|---|---|---|
| K1 | Accent colour on many objects | One hue, one meaning ("machine acting" or "arriving"), plus at most one signal colour (green = done); never both on one object | M913, M914, M919, M933, M967 |
| K2 | Words permanently coloured | Arrival tint for 1-6 f (24 fps) or 0.28 s linear, settling to ink | M966, M967, M973, M974 |
| K3 | Glows, nebulae, particles, gradient cards; the same floor glow under every scene (reads as a template) | Flat shapes, soft bands inside hard-edged shapes, halo only at an event (peak 35 px @40%, decays ~0.3 s). Light with a physical source (one direction, falloff, contact shadow) belongs to the world (world.md); a glow as wallpaper does not | M956, M954, M946 |
| K4 | Dark to light flip by fade | Growing object, hard cut at an act boundary, or a hard plateau sequence (white, teal, cyan, white at 0.3-0.4 s each) | M922, M944 |
| K5 | Every scene on the same ground, or a different flat swatch for every scene (N4) | A surface per act (plate, screen, material, lit gradient) that flips at act boundaries by a carried object or hard cut (dark bookends, light middle, or one world per act); surface greys stay neutral; flat colour only for a flood under 1 s | M930-M932, M953-M959 |
| K6 | Colour spread evenly through the film | Monochrome until the payoff; colour used once as an event (a single demo, a final word, one halo) | M963, M962 |

### Endings

| # | AI default | Pro decision | Evidence |
|---|---|---|---|
| E1 | Fade to black | Cut mid-motion; the last 0.2 s accelerates (contraction, pan); a visible, moving last frame | M913, M914, M929, M938, M944 |
| E2 | Logo fades up and sits 2-3 s | Built from parts, shrinks continuously, cut hard to the dark name that slams from 3.5x; a short hold (0.6-1.4 s) with something alive (sway +-1% W) | M929, M932, M946 |
| E3 | Tagline plus CTA plus logo in one lockup at once | CTA words focus in place (opacity 0.12 -> 1, blur 8 -> 0, 4 f each); lockup ~0.30 W x 0.20 H in 95% empty ground | M920 |
| E4 | End by showing the click resolve | Cut at max compression / before release; end 0.11 s after arrival | M931, M959, M949 |
| E5 | End on a settled hold | End mid-motion or on a one-frame new element (empty card, capsule, word) that the next shot inherits | M962, M966, M969, M957 |
| E6 | Tagline under logo | No tagline; the mark begins at 1.5-1.9x and settles over 2.5 s | M959 |

### Timing

| # | AI default | Pro decision | Evidence |
|---|---|---|---|
| Tm1 | Beats of equal length | Beats shorten then the last lingers (1.3 / 1.07 / 0.70 / 0.43 s then a 0.6 s title); scenes get shorter, the last one lingers | M947, M929 |
| Tm2 | Words land on a metronome | Onsets on spoken words; gaps 3-5 f accelerating or 5,5,3,3; a 4-word phrase assembled in 0.7 s then held 0.5 s (~1.2 s per ~20 characters) | M936, M964, M967, M929 |
| Tm3 | Mixed frame clocks (12, 24, 30 fps steps in one moment) | One clock per moment: 12 fps for drawn items under a 24 fps camera, or 2-frame holds across everything | M934, M947-M949, M967-M969 |
| Tm4 | Every hold the same length | Reading hold 0.5-1.2 s; payoff hold 0.8-1.0 s; single number 0.5-1.2 s; a designed breath 0.6-1.5 s before a payoff; nothing else holds | M939, M945, M946 |
| Tm5 | Silence after a click or send | 3 empty frames, then the next element sweeps in along the same vector | M916, M919 |

---

## Part 1b. Works when: the conditions behind the "tells"

Taste is conditional. Nearly everything above that generic AI films overuse was also used well somewhere, under a condition. The default is the left column's reading; the right column says when it is right (judgment.md has the full argument). Where a row says "never", there is no condition.

| Usually a tell | Works when |
|---|---|
| Typewriter text with a caret | The product *is* something you type into and the typing is inside its own input field, or the caret becomes something (a divider, the logo's letter, the UI). Never a film headline (type.md section 0.4), never as the reveal style of every line |
| Centred still end card | It follows sustained motion, echoes the opening, and the logo arrived by cause rather than by fade; held 0.6-1.4 s |
| Soft gradient / glow orb | It is the brand's own material, a named object with a job, or one light source that changes with the mood; never wallpaper under every scene |
| Serif in a sans film | It is the brand's own heading face (then use it everywhere in that role), or a deliberate second voice used rarely and large, or it quotes a partner's real typography; never a lone italic accent word |
| Dissolve / blur transition; "almost nothing fades" | The blur copies a real gesture (focus pull, scroll, whip) with a direction; the dissolve *is* the meaning (privacy, forgetting); the brand voice is calm and reassuring; a single object fades (one headline line, the last phrase). Never as the join between every scene |
| Hard colour flips | The colour change is the story beat and one element carries across the cut; the grounds are surfaces, not swatches (N4) |
| Slide grammar (centred line, flat field, cuts) | It is paced to a voice at speech rate, the type never moves position, and a second visual voice adds wit (a cursor, an object). Never as a page: no label, counter, sub-line or kicker |
| Mostly empty frame, tiny text | There is exactly one subject, something leads the eye (a cursor, a voice, eyes), the emptiness does a job (a breath before a payoff, isolation after a matched cut), it lasts under about 1.5 s, and it is not at phone size |
| A number counting up | The number is the real offer, its size is the point, and it is tied to the control that causes it (type.md section 8); a proof-texture number appears whole, with no count-up |
| Ending in motion (and "never a calm end") | Default for energetic brands. About 22 of 51 human films end calmly: a quiet brand, after sustained motion, with the mark already arrived |
| Template moves | Deliberate quotation (satire), where bland visuals against loaded copy is the joke |
| Low frame rate, no blur | Used consistently as a chosen texture (an on-twos film) |
| Monospace headline | It is doing a job (reads like a bill or a log) and gives way to the brand font when the product arrives |
| A giant cropped word or a giant first word | The idea wants that word to be huge, it arrives once with a cause (a camera pan across it, a surface), and scale is not spent again; not as an opening in every film |
| A dot that becomes the logo; a lockup built from the motif; a transformation chain | It *is* this brand's idea (its own mark really is that shape) and each link is true; otherwise the logo arrives by cause |
| A held frame ("no dead frame") | A designed breath of 0.6-1.5 s with a stated reason, immediately before a payoff or after a matched cut, with one living thing on it |
| A carrier object | The film shape is a chain of handoffs; it moves, scales or changes role at every seam |
| 3D / tilted flat UI | The idea is physical (an object that has mass, catches light, or that the brand makes), or a cropped held-pose device; never a tilted card as "depth" |
| Page chrome (labels, counters, timecodes, headers, footers, kickers) | **Never.** There is no condition (gate G5) |

---

## Part 2. Frame-review checklist: look honestly, then run the gates

### How to see (do this first, before any checklist)

A self-ticked checklist is exactly what once certified a black film, so Part 2 starts with plain looking, in this order:

1. **Is there actually a film in this file?** (G0.) Non-blank, the picture moves, the length is what you planned, audio is present if planned. The script prints the numbers; read them.
2. **Is there one frame worth a screenshot?** If you cannot point to it, the hero moment (director.md section 4 item 9) is missing.
3. **Describe every sheet frame in one sentence.** For each frame of `look/sheet.jpg`: what is on screen, what is the hero, and would it pass as a slide or a web page? Write the sentences down (they go in NOTE.md). A frame you cannot describe in one sentence has no hero; a sentence that starts "a card on a flat colour" is a deck frame.
4. **Four looks at the same footage.**
   - *Thumbnail:* the sheet at thumbnail size. Can you read the claim? Does anything read at all?
   - *Cover:* cover the logo (is it another brand's film?), then cover the text (does each frame still show a picture?).
   - *Mid-change:* `mid.jpg` and `strips.jpg`, the frames two before every cut and mid-transition. Two half-states blended? A blank frame? A beat that settled before the cut?
   - *Real speed:* watch it once at speed (or step through a beat in real time). Reading time, the hold before the payoff, where the film breathes and where it drags.
5. **Fix in this order:** anything untrue or broken; the idea and what the viewer must understand; the connections between beats; hierarchy and scale; timing; surface and finish; sound polish. Do not tune easing curves while the idea is unclear.
6. **Never certify your own film as good.** NOTE.md lists what you checked and quotes the script numbers; it does not say "verified".

### 0. Gates G0-G5 (run first; each is a pass/fail, a FAIL is fixed, never JUSTIFIED away)

Each gate names what computes it: `look.py` prints G0, G2 and G3 in its GATES block (also `look/gates.json`; `--strict` exits 3 on any FAIL); `lint.mjs` prints G5; G1 and G4 have no script, so judge them on the sheet and stills and say so in NOTE.md; never estimate a number. Same table in SKILL.md and `tools.md` (flags there).

| Gate | Pass when | Computed by | Where to look / fix |
|---|---|---|---|
| **G0** Render exists | The file is non-blank, the picture moves, its length matches the plan, audio is present when planned (and the score covers the whole cut: no silent tail) | `look.py --expect S --expect-audio` (GATES block + audio audit) | If it fails there is no film to review: fix the render first |
| **G1** Proof readable | The one readable UI object has text >= 0.04 H and the fragment fills >= 0.55 W (or is deliberately cropped by the frame edge), lit and sitting in a world, magnified by the camera. A small card (~0.3 W, text ~0.03 H) floating in an empty ground FAILS unless it is a deliberate wide establishing shot under 1 s before a push-in | By eye on `look/sheet.jpg` and the stills, with your own numbers (measure the card width and the height of the smallest line you need); no script computes it | The proof beat's stills at thumbnail size: can you read the text? Fix: push in with the camera, crop to the frame edge, or cut the text. Never answer "it is brand-true to the capture" |
| **G2** No empty frame | Every frame has content; the only allowed blank is <= 3 frames inside a dive or zoom-through | `look.py` (empty-frame check) | `mid.jpg`, `strips.jpg`, stills at cut-3..cut+3 and after every dive: ~0.2 s of plain ground between a dive and the next scene FAILS. Fix: put the next scene's first object on screen before the dive ends; overlap entrance and exit by ~2 f |
| **G3** End card short | End hold (the picture unchanged at the end, lockup landed -> last frame) <= 1.4 s, i.e. a resolved hold of 0.6-1.4 s (under 0.6 s is a NOTE: it ends mid-motion, fine when intended); CTA beat <= 25 % of the film | `look.py` (G3 line: end hold against `--hold-warn 1.4`; final shot = last cut to end, as the CTA share) | Cut the hold; if the film is too short add a proof beat, never logo time. A slow contraction does not make a long hold acceptable |
| **G4** One hero per frame | Two panels in one frame only if one is >= 2x the other's area or the camera moves between them; otherwise one object per frame | By eye on the sheet (count the panels in every proof frame and compare areas); no script computes it | Cut or move the camera between the objects; shrink the second to a supporting texture |
| **G5** No page chrome | No corner or edge labels (C1), tracked-caps labels (C2), "0N /" counters (C3), timecodes/metadata (C4), header/footer bars (C6), kicker above a headline (C7), left-aligned headline block at x < 0.2 with right-side media (D1), progress bars (P1), letter-typed headlines (T1), vibe-coded UI cards (V1-V5); C5, V3 and V4 are warnings (layout.md section 0) | `lint.mjs <index.html>` (`GATE G5: FAIL` = exit 1; text inside UI surfaces is exempt from the chrome rules) | The report lists each hit with time and selector. Delete the element; never "justify" it. Also check the outer 12% band of every sheet frame by eye: the lint cannot see text baked into images or canvas |

Inputs for the rest of this part: (a) `look/sheet.jpg` (16 evenly spaced frames with timecodes; `--frames` for more), (b) `look/mid.jpg` (the frame 2 f before each detected cut, max 12) plus frame 0 and the last frame; for cut-1, cut and cut+1 render stills at the times in `look/cuts.txt` with `render.mjs --still`, (c) `look/still.txt` (stretches of at least `--freeze-min` s, default 0.6 s = 18 f, where the picture does not change), (d) the composition source for grep, (e) the `look.py` motion and audio notes. Thresholds are working tolerances taken from the numbers in the other files (practice where not cited), for 30 fps; scale by fps/30 otherwise.

### 0b. Notice-it checks on the picture (questions, not gates; answer each in a sentence)

| # | Question | Pass when | Where to look | Fix |
|---|---|---|---|---|
| W1 | Is it a slide? | With the text covered every frame still shows a picture; at most 3 flat grounds in the film; every shot over 1 s has a surface from the capture or a built world | Cover-the-text pass over `look/sheet.jpg` | Rebuild the shot from the brand's media or product screen, not a card on a swatch (world.md) |
| W2 | Is the ground made of something? | Each act's ground names its source (capture file, material, lit surface) and has light or texture unless the brand is genuinely flat | Storyboard header vs the sheet | Add the surface; flat colour only for a flood or dive under 1 s |
| W3 | Does the proof have identity? | The UI shows a real icon, sender, time and sentence from the capture; no generic card, no invented names or numbers | Proof stills vs `brand/screens/` | Rebuild from the real screen (brand.md section 3) |
| W4 | Is the capture used? | Photos, screens and the signature graphic in `brand/media` and `brand/screens` appear in the film (all unused is a FAIL of the capture) | Grep `index.html` for the file names | Use them as grounds and proof |
| W5 | Could this be another brand's film? | Swap the logo and colours: the film stops working | One sentence in NOTE.md | Return to idea.md; the idea came from the category |
| W6 | Where is the screenshot-worthy frame? | One frame is named, and it is the hardest-worked one | The hero moment in the storyboard vs the sheet | Spend the ambition there (world.md) |
| W7 | Decided or reached for? | Each item of Part 0 is either absent or justified in one sentence for this brand | The twelve reaches | Remove what you cannot justify |
| W8 | Is emptiness doing a job? | Any frame that is mostly empty is a breath before a payoff or isolation after a matched cut, under ~1.5 s | Frames flagged by `look.py` | Fill the world or cut the stretch |
| W9 | Does the film breathe? | `look.py`'s motion note: mean luma motion near the human band (median 6.8, IQR 4.4-9.8); if above ~10, is there a breath anywhere? if below ~3, does the film exist? | `look.py` motion note | A question, not a gate: answer it in NOTE.md |

### A. Cuts and transitions

| # | Check | Pass when | Where to look | Fix |
|---|---|---|---|---|
| A1 | Any opacity crossfade between scenes? | No frame shows two scenes blended. Allowed: one 1-frame 50% double exposure per film; a 4-frame flat-grey dip that carries an action; a feathered wipe (>= 0.3 of the axis) in the next ground | Contact sheet, every cut-1 and cut frame; grep source for scene-level `opacity` tweens | Replace with a hard cut on a frame where something is moving; add a carried object (A4) |
| A2 | Does each cut land mid-motion? | At cut-2 vs cut-1, at least one major object moves >= 0.01 W (or scales >= 3%, or is blurred) | The pre-cut frames side by side | Shorten the hold before the cut; start the exit acceleration 4-6 f earlier; add a lean-out (drift 2x in the last 2 f) |
| A3 | Does the first frame after a cut already move? | Frame cut and cut+1 differ by >= 0.02 W of displacement or are blurred | First two frames after each cut | Start the next scene's object 60-100 px into its travel; blur on frame 0-1 only if the film uses smear |
| A4 | Does beat N's last frame share an object or pose with beat N+1's first? | At least one of: an object within 0.03 of the same position, the same ground colour, the same text string, the same cursor | Last frame of N next to first frame of N+1 | Carry a caret, headline, card, dot or colour across; or relocate N+1's layout to the end layout of N |
| A5 | Any white flash or black dip between scenes? | No frame is flat white/black unless it is the CTA slam or a deliberate 1-frame black before a build | Contact sheet; luminance of cut frames | Replace with a growing object, a wipe, or a plateau sequence |
| A6 | Dead air at a cut | <= 3 empty frames (M916 uses 3); 0 when the scenes are matched | Frames cut-3..cut+3 | Overlap the entrance with the exit by ~2 f |
| A7 | Ground changes by fade? | Ground colour changes by one continuous colour track timed to something leaving (0.5-0.7 s) or by a hard plateau | Contact sheet colour drift | Re-time the ramp to the leaving object, or step it |

### B. Motion and stillness

| # | Check | Pass when | Where to look | Fix |
|---|---|---|---|---|
| B1 | Any frame where nothing moves for > 0.6 s (18 f) outside a payoff hold or a designed breath? | The still-stretch report shows no run > 18 f except a designed breath (0.6-1.5 s, stated reason, before a payoff, with one living thing on it); payoff holds (readable list, number) <= 1.0 s (hero 1.2 s); the resolved end card <= 1.4 s (gate G3) and has something alive | Still-stretch report | Add drift (1.1-1.5 px/f along one axis), a slow shrink (0.82 per 0.6 s), a scrubber/caret/shimmer, a ground drift; or cut the hold |
| B2 | Overshoot used more than once? | At most one visible spring per film (about +4-6%), at the payoff; elsewhere only small late `popOver` leans (motion.md R1.10) | grep source for `back`, `elastic`, `spring`, `overshoot`; watch scale curves | Replace others with a plain ease-out; keep the best one |
| B3 | Does every entrance decelerate and every exit accelerate? | Entrances do 60-72% of travel in the first 4-5 f; exits speed up over 6-10 f | Three consecutive frames of one entrance and one exit | Swap ease curves per role (M1; motion.md section 2.1); never reuse one global ease |
| B4 | Is the whole piece one easing family? | At least four distinct curve roles are present (entrance, exit, counter, drift, stepped) | grep the ease names | Re-assign per role; counters stepped per frame, typing stepped, drift `cruise` |
| B5 | Do all staggers use uniform gaps? | Gaps vary (e.g. 3,2,2,2,2,2) and the largest gap is before the key word | Onset list from the source | Hand-author the gap list; lengthen the gap before the stinger by 3-4 f |
| B6 | Blur/smear grammar consistent? | Either no smear anywhere or smear on entering/leaving frames 0-1 everywhere (not mixed by scene) | Contact sheet for blurred frames | Remove smear from the minority scenes or add it to all |
| B7 | More than one clock? | One step rate per moment (all stepped on 2s, or all smooth); drawn items may be 12 fps under a 24 fps camera by design | Consecutive-frame diff in drawn vs camera layers | Align the step rates |

### C. Type

| # | Check | Pass when | Where to look | Fix |
|---|---|---|---|---|
| C1 | Any bold weight outside the wordmark? | Computed weight <= 550 for body/headline; <= 650 on one headline word at most; wordmark <= 600 | grep `font-weight`; zoom on stroke thickness | Set to 400-550 and use scale/colour for hierarchy |
| C2 | Is headline type letter-typed (with any narrative reason)? | Headline words appear whole across consecutive frames; letters appear one at a time only inside the product's own input field. A justified exception is still a fail | 4-6 consecutive frames of each headline entrance | Replace with whole-word entrances 2-5 f apart; keep typing for the prompt field only |
| C3 | Any headline entrance by opacity fade alone? | Entrances use offset + blur clearing in 4-8 f, or a 1-frame hard cut | grep `opacity` on text; consecutive frames of one entrance | Add 0.03-0.24 H offset and 3-6 px blur; drop the opacity ramp |
| C4 | Is headline type 7% H or larger (UI prompt >= 4%, annotation >= 1.3%)? | Each headline >= 7% H (supporting phrase >= 5%); hero figures 22-29% H (thesis word 33%); UI text that must be read >= 4% H | Contact sheet at thumbnail size: can you read it? | Raise the size or crop the UI (ui-demo 1.1) |
| C5 | Word replacement re-centres? | Surviving words do not move when others leave | Frames around a phrase swap | Stop re-centring; vanish leading words 1 f apart |
| C6 | Is any word tracked at default 0? | Display tracking -1.5% to -5% em | grep `letter-spacing` | Tighten |
| C7 | Black text everywhere? | Charcoal for statements; pure black only on hero figure or wordmark | Colour sample on type | Re-ink |
| C8 | Does a key word do something? | The one or two words that matter act out their meaning (type.md section 0.1) and the copy sounds like the brand, with none of the copy tells (type.md section 0.3) | Read every line out loud; the sheet | Rewrite the line or give the word an action |

### D. Colour

| # | Check | Pass when | Where to look | Fix |
|---|---|---|---|---|
| D1 | More than one accent meaning? | At most one hue for "arriving/machine acting" plus at most one signal (green = done); no object carries both | Contact sheet: list every non-neutral hue and its job | Collapse to one hue; re-assign or remove the rest |
| D2 | Do tints persist on text? | Arrival tints decay to ink within 1-6 f at 24 fps / 6 f at 30 / 0.28 s at 60 | Frames 6-10 after a word lands | Tween the tint to ink |
| D3 | Glows, particles, gradient cards, stock shadows? | None except a halo at an event (peak ~35 px blur, decays within 0.3 s) and a faint (<= 12%) card shadow | Contact sheet | Flatten; keep one halo per event |
| D4 | Does dark/light change by fade or flash? | Hard cut at an act boundary, a growing object, or hard plateaus | Cut frames | Replace |

### E. Camera, density, UI

| # | Check | Pass when | Where to look | Fix |
|---|---|---|---|---|
| E1 | UI shown full-window with chrome? | No title bar, URL, traffic lights or bezel; the largest UI object occupies <= 0.76 W (and the readable one >= 0.55 W, gate G1); text in it >= 4% H or deliberately texture | Contact sheet; grep for window chrome elements | Crop to one object at 1.4-4.4x; hide the chrome; reveal by pull-back |
| E2 | More than 3 elements competing for attention? | <= 3 focal groups per frame (type counts as one; UI card as one; cursor as one); the rest are texture/defocused | Every thumbnail: count focal groups | Defocus (4-11 px), stagger, or delete one |
| E3 | Camera moved as a single group? | UI parts never zoom independently | Source: how many transforms scale; frames during a zoom | Reparent everything to one camera group |
| E4 | Backdrop UI blur | Backdrop blur <= 11 px behind a headline; headline sharp | Frames during rack focus | Reduce blur; darken ~0.1 instead |
| E5 | Frame 0 populated? | Frame 0 already contains the hook object or is moving | Frame 0 | Start in motion; remove blank intros |
| E6 | Static camera? | The camera or UI plane drifts on every non-payoff frame | Still-stretch report | Add a slow 0.5-1.5% scale creep |

### F. Cursor and click

| # | Check | Pass when | Where to look | Fix |
|---|---|---|---|---|
| F1 | Cursor clicks with a ripple? | No ring or circle expanding from the cursor (unless the film's single declared ring grammar, <= 14 f); target squashes 0.63-0.81 one frame after the cursor minimum (0.71-0.9) | The 8 frames around each press | Delete the ring; add target squash, hard colour step, bar dip, or sheen |
| F2 | Cursor entry | Enters oversized (1.5-5x) and scales about the tip; ~60% of travel in frame 1; 0.5-0.9 s total | First 6 frames of each entry | Rebuild entry curve |
| F3 | Path straight or constant speed? | Path curves with a heading change; speed varies (asymptotic decay, 2-frame steps) | Overlay 5 frames of tip positions | Add a bezier, rotate heading, decay steps x0.72 |
| F4 | Arrival and press on the same frame? | A park of 2-15 f precedes the press; any camera zoom has finished | Frames before the press | Insert a park; finish the zoom |
| F5 | Cursor family inconsistent? | One cursor family; arrow-only or pose-swap, not both | Contact sheet | Pick one |
| F6 | Cursor on the UI layer? | Cursor on its own top layer; scale decoupled from the UI zoom | Source structure | Move layer |
| F7 | Typing metronomic or blinking caret while typing? | Pauses after spaces; skipped intermediate states; solid caret during typing; rate matched to the task (21-24 chars/s readable, ~85 chars/s burst) | 10 consecutive frames of typing; source for `setInterval`-like regular steps | Author the cadence by hand; make the caret solid |

### Cn. Counters and numbers

| # | Check | Pass when | Where to look | Fix |
|---|---|---|---|---|
| Cn1 | Count-up eased? | One value per frame, step sizes shrinking toward the end, values skipped, product fields end un-round, claims end round; no linear tween between integers | 8 consecutive frames of the number | Replace with a hand list of 15-23 values |
| Cn2 | Number static at the end? | Hold <= 1.2 s (single number 0.5-1.2 s) then the number dissolves/whips | Still-stretch report | Shorten or add edge-defocus |

### H. Logos and endings

| # | Check | Pass when | Where to look | Fix |
|---|---|---|---|---|
| H1 | Logo fades in or grows from zero? | First visible logo frame is full opacity and either >= 1.5x its rest size shrinking, or built from parts; no scale from 0, no opacity ramp | First 6 frames of the logo | Rebuild as shrink-in, stem build, or a hard cut to a slam |
| H2 | Ending fades to black? | Last frame has content, not black, and is still moving; the last 6 f accelerate | Last 10 frames; luminance trace | Remove the fade; add an accelerating contraction |
| H3 | Final hold frozen or long? | Anything held > 0.6 s has a living element; the resolved end hold is <= 1.4 s (gate G3) | Still-stretch report, `look.py` end hold | Cut the hold; add sway, shimmer, drift |
| H4 | Is the click shown resolving? | Film ends at maximum compression or before the release | Last 10 frames | Trim; cut at the biggest step |
| H5 | Tagline under the logo? | No tagline unless it is the sentence the film is about | Last frame | Remove |

### I. Rhythm

| # | Check | Pass when | Where to look | Fix |
|---|---|---|---|---|
| I1 | Equal beat lengths? | Beat lengths vary; the last one lingers | Contact sheet cut times | Shorten the middle; extend the last |
| I2 | Reading time too short? | A phrase of ~20 characters is on screen >= 1.2 s in total (assembly plus a hold of at least 0.45 s); a 2-word phrase >= 0.5 s | Frame counts between assembly and exit | Extend the hold or cut the copy |
| I3 | Too many events per second? | A new element every >= 0.3 s on average; a major event at most every ~0.8 s | Onset list | Remove events or space them |

### J. Sound

| # | Check | Pass when | Where to look | Fix |
|---|---|---|---|---|
| J1 | Does the score cover the whole cut? | `look.py` audio audit shows no silent tail; the music resolves on the last grid unit | Audio audit (integrated LUFS, true peak, silent tail, hit count) | Re-fit the score to the final length (`voice.py music-fit --duration`) |
| J2 | Is the first big sound or silence tied to something visible? | One named visible event (a click, a lift, the name) | Storyboard sound column vs the frame | Move the sound to the event, or the event to the sound |
| J3 | Is there a hit on every cut? | One to three hand-picked hits; sections shaped around the edit; the music pulled down while the viewer reads and cleared before the biggest move | Audio audit hit list vs the cuts | Remove hits; shape sections (sound-sync.md section 6a) |

---

## Part 3. The six fixes that matter most

The six gates (Part 2, section 0) come first: the render exists, the proof is big enough to read, no empty frame, end card 0.6-1.4 s and CTA <= 25 %, one object per frame, no page chrome. Then, ordered by judged impact on the feel (practice, not measured), do these in order.

**0. Remove the page.** No chrome, no counters, no left headline block, no kicker, no flat swatch as the picture, no pinned dock, no stat slide, no footer ending. This is what the user rejected hardest and it is not in the motion data; the corpus films have none of it (see Never ship). Run `scripts/lint.mjs` (gate G5), then look at the outer 12% of every sheet frame by eye.

**1. Replace every fade and crossfade with a hard cut on a moving frame, with a carried object, unless a Part 1b condition holds.** Every film in the study cuts hard (fades appear only on single objects: the last phrase to black, one line of a headline; calm brands and meaningful dissolves are the exceptions). Make the last frame of beat N and the first of beat N+1 share a position, a string, a ground, a caret or a card, and make both frames mid-motion (object displaced, scaled, or blurred). Check A1-A4. (M914-M974)

**2. Give each role its own curve, and stop overshooting.** One global ease is the loudest AI signature. Entrances do 60-72% of travel in the first 4-5 f then a 0.4-0.6 s tail; exits accelerate over 6-13 f (`accelExit`); counters step per frame; typing is stepped; drift is linear (`cruise`); one visible spring per film (+4-6%). Camera moves are a one-frame snap plus a tail, not one tween. Check B2-B4, E3. (M913, M914, M929, M920, M948)

**3. Kill every dead frame, and end in motion or on a designed stillness.** A hold is only allowed after a payoff and only 0.5-1.0 s (the resolved end card 0.6-1.4 s, gate G3), or as a designed breath of 0.6-1.5 s with a stated reason; everywhere else add drift, shrink, shimmer, scrubber creep. The film never fades to black by default: the last 0.2 s accelerates (or a calm brand settles by Part 1b) and the last frame is visible. Check B1, H2, H3, E6. (M913, M916, M932, M936, M944)

**4. Make type behave like a director set it.** Words arrive whole on the speech rhythm (3-5 f gaps, a longer gap before the stinger), from an offset with blur clearing, not by opacity and not letter by letter; the brand's own face at regular weight (400-550) with tight tracking; hierarchy by scale (7-11% H headlines, 22-29% H figures) not bold; the key word acts out its meaning; survivors never re-centre; highlights are hard-cut boxes or a hand-drawn loop. Check C1-C8, A5. (M921, M929, M930, M936, M964, M967)

**5. Spend colour and effects once, and show UI as a fragment with identity and a believable pointer.** One hue for "arriving/acting", one signal for "done", no glow as wallpaper; UI cropped to one object under one camera group, built from the capture's real screen, backdrop blur 4-11 px, a custom oversized cursor that parks then presses, the target squashes 0.63-0.81 one frame later, no ripple. Check D1-D3, E1-E2, F1-F7, W3. (M913, M914, M919, M931, M956, M959)


---

## FILE: references/sound-sync.md

# Sound and sync: script, voice, music, SFX

See also: director.md (film header, storyboard frames, world per act), judgment.md (sound with an arc), type.md (word cadence; section 0.3 copy voice and tells), transitions.md (cut cadence, wipes that lead the voice), close.md (name on the voice), slop.md (sound patterns, Part 2 audio gate), tools.md (`look.py` audio audit, `voice.py`, `mix.py`).

Order of work: write the script, generate the voice, read the word timings, derive beat frames from them, build the picture to those frames, add SFX on picture events, then music, then mix. Picture follows voice; it does not chase it afterwards. This file covers how the reference films sync, how to write a VO script that fits beats, text lead, when not to use voice, SFX choices, and fallbacks when no ElevenLabs key exists.

**Honesty note.** The reference clips' audio was mostly not analysed in the study (the breakdowns say so: voice lines "not verified", "not subtitled"; sync of cuts to voice unverified for M913-M920). What is solid is picture: onset times, cut times, cadences, and the few voice windows the breakdowns recorded (M926, M939, M945, M946, M967, M968). Everything about SFX gain, music tempo, and mixing is marked **practice, not from the corpus**.

Rules are written WHEN situation, DO decision with numbers, *because* what it buys. Time in frames at 30 fps with seconds in brackets; evidence in brackets (M###).

Scripts (the skill's own; arguments differ, run `--help`): `scripts/voice.py` (ElevenLabs TTS with word timestamps to `vo.words.json`, SFX, music; exit code 3 when no key; also a local `vo-local` fallback with estimated timings), `scripts/sync.mjs` (words.json to a frame table / `beats.json`), `scripts/mix.py` (VO + music + SFX, ducking, -14 LUFS), `scripts/render.mjs` (writes `<out>.events.json` from `window.__events`), `scripts/look.py` (inspects the final). Tool changes and their numbers are in section 4a.

---

## 1. How the reference films sync

| Pattern | What the picture does | Evidence |
|---|---|---|
| **Word pops land on spoken words** | Each on-screen word or row appears on the frame of its spoken word (rows at 0.07, 0.83, 1.74, 2.74 s on the four spoken words; three consecutive headline words at 3.70 / 4.27 / 4.50 s) | M925, M927, M964, M967 |
| **Text slightly ahead of voice** | Pop at 0.07 s while voice starts 0.13 s (2 f lead); a wordmark finishes revealing 0.16 s (5 f) before it is spoken; a wipe leads its voice line by 0.16 s | M967, M926, M939 |
| **VO sentence runs across cuts** | One spoken sentence passes over several beats; each beat's text carries only the next fragment; the cut falls mid-sentence | M936-M938, M926 (orbit, ring, question, name over one sentence), M939, M945 to M946 |
| **On-screen text is not the transcript** | Spoken line and on-screen claim differ; speech is never captioned | M913, M919, M939 (not captioned), M946 (no subtitles), M964 (spoken sentence differs from the claim) |
| **Cut intervals on a music grid** | Four consecutive cuts exactly 10 f (0.333 s) apart, then one 8 f cut; constant cadence | M962 |
| **Constant cadence of repeated events** | Service swaps every 11 f (0.34-0.37 s, "a steady drum"); checklist ticks 22/22/24 f at 25 fps; strobe plates 4 f at 60 fps; card reel swaps on a 4/2-frame syncopation; menu scroll every 0.77-0.93 s | M955, M913, M948, M967, M963 |
| **Clicks and cuts as hits** | Single-frame events carry the beat: a drop (1 f), a click (1 f flash), a ring pop (1 f at 3x), a name slam, a hard cut at peak velocity | M931, M959, M926, M932, M929, M924 |
| **Music-only kinetic type** | Words hard-cut 3-4 f apart (6-7 f at 60 fps) and hold 0.9 s; no voice | M921-M924 (music only), M962 |
| **Text beats shaped like speech** | Pop cadences that slow toward the end of a phrase (4 then 6 f; 8-9 f at 24 fps; 5, 8, 8 f) | M967, M964, M929 |

Three film modes follow from this:

| Mode | Use when | Picture timing source | Examples |
|---|---|---|---|
| **Voice-led** | explainer, product story, claims that need grammar | the word timings from the VO | M925-M929, M936-M940, M945-M946, M964, M967-M968 |
| **Music-led kinetic** | type and motion are the message; under about 15 s; brand sting | a beat grid (frames) | M921-M924, M962-M963, M973 |
| **Hybrid** | short vocal or one VO line over a music bed | grid for cuts, word times for the one line | M914 (music with a short vocal 1.0-2.4 s) |

**WHEN** choosing a mode **DO** decide it with the film header (director.md section 7) **because** voice-led films cut on words and music-led films cut on a grid, and a film that tries to do both cuts to nothing.

---

## 2. When NOT to use VO

**WHEN** the words on screen are the whole message and the film is short (about 15 s or less), **or** the film is a brand sting or ident, **DO** skip voice: build kinetic type to music and an SFX layer (M921-M924, M962, M973) **because** type that is read at 3-4 f per word already has speech rhythm, and a voice duplicating it adds nothing.

**WHEN** the proof beats are mostly UI typing, clicking, and dragging **DO** keep those beats under music and SFX, with VO only on hook, turn and cta lines **because** typing and clicking are the sound of the proof, and speech over them splits attention (*practice, not from the corpus*; M913-M919 keep speech uncaptioned and short).

**WHEN** the audience will watch muted (social) **DO** put the claim on screen as type and treat VO as optional (*practice, not from the corpus*). The corpus keeps speech uncaptioned, so the on-screen text must work alone.

---

## 3. Writing the VO script

**WHEN** writing the script **DO** write it before any picture, one line per beat or sentence in a plain text file (`voice.py vo --script script.txt`: line breaks become `lines.json` entries) **because** the voice sets the beat lengths.

**WHEN** counting words **DO** budget by speaking rate:

| Content | Words per second | Corpus check |
|---|---|---|
| Content line, explainer | 2.2-3.4 (about 9-14 f per word) | 11 words in 3.28 s = 3.4; 5 words in 2.32 s = 2.2 (M939) |
| Hook or claim line with stage business | 1.5-2.5 | 6 words in 3.7 s = 1.6 (M967; inferred from the voice window, includes a picture gap) |
| Sign-off line | 1.2-1.7 | 6 words in 3.84 s = 1.6 (M946); 2 words in 1.73 s = 1.15 (M968) |

Use 2.5-3 words per second for content lines as the working default and 1.2-1.7 for sign-offs.

**Word budget per beat** (usable time = beat length minus about 0.5 s lead-in minus 0.3 s tail, times 2.5-3 w/s):

| Beat (length) | Words | Notes |
|---|---|---|
| hook, 4-5 s (120-150 f) | 4-10 | One sentence that may finish in the next beat |
| turn, 4-5 s | 6-12 | Ends so the brand name is spoken on or just after the reveal (M926: wordmark complete 0.16 s before it is spoken) |
| proof, 4-7 s | 0-14 | A proof may be silent or carry one line; do not narrate each click |
| cta, 3-6 s | 3-8 | The offer and the name; leave a gap for the lingering mark (M946: line 2.33-6.17 s across the whole resolve and hold) |
| film total | about 28-38 words at 15 s, 60-80 at 30 s | *practice, not from the corpus* |

**WHEN** writing lines **DO** write them the way the brand speaks (brand.md section 0.5, voice row), avoid the copy tells in type.md section 0.3 ("Not just X. It's Y.", one-word triplets, "Meet X", "seamless"), and cut half; the on-screen words and the spoken words should differ, so neither is a caption of the other. Keep them short spoken sentences with one idea, verbs first, no more than 14 words, no parentheses, numbers spelled the way they are said, and the brand name exactly once near the turn **because** short lines survive a cut mid-sentence (M936-M938) and give sync points.

**WHEN** splitting the sentence across beats **DO** cut at a clause boundary or mid-clause so that the voice carries across the seam, and mark the word that sits on the cut in the storyboard (director.md section 5) **because** a sentence running over a cut makes two beats play as one.

**WHEN** a number is said **DO** make the picture show it before the voice finishes saying it (M945 number on screen 0.03-1.53 s while the line runs) **because** the eye lands on the figure while the ear confirms.

Example script format (generic, 15 s):

```
Say it once. Watch it done.
(hook: 6 words, 2.4 s at 2.5 w/s)
No steps in between. Just the result.
(proof 1: 7 words)
(silent: typing and click under music)
Meet <name>. Start now.
(cta: 4 words, slower, 1.4 w/s)
```

---

## 4. Order of work with scripts

1. **Script** to `script.txt` (section 3).
2. **VO**: `python3 scripts/voice.py vo --script script.txt --out audio/vo.mp3` writes `audio/vo.mp3`, `audio/vo.words.json` (`[{"word","start","end","raw_start","raw_end"}]`; start/end are refined to the audible speech, raw_* is the API alignment) and `audio/vo.lines.json`. Exit code 3 means no key: go to section 9.
3. **Word timings to frames**: `node scripts/sync.mjs audio/vo.words.json --fps 30 --lead 2 --out beats.json` prints the frame table (word, start frame, end frame, onset frame = start minus `--lead`) and writes `beats.json` plus `beats.js` (`window.BEATS`, loadable from a `file://` page); it also adds `vo.lines.json` lines when that file sits next to the words file. By hand: `frame = round(start_seconds * fps)`.
4. **Beat frames**: set each beat's start and end from the timings: a beat starts a few frames before its first spoken word and ends at the cut chosen in the storyboard. Update the storyboard Frames column (director.md section 7).
5. **Picture** to those frames. Put every word pop, row, and big hit on a frame from the table (section 5), not on a round number.
6. **SFX on picture events**: list each frame-exact event (cursor press, hard cut, whip, logo hit, counter end), generate or choose the sound, place it by the event frame (section 7).
7. **Music** last: it must fit the cut grid and the voice (section 6).
8. **Mix**: `python3 scripts/mix.py --duration <s> --vo audio/vo.mp3@0 --music audio/music.mp3 --events events.json --duck --out audio/mix.wav` (VO + music + SFX, -14 LUFS). SFX go in either as repeatable `--sfx clip@time:gain_dB` or as `--events` JSON `[{"t":2.1,"sfx":"path","gain":-8}]` (your own SFX placement list, not render.mjs's `<out>.events.json`); `--vo` is `clip@start_seconds` and may be repeated (one per line clip, section 4a). `--duck` now means a fixed 9 dB, see 4a.
9. **Check**: scrub the render at each word-onset frame and each hit frame; fix by moving picture, not by retiming audio, unless the VO itself is wrong. Then `python3 scripts/look.py final.mp4` (cuts, end hold, loudness; 4a).

Frame table the picture is built from:

| Word | Start s | End s | Start f | End f | What lands on this word |
|---|---|---|---|---|---|
| (from `vo.words.json`) | | | `round(start*30)` | `round(end*30)` | pop, row, tint, cut |

---

## 4a. Tool behaviour and numbers (measured on a real 16 s film)

| Tool | What it does now | Why |
|---|---|---|
| `voice.py vo` | After generation, `silencedetect` (-40 dB, 0.08 s; 0.01 s at the file edges) snaps each word/line **start to the speech onset and end to the offset**, never outward. Real run: line 1 ended 1.591 -> 1.462, first word 0.000 -> 0.047, last line end 8.406 -> 8.103 (-303 ms). `raw_start`/`raw_end` keep the API times; `--no-refine` skips; `voice.py refine --vo f.mp3` redoes existing files. | The API alignment runs 50-300 ms past audible speech; a cut on it lands on silence. |
| `voice.py split --vo audio/vo.mp3 --lines audio/vo.lines.json --out audio/vo` | One `lineNN.wav` per line (speech + 30 ms pads, 8 ms fades) and `lines.index.json` `[{i (1-based = NN), text, clip, dur, lead, start, end}]`. `lead` = seconds from clip start to the first speech sample. | Each line can sit on its own beat frame instead of the one-take timing. |
| `sync.mjs words.json` | If `lines.index.json` sits beside it (or in `./vo`, `./lines`, or `--index`), prints a clip table: speech frame, onset frame, **place frame** (speech frame minus the clip lead) and the ready `--vo clip@seconds`. | Placing clips is then copying a column. |
| `mix.py --vo` | Repeatable: `--vo audio/vo/line01.wav@0.017 --vo audio/vo/line02.wav@1.786 ...`. To land line N's first sound on beat frame F use `@(F/30 - lead)`. | |
| `mix.py --duck` | Predictable duck from a gain envelope built from each VO clip's speech regions: music **-9 dB** (`--duck-db N`) while a line is spoken, 80 ms ramp-in that ends at the onset (`--duck-attack`), 300 ms ramp-out from the offset (`--duck-release`). The log prints measured music RMS in speech vs gaps. Real run: attenuation 9.0 dB in speech, 0.0 dB in gaps (independent re-measure 9.0 / 0.1). Gaps shorter than attack + release (about 0.4 s) recover only partly (5-7 dB at 0.2-0.35 s gaps); lower `--duck-release` for faster breathing. | The old sidechain went -12 to -28 dB and held after lines. |
| `voice.py sfx` / `sfx-norm --in files...` | Every SFX is trimmed of leading silence and **peak-normalised to -3 dBFS** (`--peak`), re-measured after the mp3 encode; peak and LUFS printed per file; `--keep-raw` keeps `x.raw.mp3`; `--no-normalize` skips. Before: click -22 dBFS, whoosh +0.3 dBFS; after: all -3.0. | Raw generations differ by 20 dB; mix gains then mean something. |
| `voice.py music` / `music-check --in f.mp3 [--ms N]` | Prints the **audible span** (RMS windows within 12 dB of the loud level) and a **WARNING with a ready-to-run fix** if leading silence > 0.5 s, trailing silence > 1 s or audible < 85 % of the request. The real 16 s file: audible 2.06-11.10 s (9.0 s, 56 %). | The API returns late-starting, early-ending files. |
| `voice.py music-fit --in music.mp3 --out fit.wav --duration S [--loop-bars] [--bpm N] [--xfade 0.2] [--tail 1.0]` | Trims the leading silence, loops the audible section with equal-power crossfades to **exactly S seconds** (48 kHz stereo wav), 1 s tail fade. `--loop-bars` estimates the tempo (real file: 119.8 BPM) and loops on whole bars (4 bars = 8.01 s from 2.06 s) so the beat grid holds; it assumes the audible start is a downbeat. | The music then fills the film and the cuts keep their grid. |
| `render.mjs` | If the page sets `window.__events = [{t, frame, type, label}]` (push to it from the same code that places each cut/show/hide/hit), it is written to `<out>.events.json` beside the mp4 (`<outDir>/events.json` in `--still` mode) and the path printed (the runtime's `Motion.film` already fills it: 56 events on the real film, 4 `cut` + 4 `show`). | One source of truth for cut times. |
| `look.py film.mp4 [--events f] [--hold-warn 1.4]` | Cuts: every event of type `cut`/`show`/`hide` (or containing `cut`) from `<film>.events.json` is authoritative; without events it combines scene score >= 0.3, scene >= 0.12 with a structural change, and an abrupt pixel spike with low luma correlation, merged within 3 frames (real film: scene 0.3 alone found 3 of 5 cuts, this finds all 5 plus one slam-in). Writes `mid.jpg` (2 f before each cut) and `strips.jpg` (cut-1 / cut / cut+1 per row). Reports the longest static-ish stretch, the final shot and the **end hold** (trailing frames with a diff below 0.35/255, so slow drift counts as held); **WARNING when the end hold exceeds `--hold-warn` (default 1.4 s)**. Real film: end hold 4.5 s. | A resolved end card that sits for seconds is dead air; the warning gives the trim command. |

Hold rule: after the last element resolves keep 0.6-1.4 s (gate G3), then end. If `look.py` warns (or its G3 line FAILs), shorten the film or keep the exit moving.

---

## 5. Text lead and word landing

**WHEN** a word, row, or tint is tied to a spoken word **DO** land it 0-2 frames before the word's start frame; use up to 5 frames (0.16 s) for a reveal that must be complete when spoken, such as a name or a wipe (M967 2 f lead; M926 5 f; M939 5 f) **because** the viewer reads the word as it is said; text that lands after the voice reads as late, and a pop 2 f early reads as simultaneous (the 2 f figure is the corpus value; the sync perception reason is *practice, not from the corpus*).

**WHEN** a word is typed or built from parts **DO** let the last part land at the word's start and fill the word's span with the build (M968: the first word typed at 0.07-0.27 s against a voice start at 0.20 s; the second word typed 1.67-1.87 s) **because** a build that outlasts the word breaks sync.

**WHEN** a scene transition happens **DO** start it 3-6 f (0.1-0.2 s) before the voice line ends and enter the next hero 3 f before the transition completes (M939 wipe leads voice by 0.16 s; hero starts 0.12 s before the wipe ends) **because** overlap removes dead time and the voice carries across the seam.

**WHEN** a line has an emphasis word **DO** give the word a longer gap before it (M921: build gaps of 6-7 f at 60 fps, then 10 f at 60 fps before the last word) or a slower build (M966: the last word typed glyph by glyph every 3 f) **because** the gap before the word is the emphasis.

**WHEN** voice and picture disagree **DO** treat the spoken word as the authority and move the picture **because** retimed TTS audio sounds wrong and picture moves are free.

---

## 6. Music and the cut grid

**WHEN** a film is music-led or hybrid **DO** choose one beat unit g in frames and put every cut, big hit and cut-through on multiples of g (the grid is a *cut* discipline, not a licence to put a sound on every cut: section 6a) (M962 g = 10 f at 30 fps; M955 g = 11 f; M913 g = 22-24 f at 25 fps; M948 strobe g = 4 f at 60 fps) **because** constant cadence reads as music even when the audio is simple.

**WHEN** picking a tempo **DO** choose one whose beat is a whole number of frames *(practice, not from the corpus)*:

| fps | 90 BPM | 100 BPM | 120 BPM | 150 BPM | 180 BPM |
|---|---|---|---|---|---|
| 30 | 20 f | 18 f | 15 f | 12 f | 10 f |
| 24 | 16 f | 14.4 f | 12 f | 9.6 f | 8 f |
| 25 | 16.7 f | 15 f | 12.5 f | 10 f | 8.3 f |

(30 fps: 120 BPM = 15 f exactly; 10 f is the M962 cadence, i.e. quarter notes at 180 BPM or eighth notes at 90 BPM.)

**WHEN** generating music **DO** pass the tempo, the length in milliseconds (plus an optional `--plan plan.json`) to `voice.py music --prompt ... --ms N --out audio/music.mp3` (use `--dry-run` first: it prints the request and spends nothing; read the audible-span line it prints afterwards and run `music-fit` when it warns, section 4a) and leave out `--vocals` unless the film is a sting **because** a vocal fights VO and the corpus uses vocal only in one hybrid piece (M914, 1.0-2.4 s).

**WHEN** a voice-led film also has music **DO** keep the music's cuts and the VO's words as separate grids that meet only at the payoff (the brand slam, the click) *(practice, not from the corpus)*.

**WHEN** the final beat is a lingering mark **DO** let the music resolve on the last grid unit before the end and keep SFX off the lingering part except a tail (M946's 3.66 s hold is a measured outlier, M920 1.0 s; your hold stays <= 1.4 s) *(practice, not from the corpus)*.

---

## 6a. Sound has an arc: phrase-level decisions

A bed at one level with a hit on every cut is the sound version of a slide. Pros shape sections and place a few sounds on purpose. Decide these per film, in the storyboard's sound column (director.md section 4 item 8).

**WHEN** the film has a first big sound (a hit, a music entrance, a swell) **DO** tie it to something visible, or tie the *silence* to it: the cursor clicks the headline and the music jumps 15-18 dB on the click; the room goes quiet as the object lifts **because** a sound the eye can account for reads as caused; a sound with no visible cause is wallpaper.

**WHEN** the viewer has to read (a claim, a number, a UI fragment) **DO** pull the music down 6-10 dB for the length of the read and bring it back after **because** speech, reading and a busy bed fight for the same attention.

**WHEN** a major move is coming (a transformation, the product reveal, the name) **DO** clear the sound first: drop the music 8-15 dB, or cut it out entirely, for 0.2-0.5 s before the move, and let the move bring it back **because** a gap is how the ear learns where the peak is (section 7 repeats this for the strongest single hit). A flat bed at one level for 40 s is a large part of why long holds drag.

**WHEN** you place hits **DO** sync at the phrase level: shape the sections, and land one to three hand-picked hits on the moments that matter (the click, the name, the turn). **Wall-to-wall hits are a tell**: a sound on every cut and every word makes the few that matter indistinguishable. Arrangement should change at the cuts that change the film (a new section at the turn), not run through them untouched; music that ignores the edit has lost to music that follows it in the user's own tests.

**WHEN** the story event *is* the climax (a real launch, a real result) **DO** consider no swell at all **because** a musical swell turns proof into an advert; "no swell" is sometimes the right swell.

**WHEN** the film is a short silent-autoplay social piece **DO** decide whether it is built to be watched muted; silence (or near silence with a few designed hits) is a valid choice, but decide it, never default to it. A silent draft still keeps the grid and records the intended score (section 9).

**WHEN** you set the score's length **DO** make it cover the **whole cut**: plan and fit the music to the *final* picture length (`voice.py music-fit --duration <s>`), and re-fit after any trim. A score planned for an earlier cut left a test film ending in about 3 s of digital silence; the silent tail reads as a mistake, and `look.py`'s audio audit flags it. The music should resolve on the last grid unit, with at most a short natural tail, not run out before the picture does.

Check list for the sound column (answer each in one line in NOTE.md): what is the first big sound or silence, and what visible event is it tied to? Where does the music drop for reading? Where is it cleared before the biggest move? How many hits are there (1-3 hand-picked is the target; a hit per cut is a FAIL by taste)? Does the score cover the whole cut? Is the beat a metronome on a printed BPM (a tell)?

---

## 7. SFX: what sound goes with which event

All entries below are **practice, not from the corpus**; the corpus fixes the *picture events*, not their sounds. Place each sound so its transient lands on the event frame (trim leading silence; pre-roll the file by 1-2 f if its attack is soft).

| Picture event (corpus) | SFX | Placement | Gain vs VO peak |
|---|---|---|---|
| Press / click (cursor squash 2-3 f; M914, M919, M959) | short dry click, one layer | on the press frame | -6 to -10 dB |
| Hard cut at max velocity (M924, M959, M946) | soft thud or tick with 0.15 s tail | on the cut frame | -8 to -12 dB |
| Whip pan / smear move (M916, M928, M931, M934) | airy whoosh, 0.3-0.5 s | starts 3-4 f before peak velocity so its peak meets the peak smear | -10 to -14 dB |
| Counter / roll one value per frame (M923, M936, M954, M958) | one soft riser across the roll, or a tick on every 3rd-4th value | span of the roll; end on the final frame | -16 to -20 dB for ticks |
| Typing (3.4 chars/frame bursts, M914, M919; 21-30 cps, M928, M931) | quiet keyboard texture for the whole span, or a tick per word; never one tick per character | span of the typing | -16 to -22 dB |
| Logo / name slam (M929, M932) | low hit plus 0.6-1.0 s tail | on the first big frame | -6 to -10 dB |
| One-frame state flips (ring pop M926, drop M931, toggle M933) | tiny pop | on that frame | -12 to -16 dB |
| Cascade of rows or switches (M933, M935) | sparse ticks, uneven, 2-3 of the 5-7 items | on the cascade's strongest items | -14 to -18 dB |
| Wipe / stair wipe (M939, M946) | filtered sweep | span of the wipe | -12 to -16 dB |
| Lingering mark (M946, M920) | nothing, or a soft shimmer | tail only | -18 dB or lower |

Choose 3-5 SFX kinds per film and reuse them **because** a film with fifteen distinct sounds sounds like a library demo; one click, one whoosh, one hit, one tick family is a system (same logic as the single accent).

**WHEN** generating SFX **DO** use `voice.py sfx --prompt "<sound>" --seconds 0.4 --out audio/sfx/<id>.mp3`, or `--batch sfx.json --out audio/sfx` for a list (`[{"id","prompt","seconds"}]`, existing files are skipped; each is peak-normalised to -3 dBFS, section 4a); name each file by the event it serves **because** the mix script and any later retiming must find the right sound for the right frame.

**WHEN** an event is the film's strongest frame **DO** thin the other sound around it: duck the music 6-10 dB for 0.2-0.3 s before the hit (8-15 dB when it precedes a whole transformation, section 6a) and let the hit be the loudest SFX *(practice, not from the corpus)* **because** a gap before a hit is how the ear learns where the peak is.

---

## 8. Mixing targets

All **practice, not from the corpus** except where the brief's tools set the target.

| Layer | Level / treatment |
|---|---|
| Overall | -14 LUFS integrated, -1 dBTP (set by `mix.py`; it also fades the music out over the last 1.0 s, with no fade-in) |
| VO | the loudest sustained layer; -16 to -12 dBFS peaks |
| Music under VO | `mix.py --duck` (9 dB, from the VO's speech regions, 80 ms in / 300 ms out); back to full in gaps longer than 0.4 s and at the end |
| Music with no VO | up to the target level |
| SFX | per the table in section 7, relative to the VO peak; none louder than the VO peak except the one strongest hit |
| Silence | leave 0.2-0.3 s of reduced sound before the strongest hit; silence is a valid choice (section 6a), never an accident |
| Coverage | the score covers the whole cut: no silent tail, no digital silence over the last seconds (`look.py` audio audit: integrated LUFS, true peak, silent tail, hit count; quote the numbers in NOTE.md) |

**WHEN** the mix is ready **DO** loudness-check the final file and scrub the render once at each hit frame, once at each word-onset frame **because** a sync fault is invisible in a continuous playback.

---

## 9. Fallbacks when ElevenLabs is absent

`voice.py` exits with code 3 when no key is found (`ELEVENLABS_API_KEY`, `./.env`, `~/.elevenlabs`, `~/.config/elevenlabs`). Do not stall: pick one fallback, say which in the report, and build the film so a real voice can drop in later.

| Fallback | How | Sync accuracy | When |
|---|---|---|---|
| **Silent draft** | Render with no audio. Build the beats from an *estimated* words.json (0.36-0.40 s per word at 2.5-2.8 w/s; add 0.2 s after commas and 0.4 s after full stops). Keep beats.json so a real VO and music slot in | picture only | no voice or music wanted, or fast iteration |
| **Local macOS voice** | `python3 scripts/voice.py vo-local --script script.txt --out audio/vo.aiff` uses `say`, writes a wav and **estimated** word timings (flagged `"est": true`) | word timings +/- 100-200 ms (*practice, not from the corpus*) | want audible pacing without a key |
| **Text-only rhythm** | Fixed word cadence: 3-4 f (0.10-0.13 s) for kinetic builds (M921, M936), 6-9 f for read-speed pops (M964 8-9 f at 24 fps; M929 5, 8, 8 f), a 15-30 f hold after the last word, one hard cut per 10-20 f on a grid | picture only | no audio at all, or music-led with no music file |

**WHEN** timings are estimated **DO** (a) lead text by 2-3 f, not 0-2, (b) cut on line boundaries, not mid-word, (c) put no frame-exact hit on a word you have not measured, (d) re-run `sync.mjs` when real timings arrive and move only the picture **because** an estimate drifts more over a long line than a short one.

**WHEN** no music is possible **DO** keep the cut grid anyway (section 6) and record the intended tempo in the report so music can be laid later without re-cutting *(practice, not from the corpus)*.

**WHEN** the user supplies their own music or voice **DO** use it, measure its BPM or word times, set g and the frame table from it, and leave generation out.

---

## Slop tells for this topic

| An AI default would | The designer does |
|---|---|
| Build the picture first, then lay voice over it and nudge | Script, VO, word timings, then picture on those frames |
| Caption every spoken word on screen | Speech uncaptioned; on-screen text carries the next fragment, a different one from the transcript (M939, M964) |
| Land words on round-number frames | Land them 0-2 f before the spoken word's frame, up to 5 f for a name or wipe |
| Narrate every click in the proof beats | Voice on hook, turn, cta; proofs run under SFX and music, or carry one line |
| Cut on arbitrary frames | One beat unit g (10-20 f), every cut and hit on a multiple of g |
| Tick once per typed character, or once per counter value | One quiet texture across the span; a tick per word or per 3rd-4th value |
| Give every event its own bespoke sound | 3-5 SFX kinds reused as a system |
| Ride the music at full level under the voice | Duck 8-10 dB under speech; thin sound around the strongest hit |
| Stop with an error when the key is missing | Pick a named fallback (silent draft, local voice, text-only rhythm), keep beats.json, report it |
| Let a fade of music end the film | Resolve on a grid unit; let a living mark linger with almost no sound |
| Put a hit on every cut and every word, on a printed BPM | One to three hand-picked hits on the moments that matter; sections shaped, not looped (section 6a) |
| Start the first big sound on a bar line | Tie it to something visible (a click, a lift), or tie the silence to it |
| Keep the music at one level while the viewer reads | Pull it down 6-10 dB for the read; clear it 8-15 dB before the biggest move |
| Fit the music to an early cut and trim the picture afterwards | Fit the score to the final length; re-fit after any trim; no silent tail |
| Swell the music over a real result | Consider no swell: the event is the climax |
| Silence by default on a short film | Decide silence deliberately (muted social) and say so in NOTE.md |


---

## FILE: references/tools.md

# Tools: every script in `scripts/`

`SKILL` = the skill folder. All scripts print `--help`. Zero dependencies unless noted (Node 22+, Chrome, ffmpeg, Python 3.9+). Nothing here calls a paid API except `voice.py` (ElevenLabs) and, only when asked, `imagegen.py` (Codex login, no key). Scratch to delete after tests: frame sequences, drafts, `look/` dirs.

| step | script | one line |
|---|---|---|
| 0 | `providers.sh` | what this machine has (Chrome, ffmpeg, ElevenLabs key, Codex + `image_generation`, disk) |
| 1 | `brand.mjs`, `fetch_logo.mjs` | capture a site's brand; fetch an official third-party mark |
| 3 | `precedent.py` | rule-only precedent per beat |
| 4 | `imagegen.py` | generated SURFACE plates (never text/logo/UI/people) |
| 5, 8 | `voice.py`, `sync.mjs`, `mix.py` | voice, word timings to frames (5); SFX, music, final mix (8) |
| 6-7, 9 | `render.mjs`, `look.py`, `lint.mjs` | render, inspect (G0 G2 G3 + audio), page-chrome lint (G5); final render with sound (9) |
| 9 | `blind_review.py` | blind A/B page for the user |

## Gates and who computes them
Same definitions as SKILL.md and `slop.md` Part 2.
| gate | computed by | note |
|---|---|---|
| G0 render exists (decodes, non-blank, moves, right length, audio) | `look.py --expect S --expect-audio` | FAIL lines name the cause |
| G1 proof readable | by eye on `look/sheet.jpg` and stills (no script number) | text >= 0.04 H, fragment >= 0.55 W or edge-cropped |
| G2 no empty frame | `look.py` | a run of > 3 flat frames; <= 3 f dips inside a transition ignored |
| G3 end card short | `look.py` | end hold (picture unchanged at the end) <= 1.4 s, i.e. a resolved hold of 0.6-1.4 s; under 0.6 s is a NOTE (ends mid-motion); final shot (last cut to end) <= 25 % of the film |
| G4 one hero per frame | by eye on the sheet (no script number) | two panels only if one is >= 2x the other's area or the camera moves between them |
| G5 no page chrome | `lint.mjs` (`GATE G5: PASS/FAIL`, exit 1 on FAIL) | C1-C4, C6, C7, P1, V1, V2, V5 FAIL; D1 FAILs with media/sub-line/kicker beside it (WARN alone); T1 FAILs when letters grow (a caret alone is WARN); C5, V3, V4 are WARN |
`look.py` writes G0, G2, G3 to `look/gates.json` and prints them in its GATES block as `G0 render exists`, `G2 no empty frame`, `G3 end card hold, CTA share` (G1, G4 and G5 are named there as not computed by it); `lint.mjs` prints `GATE G5: PASS|FAIL`. Quote the numbers in `NOTE.md`. A PASS is not good taste; a lint is a lead, not a verdict.

## providers.sh
`bash "$SKILL/scripts/providers.sh"` -> JSON: `ready`, chrome, ffmpeg (+missing filters), `elevenlabs.key`, `codex.image_generation` (true / false / null), `disk_free_gb`, `disk_low`. Never installs. Low disk (< 3 GB): short low-res drafts, delete outputs.

## brand.mjs
`node "$SKILL/scripts/brand.mjs" https://site.com film/brand` -> `brand.json`, `BRAND.md`, `board.png` (LOOK at it), `logo/`, `fonts/`, `screens/`, `media/`. Flags colour roles, blank images, nav-strip screenshots. Empty page = blocked: say so, fall back to `fetch_logo.mjs` + what the user supplies.

## fetch_logo.mjs
`node "$SKILL/scripts/fetch_logo.mjs" "<brand name>" <domain> --out film/assets/logo [--slug simple-icons-slug] [--json]` -> `logo.svg` (mark), `wordmark.svg`, `logo-light.svg`, `logo.json` (source URLs, official hex, guidelines link). Order SVGL -> Simple Icons -> the site's own icon/header SVG -> raster icon. Never draws or recolours; if nothing is found, set the name in type. Nominative use only; render the SVG once and look. Exit 1 = no SVG mark.

## precedent.py
`python3 "$SKILL/scripts/precedent.py" query --beat proof --content ui --text "selection becomes result" --k 6` (beat hook|turn|proof|cta; content ui|type|logo|number|3d; `--src rule,hf,lib`). Also `show PR-A02`, `rules --beat cta`, `stats`. Returns rules with ids: `PR-Xnn` measured WHEN/DO/BECAUSE rules (evidence M-ids), `PM###` the 53 study moments (role, mechanic, why), `PL####` rules from 39 other films (opaque film id). In the beat table write the ONE rule you adopt and its id. Rows are model-decoded and unverified: open the cited M-moment before trusting a number; never outrank `references/` or `taste/verdicts.md`. Data: `library/moments.jsonl` (no copy, frames or brand names).

## imagegen.py
`python3 "$SKILL/scripts/imagegen.py" plates.json --out film/assets/gen --dry-run` first (guard + exact prompts, spends nothing), then without `--dry-run` (`--jobs 3`, `--only id`, `--force`). One private working dir per plate, md5 collision check, alpha >= 250 snapped to 255, `<id>@WxH.png` cover crop, `ledger.jsonl`. The guard refuses (exit 2) any plate that asks for text, logos or brands, UI/screens/charts, people/faces. Code first, captured asset second, generate last; every plate must perform (parallax, light, occlusion, mask, rack focus); label as illustrative; never replaces product proof. Needs `codex.image_generation: true`; about 1-2 min per plate.

## voice.py, sync.mjs, mix.py
- `voice.py` subcommands: `voices`, `vo --script script.txt --out audio/vo.mp3` (writes `vo.words.json`, `vo.lines.json`; `--no-refine` skips the audio refinement), `vo-local` (macOS `say`, estimated timings), `refine`, `split --vo ... --lines ... --out audio/vo` (per-line clips + `lines.index.json`), `sfx --prompt ... --out ...` or `--batch sfx.json`, `sfx-norm`, `music --prompt ... --ms N --out ... [--dry-run]`, `music-check`, `music-fit --duration N [--loop-bars]`. Word and line times are refined against the audio. Reads the ElevenLabs key (exit 3 without one); `--dry-run` (music) shows the request.
- `node sync.mjs audio/vo.words.json --fps 30` -> `beats.json` / `beats.js`: word -> frame table, on-screen onset frames (2 f before the word), clip table for `mix.py`.
- `python3 mix.py --duration 16 --vo clip@t ... --music m.wav --sfx f@t:gain --duck --out mix.wav` -> -14 LUFS / -1 dBTP stereo 48 kHz. Duck is predictable (`--duck-db 9`).

## render.mjs
`node "$SKILL/scripts/render.mjs" film/index.html film/final.mp4 --audio audio/mix.wav` (any `__seek` / `__timelines` / gsap page; `--fps`, `--from/--to`, `--scale 0.5` for drafts, `--still 0.5,2,4` for PNG stills). Writes `final.mp4.events.json` from `window.__events` (`look.py` uses it for exact cuts).
- **Finish, single pass:** `--shutter 180 --subframes 8 [--grain 0.03 --grain-seed 7]`. N sub-frame seeks per frame across the open shutter (forward from the frame time, so a hard cut never ghosts), averaged by ffmpeg `tmix` inside the same encode; no intermediate files. Cost = N x render time, so use `--from/--to` for hero ranges. Stepped content (typing, counters, `clock:'twos'`, 1-frame kf steps) stays crisp; smooth motion blurs. ONE blur grammar per film: shutter OR per-element smear OR crisp steps, never shutter over smear. Grain 0.03-0.06 only on gradient/photo/3D films; same seed gives the same bytes. Stills ignore both.
- WebGL pages: do not mix GPU and software GL in one render; `--scale` does not cut WebGL cost.

## look.py
`python3 "$SKILL/scripts/look.py" film/final.mp4 --out film/look --expect 16 --expect-audio` -> `sheet.jpg` (describe each frame in one sentence), `cuts.txt`, `still.txt`, `mid.jpg` (2 f before each cut), `strips.jpg`, `gates.json`, and a printed report: cuts (events win), shots, end hold, then the **AUDIO** block (LUFS, LRA, true peak > -1 dBTP flagged, audible span, silent tail > 0.5 s, dropouts, sound onsets, share of cuts within +-80 ms of an onset vs chance), the **GATES** block (G0 G2 G3 PASS/FAIL with times) and the **MOTION** note (mean luma change vs the human band, median 6.8, IQR 4.4-9.8: a question, never a gate). `--strict` exits 3 on any FAIL. Shutter-blurred mid frames are expected; judge the thumbnail, the cover and the mid-change frame.

## lint.mjs
`node "$SKILL/scripts/lint.mjs" film/index.html [--times 0.5,2,4] [--samples N] [--json]` -> PASS / WARN / FAIL per rule (C1 corner/edge label, C2 tracked caps, C3 counter, C4 metadata, C5 mono label, C6 bar/row, C7 kicker, D1 deck layout, P1 progress bar, T1 letter-typed headline, V1-V5 vibe-coded UI) with sample times, element snippet and bbox, then `GATE G5`. Each position rule must hold across 0.1 s (a label flying through a corner is not chrome). Text inside a UI surface (card-sized fill + radius, or `[data-ui]`) is exempt except greetings, "label . value" and the V5 cluster; `[data-ui="captured"]` (a faithful rebuild of a captured screen) also skips V5 and is printed. Fix by deleting the element; do not justify it. Cannot see text inside `<canvas>`/images. Exit 1 on FAIL.

## blind_review.py
`python3 "$SKILL/scripts/blind_review.py" film/review --round "before vs after" v1/final.mp4 v2/final.mp4` (the first argument is the output dir, default `review`) -> `film/review/index.html` (random L/R, synced play, frame step, sound per film, pick / slop / 1-10 / notes, Copy verdict), videos hard-linked, key in hidden `.answer-key.json` (do not open). Offer it when two versions exist; append the pasted verdict to `taste/verdicts.md`. Judge picture silent first, then each soundtrack alone.


---

## FILE: references/transitions.md

# transitions.md: how beat A becomes beat B

See also: motion.md (eases, whips, camera, shutter blur), ui-demo.md (cursor and UI beats that get cut), type.md (line replacement), close.md (endings), director.md (continuity and handoff planning; film shapes), world.md (grounds are surfaces), slop.md (Part 1b: when a fade or dissolve is right), layout.md (section 0: a chapter break is never a label).

A catalogue of the ways 53 measured moments (IDs M913-M974) leave one beat and enter the next, with mechanics, numbers and the object that carries the eye. Nearly every join in the sample is a hard cut made invisible by something else: motion, a carried object, a wipe that crosses the cut, matched blur, or an effect that turns into the next scene. Scene-to-scene crossfades do not occur in this corpus; that is the default, not a law: a calm brand voice, a dissolve that *is* the meaning (privacy, forgetting) or a blur that copies a real focus pull may fade (slop.md Part 1b has the conditions). Per-property durations and eases are in motion.md; typography of the lines being swapped is in type.md.

Conventions. Time as `s (f@30)`; 1 f = 0.033 s, 3 f = 0.10, 6 f = 0.20, 10 f = 0.33. Source fps differ, noted where it matters. Positions are normalised frame coordinates (x, y in 0-1), sizes % of H (height) or W (width). Rule format: **WHEN** situation -> **DO** decision -- *because* effect (IDs). Each catalogue entry lists *what*, *mechanics*, *use when*, *eye carried by*, *evidence*.

---

## 1. Anatomy of a cut

Seen across the sample, in order:

1. **A accelerates into the cut** (last 3-8 f): an exit with growing step size, a shrink with biggest step on the final frame, blur/smear ramping, or an action peak. Steps seen: 0.033, 0.022, 0.031, 0.014, 0.024, 0.031, 0.034, 0.051 (M959); lockup 1.0 -> 0.835 accelerating (M938); roll to -76 deg with 22 px smear (M944); card 17 -> 111 px/f (M920).
2. **The cut itself**: one frame, zero fade. 96% of moments have hard visibility switches (median ~20 cut-frames per moment), 25% of exits are hard steps (MEAS).
3. **B's first frame is already moving or already built**: a card sliding 105 px in frame 1 (M914), a modal at 1.42x already zooming out (M918), a word half-risen (M938), a hero mid-open (M933), a layout pre-built then moved (M940).
4. **Optional 0-3 empty frames** where the vector continues: 3 empty gradient frames after a whip (M916), 2-3 empty ground frames after a slide-out (M919), 1-frame empty text gap (M936).
5. **B's entrance continues A's vector**: the new word drifts up-left after the up-left whip (M916); smear that ends A is the smear that starts B (M925 -> M926).

**R1.1** WHEN you plan a cut -> DO author it as a pair: spec A's last 6 frames and B's first 6 frames together (object, position within ~0.02, scale, colour, blur, ground, velocity), then draw both -- *because* in every handoff in the sample something concrete is identical across the cut (all films).
**R1.2** WHEN a clip ends -> DO end on a peak (peak velocity, maximum compression, still-shrinking lockup, half-faded field) -- *because* the next clip inherits momentum; settled endings exist only in M946 (3.66 s living hold) and M968 (0.67 s static lockup before its outro).

---

## 2. Catalogue

### T1. Hard cut on motion
- **What**: the cut lands mid-move at peak velocity, never on a settled frame.
- **Mechanics**: (a) A's exit accelerates and the cut lands on its fastest frame (button edge 0.37 -> -0.16 W in 5 f, M919; whip cut mid-smear at 65 px, M916; shrink step biggest on the last frame, cut at 1.53, M959; growth cut mid-acceleration 2.67x -> peak 1.23 s, M948; scan fade 0.73/0.50/0.30/0.13 then cut 2.07, M954; stacks scaled 2x cut at 2.53, M941; arc circle 0.25 W with empty cream at right, cut 3.04, M958). (b) B opens in motion (M914 card 862 -> 757 px in frame 1, 53% by frame 2, 72% by frame 4; M918 1.42x -> 1.07x fast ease-out; M913 camera already at 3.3x and sliding). (c) If B is an empty or one-frame field, let it arrive built, then move it: layout visible at full size, overlay clearing in ~0.36 s, panel dropping 0.09 H decelerating (M940 trace panel after the 1.28 hard cut).
- **Use when**: any scene boundary by default; the sample has no crossfades between scenes.
- **Eye carried by**: velocity and direction across the cut.
- **Evidence**: M914, M916, M918, M919, M941, M944, M948, M954, M958, M959, M940, M953 (cursors jump to new positions rather than interpolate).

### T2. Carried-object match cut
- **What**: the same object (or same layout) sits at the same screen position and pose on both sides.
- **Mechanics**: match position within ~0.02, scale, colour and the velocity vector; start B mid-motion. Examples with numbers: a dot at (0.28, 0.50) -> (0.27, 0.50), the seed of the next product shape (M962 -> M963); a token module/badge at x 0.32, ticker x 0.40, subtitle y 0.58 becomes the app header (M921 -> M922); an empty #0B0B0B card with a 1 px #292929 border -> the same card with a 1.5 px #262627 border (M914 -> M913); a gray caret 0.008-0.01 W x 0.25 H at x 0.50, y 0.38-0.63 -> the typed-prompt scene (M948 -> M949); a badge lattice, cols x 0.18/0.39/0.62/0.83, rows y 0.12/0.50/0.88, headline ink x 0.36-0.64 at y 0.47-0.53 (M934 -> M935); panel right edge x 0.20, y 0.16-0.85, 8 toggles, avatar columns x 0.84/0.96 (M933 -> M934); a card at (0.33, 0.15), 0.37 x 0.76 over a 4 px blurred prompt with the cursor parked at (0.24, 0.64) (M942 -> M943); a card at (0.17, 0.43) still easing up -> (0.17, 0.42) still drifting (M939 -> M940); badge/connector/motif columns at the same x stops (M945 -> M946); a lockup at the same centre (M973 -> M974); one headline at 0.74 W, 0.11 H over a swapped backdrop (M918 -> M919); a title off-centre at x 0.47 with the same washes and a moving icon (M947 -> M948); a one-frame word card at centre (0.46, 0.53) -> same word opening the next scene (M957 -> M958); the last terminal frame held for exactly 1 f, then black (M958 -> M959); the same smeared six-photo orbit with 35 px tangential smear (M925 -> M926); a five-dot loader ring at (0.65, 0.50) (M926 -> M927); the typed value and data string carried through four clips (M921-M924).
- **Use when**: you want two clips to read as one take; every film in the sample does this at most boundaries.
- **Eye carried by**: the object that does not change.
- **Evidence**: above.

**R2.1** WHEN a film has several moments -> DO choose, for each boundary, one carried object (caret, dot, card, headline, cursor position, ground colour, text string) and record it in a handoff table -- *because* a film of 15 different looks still reads as one piece (M947-M959, M913-M920).
**R2.2** WHEN the recurring character exists -> DO let it dock into a UI slot each time and change scale up to 6x between moments (disc: 0.25 W -> 0.22 W -> 0.036 W -> 0.10 W -> 0.04 W) -- *because* the viewer follows one object (M942, M943, M944).

### T3. The effect becomes the next scene
- **What**: the thing that finishes A is the ground or surface of B.
- **Mechanics**:
  - *Burst -> ground*: a navy burst grows 0.37 -> 0.81 W with blur 3 -> 25 px over 5 f (3.93-4.07 s) and a lavender glow radius 0.26 -> 0.47; next clip frame 0 is the burst as a black band with lavender page strips at y 0-0.18 and 0.82-1.0, cropped copy from the previous scene still at the top left, the disc carried across at 12% opacity; band expands to full frame by 0.30-0.33 s, strips slide away (M943 -> M944).
  - *Wave -> wipe*: the brand shape's own white stair-edged wave starts at x 0.73 at 1.80 s and floods left while the world jerks left by -0.04, -0.10, -0.29, -0.41, -0.63, -0.86 W (per-frame jumps up to 0.22 W, one repeated frame), full white at 2.23 s, then the logo pixel-resolves (M946; see T9).
  - *Growing bead -> full-frame disk*: a 0.04 W bead runs the rim of the device, grows x1.5-2.2 per 0.05 s (0.07 W at 4.00, 0.11, 0.24, 0.37 at 4.12) then at 4.13 hands off to a white disk 0.58 W, 1.01 W at 4.20, pure white by 4.23 (17x total); the new scene's first element is the old action's carrier (M922).
  - *Centre dot -> next surface*: a centre disc 0.01 W -> 0.23 (1.00) -> 0.47 (1.25) -> 0.68 -> 0.90 (1.42) -> fills the frame by 1.58 as a rounded rect relaxing from a circle, the content on a separate scale track (M935); a dot -> 0.33 H disc by a hard step then +11% ease-out (M962); a dot -> 0.15 W QR in 0.30 s (M954).
  - *Dark band over the button*: a far-track dark band sweeps down with a 25 px blurred edge, only a 13% dark strip is left on a pale frame at 1.83, the cut at 1.85 sits inside it (M924).
  - *Shapes -> wash -> brand*: feathered teal haze rises from the bottom (feather 0.28 H, 0.4 s), content swells 1.07 -> 1.20x, objects fade bottom-first, at the peak frame everything gives way to a pale gradient (never a solid colour) (M938).
- **Use when**: A's last action has a visible product (a click, a burst, a wipe, a growing mark) and B is a different ground or act.
- **Eye carried by**: the effect's own growth and direction.
- **Evidence**: M922, M924, M935, M938, M943, M944, M946, M954, M962.

**R3.1** WHEN the ground must change -> DO make the effect of A's last action (a burst, a growing disk, a travelling band, a feathered wash) fill the frame and become B's ground -- *because* the change has a cause and a direction; never a white flash (M922, M924, M943, M938).

### T4. Container replacement
- **What**: the old container (bar, card, pill) contracts and a new container takes its place at full size; or a one-frame placeholder holds the slot.
- **Mechanics**: old container eases in and contracts ~9% (0.70 -> 0.64 W, 0.13 -> 0.12 H, biggest step on the last frame, pointer riding the shrinking button); hard replacement: bar and pointer gone, new card 0.83 x 0.85 at x 0.09, y 0.08 appears at full size with a faint 0.02 W halo; ground shifts one step darker (#ECEBE3 -> #C4C2B1) (M969). A ONE-frame placeholder card or capsule (0.30 W x 0.06 H, radius 16 px, #EEEEEE with 1 px #727672 rim at x 0.35-0.65, y 0.74-0.80) steps in on the last frame while phrases slide out, and the next scene's content fills it (M966). A one-frame lone empty rounded card as B's first frame, carrying border and surface colour (M914 -> M913); after the lockup softens (1.5 -> 6 px blur), a one-frame step at 4.27 s to a new blurred mint panel 0.34 W x 0.20 H, 45 px radius that opens the next shot (M926); an empty near-white UI frame with the same panel position as B's first frame (M941 -> M942).
- **Use when**: A ends on an input or a list and the result is the next container; also when the next scene's content is not yet known to the viewer.
- **Eye carried by**: the container outline and position.
- **Evidence**: M969, M966, M914, M913, M926, M941, M942, M958 (badges replaced by a dumbbell in 1 f at 1.90, then 5 f recolour).

**R4.1** WHEN the next scene is a result in a box -> DO contract A's container ~9% on `M.ease.gentleIn`, then replace it outright at full size with a faint halo and a one-step ground shift; use a 1-f empty capsule/card as a placeholder if B needs a beat to arrive -- *because* the cut is the proof of the click and no frame is spent on a loading state (M969, M966).

### T5. Grey/flat dip hiding a theme flip
- **What**: a 4-frame contrast dip masks a light -> dark flip plus a magnification.
- **Mechanics** (24 fps source): contrast washes 30% (1.21 s) -> 65% (1.25) -> ONE flat #7D7D7D frame (1.29) -> dark macro under a grey veil (1.33) -> clear by 1.42. Across the dip the same object is magnified ~1.5x (rail height 0.14 H -> 0.21 H, labels 0.05 H -> 0.07 H) and inverted to dark; the action carries over (the selection pill that was sliding right continues onto its target, left edge 0.32 -> 0.38 -> 0.45 -> 0.56, decelerating, peak 0.04 W/f, rim smear, no overshoot).
- **Use when**: the film changes mode (human UI -> AI part) and a light-to-dark and scale jump would otherwise show.
- **Eye carried by**: the continuing pill/slide and the same object at 1.5x.
- **Evidence**: M916. Similar but harder steps: light plateaus of 0.3-0.4 s with 1-f gaps (white 3.90-4.20, teal 4.23-4.53, cyan 4.57-4.97, white 5.00) for a state change inside a scene (M944).

**R5.1** WHEN a theme flip would be visible -> DO hide it in a 4-frame flat grey dip, not a black cut, and carry the object's motion across (M916); for a state change within a scene use hard plateaus of 0.3-0.4 s with a 1-f gap, never cross-fade (M944).

### T6. Blur-matched cut
- **What**: the exit ends blurred and the entrance starts more blurred, so the cut disappears into defocus.
- **Mechanics**: (a) exit: scale shrinks slowly 1.0 -> 0.82 over 0.6 s then accelerates 0.74 -> 0.25 in 0.48 s, opacity 1 -> 0.42, blur 0.7 -> 18 px (0.84 -> 1.08 s) with an 8 px blurred copy at 0.4 opacity; (b) cut at 1.12 s into the zoomed state starting as an 80 px defocused pale smear; (c) a bottom -> top soft focus wipe, 4 f (lower line sharp at 1.20, upper at 1.28); no white frame (M937). (d) Whip version: last 3 f of A ramp text blur 8-20 px and a ~100 px horizontal smear; one-frame discontinuity into a view at ~2x already blurred (the button as a smeared pill); sharpens over ~8 f (M931 1.53 -> 1.80). (e) Heavy blur on both sides of a cut with a wipe crossing it (M930 -> M931). (f) First frame of a new word with 12 px smear continuing a whip vector (M916).
- **Use when**: the film's language includes blur (smear grammar). In a crisp film use T13 with content changing inside the whip, not blur.
- **Eye carried by**: blur level and direction; the viewer reads the cut as inertia.
- **Evidence**: M937, M931, M930, M916, M926, M944.

**R6.1** WHEN you cut between zoom levels with blur -> DO ramp the exit blur 3-8 f, start the entrance at >= the exit's blur (18 -> 80 px) and resolve over ~8 f (0.27 s), bottom-to-top or in place -- *because* equal-or-greater blur on the incoming side hides the discontinuity (M937, M931).

### T7. Wipe that starts in A and finishes in B
- **What**: a gradient or band begun at the end of A is completed in B's first frames, so the cut hides inside the wipe.
- **Mechanics**: A's last frames: a grey-to-white gradient sweeps down from the top edge (<10 px strip at 2.87 s, #F4F4F4 to y 0.10 and grey to y 0.21 by 3.07, max ~0.43 H) while the card sits at the same position; B's frames 0-2 hold a blurred remnant of exactly that (dark lower gradient from y 0.63, blurred sticker blobs cut by the bottom edge, same card bobbing down to y 0.76) and the white finishes wiping the dark away by 0.10 s (M930 -> M931). Variants: a dark band sweeping down over the hero with a 25 px blurred edge, the cut inside it (M924); a bottom-up wash (mask opaque .72 -> .07 over 0.28 s) then a hard cut to an empty field (M940 at 1.28); a teal band top -> bottom with 0.22 H falloff covering to y 0.58 at 3.67 s and the scene vanishing exactly as the next headline word lands (M927).
- **Feathered scene wipe in the next scene's ground**: feather 0.31-0.42 of the wiped axis, 0.56-0.6 s long (a short wash 0.28-0.32 s), painted in the NEXT scene's ground colour (#F1F7F9); under-wipe text stays sharp and static; the next hero starts 0.1-0.12 s before the wipe completes; rotate direction across the film (R -> L, B -> T, B -> T, R -> L); the wipe starts 0.1-0.2 s before the voice line ends (the wipe leads the voice by 0.16 s) (M939 chat -> diagram 3.12-3.68 s; diagram -> card 5.68-6.28 s; M940).
- **Use when**: both scenes are content-heavy (chat -> diagram, list -> trace) and a cut alone would be abrupt; use the plain hard cut (T1) when the incoming scene is empty or one frame of UI.
- **Eye carried by**: the edge of the wipe; the overlap with the incoming hero.
- **Evidence**: M930, M931, M924, M939, M940, M927.

**R7.1** WHEN two content-heavy scenes meet -> DO start the wipe in A (0.1-0.2 s before the voice ends), let it finish inside B's first 3 frames over a blurred remnant of A, and paint it in B's ground colour with a 0.31-0.42 feather -- *because* overlap kills dead time and the wipe reveals rather than erases (M930, M931, M939, M940).

### T8. Mask / clip-edge wipe through glyphs
- **What**: a clip edge or soft mask sweeps through text (or a logo) so lines erase and reveal mid-glyph; no crossfade.
- **Mechanics**:
  - *Erase*: clip-path inset-left 0 -> 100% across a line in 5 f, cutting mid-glyph (fractions 0.94/0.87/0.76/0.33/0.23/0), accelerating, while the line slides the same way and its carrier dot shifts 0.59 -> 0.51; the visible text shrinks to its last fragment (a trailing number), then nothing; the dot then eases to exact centre in 0.07-0.13 s and holds 0.17 s (M962).
  - *Two independent soft masks swap a question for a name*: erase front keep-right, x 0.44 at 2.34 s -> 0.52 (2.47) -> 0.57 -> 0.61 -> 0.63, gone at 2.60; reveal front unmasks the wordmark behind the dots with a 25-45 px mint leading edge, x 0.35 (2.24) -> 0.40 (2.47) -> 0.48 (2.54) -> 0.60 (2.67), peak ~60 px/f, done 2.74; the erase front leads the reveal front (a ~0.1 s empty breath); the wordmark is revealed in place (left edge creeps 0.35 -> 0.32) while the mark slides back across the text as its tail (M926).
  - *Centre-outward erase*: the first word erases from its right and the second from its left, fragments still visible over the next word's first letters for 2-4 f (M947).
  - *Soft L -> R wipe of a status line* 0.16 s followed by a green check drawn on 0.08 s (M919).
  - *Clip-edge reveal/collapse of a surface*: a window opens from a 0.10 W slit with top/bottom fixed and content cropped never stretched, jump +0.22 W in one frame (M944); a surface collapses around an orb while children stay full size and are cropped by the shrinking rounded mask over 10 f (M943).
- **Use when**: text or a label must be replaced in place, or an element is replaced by another that is its continuation.
- **Eye carried by**: the moving mask edge (mint 25-45 px leading edge in M926).
- **Evidence**: M962, M926, M947, M919, M944, M943.

**R8.1** WHEN a line is replaced by another thing -> DO sweep a clip edge through it (5 f, accelerating) or run two soft masks with the erase front ~0.1 s ahead of the reveal front, never crossfade -- *because* mid-glyph cuts feel physical and the gap is a breath (M962, M926).

### T9. Stair / block wipe in screen-grid steps
- **What**: a wipe whose front advances in whole screen-grid jumps, no interpolation.
- **Mechanics**: 80 px (0.06 W) jumps; 3 stacked brand-colour rects at 0.68/0.30/0.20 opacity (core ~0.8, bands ~0.44, ~0.2); glyphs inside the core white, in the bands grey, outside charcoal; the front travels right and up in discrete positions (core x -0.06-0.31, y 0.74-1.00 at 2.64 s -> x 0.38-0.56, y 0.63-0.84 at 2.72 -> x 0.69-0.75, y 0.53-0.69 at 2.80 -> two 80 px columns 2.84-2.96 -> gone 3.00); the new text reveals behind the front (the first word at 2.64, then +1 glyph/frame, whole by 2.92) (M937). The stair-edged white wave of a brand motif floods left with the world jerking left by accelerating offsets, one repeated frame (M946, offsets in T3).
- **Use when**: the film's world is a grid of tiles or a stepped brand shape; the wipe takes the grid as its unit.
- **Eye carried by**: the stepped front; the text revealed behind it.
- **Evidence**: M937, M946.

### T10. Pixel / mosaic dissolve with stepped coverage
- **What**: a field of real hard-edged cells dissolves or resolves; opacity is not used.
- **Mechanics**:
  - *Field -> logo (A to B)*: cell 0.025 -> 0.02 W; coverage 90% (0.00 s) -> 60% (0.08) -> 35% (0.13) -> 10% (0.21) -> 0 (0.33), opening bottom-up; the stripe band resolves from white/magenta residue by 0.42 (M965).
  - *Mosaic bridge*: a 12 x 12 hard-cell grid (cell 106.7 x 60 px) at peak for 2 f, retreating to the corners in 3 steps (85.3 x 48 at 1.07 s, 75.3 x 42 at 1.13, 64 x 36 at 1.20, none at 1.27), over blurred lavender blobs; the ground ramps near-white -> cool -> cream by 1.60 (M968).
  - *Number or logo resolve*: final value present from the first frame, resolves L -> R through 12-15 px squares and ASCII to real glyphs while scaling 96 -> 176 px, hold 0.47 s, dissolve from both outer digits toward the centre in 0.33 s (M945); a flame fills inside its silhouette with 2-3 px dots on a 6 px grid, dense dots, then solid rising from the base (0.6 s), the word with a solid front L -> R over ~13 f with paired frames (M946).
  - *Field -> object*: dots from the ground dissolve at ~50% fill, then drop out in place 25% -> 10% -> 2.5% -> 0 over 0.27 s (M927); 190 -> 120 -> 60 -> 15 random dots fading over 0.2 s (M963).
- **Use when**: the brand has a pixel/dot/ASCII texture (the cells carry brand colour); a logo or number needs a "digital" reveal.
- **Eye carried by**: the cell grid and the front.
- **Evidence**: M965, M968, M945, M946, M927, M963.

**R10.1** WHEN you dissolve a field -> DO use real cells 1.5-2.5% W with stepped coverage (90 -> 60 -> 35 -> 10 -> 0 over ~0.33 s, from the bottom, or a grid retreating to the corners in 3 steps over 0.27 s) -- *because* pixel occlusion reads as craft and opacity reads as default (M965, M968).

### T11. Zoom-through / dive into a logo detail
- **What**: the camera scales into one detail of the logo until it becomes the next surface.
- **Mechanics**: scale 1 -> 21.9x in 0.533 s at a constant octave rate (see motion.md 6.6); translation follows the underscore, not the frame centre, so the logo's wordmark exits right (only its first letter at 0.40 s, gone 0.47) and the underscore's left end exits left after 0.40 s; the underscore becomes a white pill/mass (0.68 H tall at 0.73 s, 0.93 H at 1.08 s, full width, 11 px periwinkle band at the top); fade IN PLACE over 3 f (opacity 1/0.48/0.04/0), 3 blank frames (1.133-1.183 s), then a container zooms OUT from outside the frame (top/bottom 0.05/0.98 -> 0.16/0.88 -> 0.22/0.82 -> 0.25/0.78 over 0.62 s, stroke 10 -> 4 px), a 10 px outline band at the vanished pill's line (M974). Related: zoom onto a button to x4.39 before the click, then the zoomed group slides out left accelerating (button left edge 0.37 -> -0.16 W in 5 f, smear 20 -> 140 px) and 2-3 empty frames follow (M919).
- **Use when**: brand -> product ("the logo contains the product"), or a close-up zoom is the setup for a click.
- **Eye carried by**: the feature being dived into; the horizon line shared between pill and container.
- **Evidence**: M974, M919.

### T12. Pull-back reveal with snap
- **What**: the product is shown as one magnified fragment, then revealed by pulling back.
- **Mechanics**: a card at 3.3x (0.76 W x 0.44 H, text 36 px) shows a 3-step checklist; the editor fades up behind it over 0.48 s (2.52-3.00) while the pull-back starts slowly (3.31 -> 3.01 by 3.00 s); the last tick lands mid-pull (2.72); one-frame snap 3.12 -> 3.16 (scale 2.50 -> 1.41, ratio 0.56) and a 0.56 s decelerating settle to 1.0 at 3.72 (M913). Variants: grid pulled back in two surges, 2.5 -> 1.85 (0.28 s), near-stall (1.79 -> 1.73 over 0.28 s), -> 1.08 (0.32 s) -> 0.875, tiles popping 1 f apart as the pull reveals their cells (M937); a card expanding as a zoom-out, header content 1 -> 0.389 while the surface grows, width .63 -> 1.06 -> .82, children stepping in whole every 1-2 f (M939). The pull is released 0.40 s after completion so cause -> effect reads.
- **Use when**: "it was inside a real product" is the beat; the next scene is the whole interface.
- **Eye carried by**: the fragment that stays in frame while the camera retreats.
- **Evidence**: M913, M937, M939.

### T13. Whip pan with content changing during the whip
- **What**: a fast pan (median 8 f, peak ~13% W per frame, peak speed at t 0.25) in which the old content exits and the new content arrives inside the move.
- **Mechanics**: crisp-film version: world x 0 -> -1000 px over 0.79-2.00 s: 27% of travel in the first 10 f (ease-in), 31% in 2 f, 49% in the 4 f around the peak (12.9% W/f at 1.25-1.29), 24% over a final 15-f tail; no blur; panel gone 1.21, wordmark 1.38, link lines retract during the pan (right line to 0.09 W by 1.25, gone 1.29); badge size constant, so it is a pan not a zoom (M934). Smear-film version: pan accelerates 0.73-1.50 s with blur building, then whip: last 3 f blur and ~100 px smear, one-frame discontinuity (T6) (M931); whip up-left 2.42-2.75 with smear 3 -> 65 px, hard cut mid-whip at 2.79, 3 empty frames (M916); a form jumps ~260 px in one frame at 4.47 with 9 px blur and a duplicate frame, easing to rest by 4.64 while a screen-fixed headline lands (M958).
- **Use when**: moving between regions of one UI or between two UIs on the same ground.
- **Eye carried by**: a constant-size anchor (bead, cursor, card) or the continuing vector.
- **Evidence**: M934, M931, M916, M919, M922 (whip 2.47-2.80, peak 0.027 H/f + 0.024 W/f), M958.

### T14. Scale cut
- **What**: scale changes in one frame, never by a zoom tween, ideally with a content change in the same frame.
- **Mechanics**: blocks 0.037 W -> 0.136 W (3.7x) in one frame at 4.38 s with the tile background keeping its own scale and drift (0.07 W/s), then back to 0.035 W at 5.29 (M964); prompt text hard-cut 1.00 -> 0.42x -> 1.57x of large, the cut at 1.17 coincides with the copy jump (a multi-word tail appears) so the eye reads one cut, and a second cut at 2.07 to a close-up 3.86x (M949); exactly ONE 50% double-exposed frame (both buttons grey, cursor at the old spot) then a 2.33x close-up as a hard state; cursor scales only 1.5x (M943); a discontinuous camera jump after an ease-in push, 0.04 W -> 0.27 W (M956); 1.0 -> 2.46x in one frame mid-typing with peripherals stepping to 0.65-1 px blur and 0.4-0.5 opacity in the same frame (M923); a hard change into a 2.5x-zoomed grid (M937).
- **Use when**: the scale change is the edit (a different distance), not a camera move.
- **Eye carried by**: the unchanged object at a new size (text line, caret, button); the background's own scale keeps the world stable.
- **Evidence**: M964, M949, M943, M956, M923, M937.

**R14.1** WHEN you change scale -> DO decide camera vs edit: a zoom tween says "camera", a one-frame cut says "different distance"; for the cut, change content in the same frame and keep the background at its own scale and drift -- *because* a zoom interpolation announces itself and a snap reads as editing (M949, M964).

### T15. Ground flips by act (dark / light)
- **What**: the ground inverts at an act boundary, always caused by an object or hidden in motion.
- **Mechanics**: dark -> light via a growing object (T3: bead -> disk, M922), via a gradient wipe from the top edge (M930 -> M931), via a dark band sweep (M924); light -> dark by a hard cut at the sign-off with the name slammed from 3.5x (M932 at 2.54 s; M929 at 4.00 s to #0F1013 with a radial-streak crash) or hidden in a grey dip (M916, T5); a ground that tints to sage over 0.5 s while everything accelerates out, then a hard switch (M925 3.00-3.54 s, switch 3.50); a continuous sRGB ground ramp over 0.7 s timed to what is leaving (#ECEEEB -> #41977F as the cards vanish, never cut, M926); act-boundary hard cuts dark -> cream -> a one-step-darker cream (#1E1212 -> #ECEBE3 -> #C4C2B1, M967 -> M969); dark bookends with a light middle (M930-M932); a black stage at the product-reveal beat (M944).
- **Use when**: the film has acts with different semantics (user's data world vs brand claim; human vs AI part; product vs sign-off). A "ground" here is a surface (plate, screen, material, lit gradient), not a flat swatch per scene; the flip is carried by an object, and the act is never numbered or labelled on screen (layout.md section 0).
- **Eye carried by**: the object or band that changes the ground; the ramped colour timed to the leaving objects.
- **Evidence**: M922, M924, M925, M926, M929, M930, M931, M932, M938, M944, M967, M969, M916.

**R15.1** WHEN the ground must flip -> DO flip it with a growing object, a band/wipe crossing the frame, a cut hidden in fast motion, or a 0.5-0.7 s sRGB ramp timed to what is leaving; never a white flash or a crossfade -- *because* the flip then has a cause and a direction (M922, M924, M926).

### T16. Localized glitch rectangles (<= 6 frames) as a bridge
- **What**: a few black static rectangles over part of the frame bridge a UI -> logo hard cut.
- **Mechanics**: 6 frames (39-44 at 30 fps), all re-randomised every frame (dense 1 px static plus pale inner blocks): 1.30-1.33 s a 0.17 x 0.37 rect at (0.26, 0.27) over the left of the UI; 1.37-1.40 a 0.39 x 0.12 rect at (0.45, 0.35) with faint red lines (5 px pitch) and orange-red sparks (one rect only); 1.43-1.47 a 0.08 x 0.06 rect at (0.66, 0.61), gone by 1.50; the hard cut to the logo ground at 1.37, inside the middle rect; no full-frame scanline, no crossfade. It follows a UI contraction (+3-8% breath over 0.3 s then ease-in to 0.53x with 6 px blur and 12 px smear) and the logo size matches the contracting UI (0.16 W card -> 0.11 W mark at the same centre) (M932). Entry-burst variants: 0.07 W squares in packets of 1-3, each blinking 1 f, colour stepping every 1-2 f over ~90 events in 0.5 s (M930); five flat rectangles stepping every 2 f, never tweened (M929).
- **Use when**: UI -> sign-off, and a glitch aesthetic is on-brand. Keep to one rect per 2 frames, localized.
- **Eye carried by**: the matched size and centre of A's last object and B's mark.
- **Evidence**: M932, M930, M929.

### T17. Occlusion (a rising card covers the old content)
- **What**: a surface rises or slides over the previous content; nothing fades.
- **Mechanics**: card top edge y 0.96 (0.08 s) -> 0.58 (0.21) -> 0.41 (0.42) -> 0.36 (0.58) -> 0.35 (0.71): 62% of the 0.61 H travel in the first 0.13 s (peak 0.22 H/f), no overshoot; it hides a headline (gone by 0.38 s) and an object (gone by 0.63 s) bottom-up; a brand mark rides the card with a vertical smear 0.05 H at 0.13 s, gone 0.54 (M916). Related: new card inserted at the TOP as a blank tinted card, text popping in 2-4 f later, the stack shoved down in piecewise-linear jumps (first jump ~105 px in one frame, one 2-f hold, 0.02 W lateral drift) (M940); cards paint above a headline with right cards overlapping its last letters (M941); a black band expanding vertically y .02-1.0 in 0.20 s and page strips sliding up (M944).
- **Use when**: the new scene is "on top of" the old (a UI surface rising over a teaser); the old content can be hidden by position.
- **Eye carried by**: the surface edge.
- **Evidence**: M916, M940, M941, M944.

### T18. One-frame double exposure and carry-over ghosts
- **What**: 1-3 frames where A and B coexist, or a one-frame word/card carries across.
- **Mechanics**: exactly one frame at 50% double exposure (both buttons grey, cursor in the old spot) before a hard close-up (M943 2.73 s); a 2-f ghost of the previous headline with blurred 4-5 px thumbnails shifted 30-60 px outward on frame 1, then the hard cut (M942 0.00-0.07 s); a 2-f ghost of the old word behind the new hero (0.18 W grey), fragments over the new letters for 2-4 f (M947); a 2-f drafting diagram at frame 0 as a "receipt" before the first hard cut (M962); one frame of A (tilted order panel, headline at x 0.63-0.86) then black (M959 0.00-0.03 s); a one-frame word card, 0.10 H coral on cream at centre (0.46, 0.53) with 3 px blur (M957 4.27-4.30 s) that opens the next scene.
- **Use when**: you want the cut felt but not seen; a handoff needs one more frame of identity.
- **Eye carried by**: the surviving ghost.
- **Evidence**: M943, M942, M947, M962, M959, M957.

### T19. Hard replacement of a word or line
- **What**: text is replaced without a transition.
- **Mechanics**: drop leading words in single frames (0.84 s, 0.88) without re-centring, add new words at 0.92, 1.08, 1.24 (backspace-and-retype) (M914); phrase 1 -> phrase 2 hard cut at 1.67 (M920); the line leans out (7 -> 14 px/f in the last 2 f) then a hard replace (M921); a phrase winds up (0 -> 95 px, scaleX 1 -> 0.923, steps 13.7, 23.5, 35.3, 45.1, 58.8, 73.5, 95.2 px per frame, 24 px smear at f50) and is replaced at f51 (1.70 s), with 1-f empty gap at most (M929, M936); words vanish in hard steps 2 f apart (M964); exit words 1 f apart (3-4 f each) overlapping the next entrance ~2 f (M938); per-glyph flip with old glyph squashing to a hairline and the new growing from a baseline hairline (2-2.4 f per slot at 60 fps), fixed left anchor (M973); service/name swaps with logo and name on the same frame, 0.36 s apart, only the pill width easing 2-3 f (M955); a one-frame identity switch (scramble +-12 deg -> 39 deg, hard switch to exactly six glyphs; muddy node -> red over 5 f after a 1-f step) (M947, M958).
- **Use when**: a statement is replaced by the next; a name changes; rows tick through variants.
- **Eye carried by**: the fixed anchor (left edge, centre, carrier dot).
- **Evidence**: M914, M920, M921, M929, M936, M938, M947, M955, M958, M964, M973.

### T20. Strobe / reel flip (montage bridge)
- **What**: many plates or card/badge pairs flip on a rhythm to read as range or volume.
- **Mechanics**: 14 full-bleed plates, first plate 2 f, then 4 f each (0.067 s, ~15 plates/s), 20 slots (14 + 6 repeats), hard switches, tiny internal drift only; entered on a peak-velocity cut (1.23 s) and exited by a hard cut (2.53 s) (M948); 13 card + badge pairs flipping instantly on a syncopated 4/2-f pattern (~9 swaps/s) over a 0.30 -> 1.0 scale track while outer words creep apart (M967); a 4-f ten-mockup stack (M947); services swapping every ~11 f (M955).
- **Use when**: you must show breadth without reading each item.
- **Eye carried by**: the fixed container; the rhythm.
- **Evidence**: M948, M967, M947, M955.

---

## 3. Choosing a transition

### 3.1 Decision table (by what changes)

| What changes between A and B | First choice | Alternatives | Numbers to start with |
|---|---|---|---|
| Nothing but state (same UI, new moment) | T1 hard cut on motion + T2 carried object | T18 one-frame ghost | cut at peak velocity; B starts mid-move |
| Ground (dark <-> light) | T3 effect becomes ground (bead -> disk, band, wash) | T15 cut hidden in a band; T5 4-f grey dip | bead x1.5-2.2 per 0.05 s, 17x; dip 30 -> 65 -> flat -> veil |
| Scale (different distance, same subject) | T14 scale cut + content jump in the same frame | T12 pull-back reveal with snap | 3.7x in 1 f; snap ratio 0.56-0.77 + 0.3-0.6 s tail |
| Subject (text -> UI, UI -> different UI) | T7 wipe that finishes in B (content-heavy) | T4 container replacement; T17 occlusion | feather 0.31-0.42, 0.56 s, painted in B's ground |
| Subject (text line -> text line) | T19 hard replacement | T8 clip-edge wipe | 1-f replace; clip sweep 5 f |
| Act (chapter, claim -> product, product -> claim) | T1 + T2 with one carried object (the chapter break is a ground change plus the carried object, never a number, index or label) | T15 ground flip; T16 glitch bridge | claim phase 1.5-3.0 s, product phase the same or longer |
| Brand -> product | T11 zoom-through into a logo detail | T12 pull-back reveal | x21.9 in 0.53 s, 3 blank frames, container zoom-out 0.62 s |
| Product -> brand/sign-off | T4 contraction + T16 glitch bridge + T1 | T14 scale cut to 3.5x slam | UI contracts to 0.53x, mark built in 7 f, name slams from 3.5x |
| Field/texture -> logo or number | T10 pixel dissolve with stepped coverage | T9 stair wipe | 90 -> 0% coverage in 0.33 s; 80 px steps |
| Words -> an icon that continues the sentence | T19 + gap-matching | T3 | gap equals badge width (M958) |
| Question -> answer/name | T8 two soft masks | T19 | erase front leads reveal by ~0.1 s |
| List/form -> result | T4 container replacement | T17 | 0.70 -> 0.64 W then full-size replace |
| Montage of styles | T20 strobe | - | 4 f plates, 2 f first plate |

### 3.2 Rules

**R3.2.1 No crossfades between scenes.** WHEN you leave a scene -> DO hard-cut it, wipe it with a feathered mask in the next ground, or let an effect become the next scene; fade only a single object (one headline line 0.75 -> 0.18 over 4 f, the last phrase linearly over 10 f, a ghost behind a new hero) or a single identity swap on a shared centre (icon dissolve 8 f, M973; dial and rings 8 f, M936) -- *because* "no cross-fades anywhere" holds in M941-M944, M913-M920 and the rest of the sample; the only whole-scene overlap is ONE 50% frame (M943). A fade is allowed where the object is the same and its motion continues across it.
**R3.2.2 Cut cadence.** WHEN you set scene or shot lengths -> DO inside a beat cut every 0.3-2.3 s (0.33 s on a beat grid, 0.36 s for item swaps, 0.7-1.3 s for stinger beats, 1.5-2.5 s for claim and product phases), let chapter claims run 1.5-3.0 s with the product phase the same length or longer, shorten scenes toward the end and let the last scene linger (1.70 / 1.50 / 0.80 / 1.44 s, M929) -- *because* rhythm is built from the pace of cuts (M929, M947 beats 1.30/1.07/0.70/0.43 s, M962, M953-M959).
**R3.2.3 Beat grid.** WHEN the film is music-led -> DO cut on a constant interval (10 f = 0.333 s for four consecutive cuts), make each state complete at the cut (dashes full length, labels present) and let secondary detail echo 1-3 f later in two waves (even ticks +1 f, odd +2 f); ~11-f drum for list swaps; syncopated 4/2-f pattern for reels (M962, M955, M967, M948). WHEN voice-led -> DO land onsets on the spoken word and let the wipe or reveal start before the word (wipe leads the voice by 0.16 s, wordmark reveal completes 0.16 s before it is spoken) (M925, M927, M926, M939) -- *because* the viewer hears the cut as part of the line.
**R3.2.4 Both sides planned together.** WHEN you write a transition -> DO fill one row of a handoff table before animating: A's last frame (object, position, scale, colour, blur, velocity), B's first frame (the same fields), the carried element, the cut type and the frame on which it fires -- *because* the cut works only if A and B were drawn together (M921-M929, M930-M938, M939-M946, M947-M959).
**R3.2.5 Transitions belong to the brand's own shapes.** WHEN you pick or design a transition -> DO build it from a shape that already lives in the film: a wave of the logo's own mark (stair-notched white, M946), a cell grid in the brand colour (M965, M968, M937), a dot or ring that is the brand (five-dot ring, M926; dot, M962), a bead along the device rim (M922), a glitch rect only if the brand is glitchy (M932), a stripe band (M965) -- *because* a generic wipe or slide-in reads as a template; the film's own geometry reads as authored.
**R3.2.6 One grammar.** WHEN the film's motion language is crisp steps (no smear) -> DO use T1, T2, T4, T9, T10, T14, T19 and put content change inside whips (T13 crisp version); WHEN it is smear -> DO add T6 and the blur-matched whip -- *because* mixed grammars read as different authors (see motion.md R4.1).

---

## Slop tells for this topic

| An AI default would | Do instead |
|---|---|
| Crossfade scene A to scene B for 0.5 s | Hard cut on motion; or feathered wipe in B's ground; or effect becomes B's ground (a fade only under the conditions in slop.md Part 1b) |
| Mark a chapter with a number, a title card or a corner label | A ground change plus a carried object; the viewer reads the break from the picture |
| Dissolve between cards or captions as the default join | A hard cut on a moving frame with a carried object (a dissolve that means something is the exception) |
| Cut when the last animation has settled | Cut at peak velocity or on an action peak; B opens mid-move |
| Fade to white (or black) to change the ground | Growing bead -> disk, a sweeping band, a 4-f grey dip, or a 0.5-0.7 s colour ramp timed to what leaves |
| Slide a generic wipe bar across | Wipe made of the film's own shape (stair wave, cell grid, ring, bead) |
| Zoom-tween into the next scene | One-frame scale cut + content jump in the same frame; or one-frame snap + tail |
| Fade the old headline out, fade a new one in | Hard replacement, backspace-style drop-outs without re-centring, or two soft masks with the erase front ahead |
| Dissolve a logo in over 20 f with opacity | Pixel/cell coverage 90 -> 0% over 0.33 s; or stems built over 7 f; or dive-through into a detail |
| Put a loading spinner between scenes | 1-f placeholder card/capsule, or the next container at full size in one step |
| Make each scene independent | Carry one object (caret, dot, card, headline, cursor spot, ground colour) and record it in a handoff table |
| Cut every 4 s on a pause | Cut every 0.3-2.3 s on a beat grid or on spoken words; last scene lingers |
| Add a glitch pass over the whole frame | Localized rectangles, <= 6 f, one hard cut inside, matched sizes of A's last and B's first object |
| Blur-cross-dissolve a zoom | Blur-matched cut: exit ends at 18 px, entrance starts at 80 px, resolves in ~8 f |


---

## FILE: references/type.md

# type.md: kinetic typography

See also: layout.md section 4 (type sizes by role) and section 0 (page chrome, no labels or kickers), motion.md (eases, smear, clocks), ui-demo.md (typing inside UI; the case), close.md (wordmark endings), sound-sync.md (cutting words to a voice), idea.md (metaphor bank for abstract words), judgment.md (scale is intonation), slop.md (copy and type patterns).

How words enter, hold, change and leave in a launch/explainer film, measured from 53 moments (IDs M913-M974). Use it to pick the entry mechanic for a line, set its timing, and decide how long it must stay readable. Placement and sizes are in layout.md; endings are in close.md.

Conventions. Time as `s (f@30)` (1 f@30 = 0.033 s; 2 f = 0.067; 3 f = 0.10; 5 f = 0.167; 6 f = 0.20; 10 f = 0.33). Source frame rates differ (24/25/29.97/30/60) so numbers are converted; where the source gave frames, the source fps is noted. Sizes in % of H (em). Rule format: **WHEN** situation -> **DO** decision -- *because* effect (evidence IDs). PRACTICE = extrapolation not in the sample.

---

## 0. Meaning on the word, and the voice of the copy

Sections 1-12 are mechanics: how words enter, move and leave. This section decides what a word should *do*. It is the difference between a film that sets type and a film that performs it.

### 0.1 Act out the meaning on the word

**WHEN** a key word has a physical meaning **DO** act it out on the type itself, so the viewer understands before they finish reading **because** a word that does what it says needs no explanation and cannot be mistaken for a slide. Examples to borrow the reasoning from, not the look:
- a bar slices the word "splitting" in two; the word "with leverage" widens its own letter-spacing; "more expensive" tightens; "heavier" sags under a weight;
- in a sentence like "we draw attention to something important", every word leaves except "important", which stays and scales;
- a word too big for the frame, so the camera has to pan across it to read it;
- the product performs *inside* the sentence: a toggle replaces the verb "complete" and flips to DONE; a prompt box opens in the gap between two words of the headline; a cursor drags a misplaced word into its place.
Use the film's one motion grammar and clock (director.md section 4) so the performance looks like the same hand, and do it for the one or two words that matter, not every line (the importance budget, director.md section 0).

**WHEN** the line names an abstract thing (a number of users, privacy, speed, "the top 1%") **DO** turn it into an object or quantity the viewer can count or watch (a hundred identical dots with everything dimming except one; a coin scanned into a ghost of dots; a grid of hundreds that keeps flowing past) **because** a counted or watched quantity is believed; a bigger number is not. Metaphor bank and the use-each-once rule: idea.md.

**WHEN** the claim is a consequence **DO** show the consequence on the type or beside it (a line crosses a threshold and a notification fires) rather than writing the claim large (ui-demo.md, the case).

### 0.2 Statement lines

**WHEN** a statement is centred on one line **DO** pace it to speech and keep its position fixed (layout.md R1.1), and keep the second visual voice (the product, an object, a cursor) moving behind or beside it **because** a centred line works only as a spoken beat. Centred line after centred line on a flat ground, each held, is a slide deck in a different order. Never a title plus a sub-line plus a kicker (layout.md section 0). Scale is intonation: the smallest line in a film can be the aside ("(this is a big one)" set small), and the biggest is the word that would be said loudest; spend the giant size once, and let the ending get smaller.

### 0.3 Voice of the copy

**WHEN** you write or choose any on-screen line **DO** write it the way the brand speaks (inventory row "voice", brand.md section 0.5), then cut half **because** the copy was often the best part of AI-made films and the rules silenced the writer: protect it. Sentence case with a full stop reads as a person ("It's done."); Title Case Benefit Lists read as a template. A sentence-length line with an aside, a parenthesis, a small joke is allowed when it is the brand's voice. Real UI text is more believable than marketing text: introduce a feature *where the user will meet it* (a new tab typing itself into the real nav; the camera pushing into the real "Share" button until it is the headline) rather than with a headline that describes it. Use the brand's own official line verbatim when one exists.

**Copy tells** (each one marks the line as machine-written; rewrite or delete):
- "Not just X. It's Y." and "More than X, it's Y."
- Triplets of one-word sentences ("Faster. Smarter. Yours.") and slogan triplets of any kind; benefit trios.
- "Unlock your potential", "Meet X", "Introducing the future of", "superpowers", "seamless", "effortless", "reimagined", "all-in-one".
- On-screen disclaimers and apologies ("illustrative", "fan-made"); production notes as text.
- A chain of puns on the brand's name; the name's dictionary meaning as the headline.
- Invented numbers, users, testimonials ("12,000+ creators"); a stat that nothing on screen backs up.
- A line that could be pasted into any other launch film unchanged.

### 0.4 Headline typing is banned

**WHEN** a headline, claim or opening line appears **DO** use whole words on the speech rhythm (sections 2-3); letter-by-letter typing with a caret is for the product's **own input field** (a prompt, a message being composed) and nothing else. There is no narrative exception: a test film typed its opening headline ("typed, because the film is about typing; the caret dies") on an empty flat ground, justified it in its own storyboard, and it was rejected as slop. A justified exception is still a fail. If the product genuinely is typed into, type *its* field inside the product's UI, not the film's headline (slop.md Part 1b, typewriter row).

---

## 1. The type system

| Property | Rule | IDs |
|---|---|---|
| Family | One family for everything: the brand's own face when its site loads one (grotesk, humanist or serif); a neutral grotesque (Inter-class) is the measured default when the brand has none (the corpus is all Inter-class) | all films; brand.md section 2 |
| Weight | 400 default; 350-450 on pale grounds; 450-550 headlines/names; 600 only on a wordmark; 650 only on a single word, pill or UI label; 900 only as a blurred hero-counter entrance (signature) | M930-M938 (400/450/480), M956 (650 headline), M968 (650 name), M967 (550) |
| Case | Sentence case or lowercase; keep proper nouns/abbreviations; wordmarks lowercase. No tracked-caps labels, kickers or taglines (layout.md section 0) | M964, M920, M929 |
| Tracking | display -1.5% to -5.5% em (e.g. -3 px at 54 px; -2 px at 54-62 px; -1.7 px at 82 px; -6 px at 154 px); small UI normal; ident small -0.4 px | M930, M927, M967, M968, M962 |
| Ink colour | charcoal (#383837, #20201E, #5D5E5C, #171719), not pure black; pure black only on the hero figure or wordmark; white on dark | M936-M938, M947, M953, M973 |
| Secondary words | dim grey for connectives ("and" #A6A09E never turns white), light grey (#8B8F90) for subtitles | M967, M916 |
| Second face | at most one per film, as a deliberate second voice (a serif against a sans UI for one emotional line, a pixel/stepped face for a name); never a lone serif-italic accent word dropped into a sans line (a 2023 reel habit, slop.md N12). If the brand's own heading face is a serif it is the headline voice everywhere, not a second face | M914, M916, M920, M933, M953 |
| Mixed weight in a line | one signature only: heavy numeral next to regular words (N% at 16% H vs words at 7.5% H) | M955 |
| Glow | dark grounds only: soft grey glow beneath words (16 px on bright rows); stronger on the key word | M913, M917, M920 |

**R1.1** WHEN you choose a film's motion grammar -> DO pick smear or crisp steps once and hold it (motion.md R4.1, R4.2); the mechanics below say which suits each (3.6 hard step is the crisp one) -- *because* mixed grammars look like different authors.
**R1.2** WHEN you choose a film clock -> DO set one per moment (motion.md R5.1, R5.2); type is quantised with the rest (words land on even frames in an on-twos film) -- *because* mixed step rates read as a bug.
**R1.3** WHEN you need emphasis without bold -> DO change size, colour on one word, or a second face (section 6) -- *because* bold reads as template (M930-M938, M962-M969).

## 2. Whole-word builds

### 2.1 Onset cadence

Gaps between word onsets (converted to seconds):

| Situation | Gap s (f@30) | Pattern | IDs |
|---|---|---|---|
| Fast hook, inside a phrase | 0.07-0.12 (2-4) | steady or accelerating | M947 (.03/.04/.06/.07, loosening), M956 (.06-.10), M920 (.13/.08/.09), M938 (.12/.08/.12) |
| Standard headline | 0.12-0.20 (4-6) | accelerating toward the end | M936 (.20/.20/.12/.12), M921 (.10-.12), M941 (.17), M929 (.17/.27/.27), M967 (.13/.20), M914 (.20/.16) |
| Voice-led, thoughtful | 0.25-0.40 (8-12) | irregular | M964 (.33-.38), M927 (.57 then .23), M958 (.27/.16/.17), M917 (first words .50/.42, later words .12) |
| Before the payoff/stinger word | 1.5-2x the base gap (e.g. 10 f@60 = 0.17 s vs 6-7 f = 0.10-0.12 s) | one longer gap | M921 |
| 1 word per 2 f when stacking identical-role words | 0.067 (2) | drum | M955 |
| Listed items one after another (rows tied to voice) | 0.7-1.0 | on the spoken word | M925 |

**R2.1** WHEN you time a phrase -> DO set each onset where the spoken syllable lands (voice-led films: M925 rows at 0.07/0.83/1.74/2.74 s, M967 words at .07/.33/.47 then 2.33/2.47/2.67; M926 wordmark reveal completes 0.16 s before the spoken name) and spread gaps like speech: accelerate toward the end (5,5,3,3 f@25) or slow on the last word (4 then 6 f@30) -- *because* the viewer hears the headline as a list and the line is visibly still being formed (M936, M967, M947).
**R2.2** WHEN no voice exists -> DO use base gap 0.07-0.12 s for a hook, 0.12-0.20 s for a standard headline, and add +-40% jitter in a speech pattern (never a constant interval) -- *because* a metronome gap reads as a template (PRACTICE derived from the table; M921/M936/M947 show non-uniform gaps).
**R2.3** WHEN a technical ident cuts through states -> DO use a constant interval (10 f = 0.333 s, four cuts in a row) -- *because* the constant cadence is the music grid; this is the one place uniform gaps are right (M962).

### 2.2 Entry offsets and curves

**R2.4** WHEN a word enters -> DO start it offset and decelerate (`M.ease.softLand`; hero first word `M.ease.snapSettle`), no overshoot, no opacity ramp:
- vertical rise: 0.03-0.07 H below (M941 .07, M967 .03-.04, M958 .10 -> .04 -> .03 as the line speeds up), up to 24% H for a big rise (M929: 173 px, shrinking per word 24/18/13/13% H; M938 .16/.13/.13/.07 H);
- horizontal: 0.03 W to the entry side or 16-35 px (M920 +35/+12/+4/0 px over 3 f; M964 16 px; M936 pops right of slot then slides left);
- curve: 59% of travel in 5 f (0.17 s), 80% by 10 f, 91% by 16 f, tail 0.4-1.2 s (M929), or decay 0.6-0.72 per frame = 90% in 5 f@24 (M964, M969);
-- *because* the fast head gives energy, the long tail keeps the line alive, and shrinking offsets make the build accelerate toward the last word (M929, M938, M941, M958, M964).
**R2.5** WHEN a word is added to a held line -> DO either re-centre the line each time with +12 to +32 px of extra gap closing 50% in ~7 f (M921: 18 -> 13 -> 9 -> 5 -> -2 px; the final stinger word +32 -> 21 -> 13 -> 9 over 25 f) or lay out final slots first and never re-centre -- *because* re-centring makes the line breathe; fixed slots keep boxes, loops and inserted badges aligned. Decide in section 3.9.
**R2.6** WHEN you need to avoid fades -> DO fade only inside a blur-resolve (section 3.4), as an exit paired with motion (section 5) or the last phrase to black (10 f linear: M920) -- *because* a plain opacity 0 -> 1 reads as slideware (M920, M921, M938, M947). "Almost nothing fades" is the default, not a ban: a calm brand's voice, a dissolve that *is* the meaning (privacy, forgetting) or a blur that copies a real focus pull may fade (slop.md Part 1b).

## 3. Entry mechanics seen

### 3.1 Rise with smear
- M929 @30: onset gaps 5/8/8 f; vertical smear kernel 20/14/15/10 px -> 4 -> 2 -> 0 in 3 f, plus gaussian 2 -> 0.7 -> 0.25 -> 0 over 6 f, down-trail copies at .22/.12/.06 opacity; RGB split (cyan/yellow/blue, +-10 px) on the first word only, f0-f9; flat rectangles step every 2 f for glitch (0-0.37 s).
- M938 @25: rise .16/.13/.13/.07 H, grey #BFBFBF -> #808180 -> #353635 in 2 f, settle ~15 f (0.6 s). M941: rise 0.67 s, grey #B8B8B8 + 1.5 px blur -> black in 0.33 s, 5 f stagger.
- **Choose when** the line has 3-5 distinct words, a building/adding sense (rising = adding), light or neutral ground, and the film runs smear grammar or a calm stepped one (M929, M938, M941, M958, M967).

### 3.2 Pop whole with x-decay
- M964 @24: whole word on one frame, offset 16 px to the entry side, x decays x0.6/frame, line slides left so the group stays centred.
- M936 @25: 1-frame pop right of slot, decelerates left on its own track (first step ~33 px/f for the biggest), colour ramp dark -> light across the line (#3A3A38 ... #969795) so later words fade "into the future".
- M920 @24: start +0.03 W right, 24-30 px horizontal smear on f1 (strongest on the longest word), row drifts left 1.1-1.5 px/f while held. M917: 10-20 px horizontal smear, slides 14-30 px left, sharp in ~5 f, earlier words shoved left.
- M921 @60: 1-frame hard cut with zero smear, +18/+32 px extra gap, the whole phrase leaning left (-88 px = 6.9% W over 1.1 s).
- **Choose when** the line is a spoken sentence (voice-led hook, claim lines) -- the pop is the speech beat. Use smear only if the film is in smear grammar.

### 3.3 Start oversized, shrink
*Runtime:* `M.words(..., { words: (i, w) => (i === last ? { dist: 160, scale: 1.4 } : null) })` makes the thesis word enter bigger and further than the others (runtime/README.md, Words).
- M947: first word 0.39 H (ink .58 W), 6 px blur -> 0.09 H in 0.30 s (about 86% of the shrink in the first 8 f, tail 0.27 s); the second phrase lands at about 2x frame width (0.33 H ink), .90 W -> .66 -> .49 -> .45 W -> settled 0.09 H over ~0.4 s. M953: red words 1.44x converge to one line in 0.5 s, then keep shrinking -9% in 0.63 s. M917: first word 1.94x, pink -> white, 1.94 -> 1.31 (0.27 s) -> 1.025 (0.56 s) -> 1.0 (0.73 s). M968: typed word cap 0.49 H -> 0.33 H step by step. M937: thesis word .91 W then collapses (section 11).
- Reverse variant: M967 act-two words enter small (0.73 scale, accent colour) and grow to 1.0 white in 0.2-0.33 s (about each word's own slot centre), after an act-one squeeze and hard cut.
- **Choose when** the word is the film's first word, the thesis, or the payoff; it lands like a hit and never bounces. This is an *arrival* (decelerating from oversize) used once, not a giant cropped first word in every film: that is the house style of one over-used generation (slop.md N15). Give the word a cause or a surface, and spend scale once.

### 3.4 Blur-resolve in place
- M920 @24 (CTA): opacity .12 -> .3 -> .65 -> .9 -> 1, blur 8 -> 6 -> 4 -> 1.5 -> 0 px, 4 f each = 0.17 s per word, words back-to-back, no motion.
- M919 @24 (status): per word 12 px blur, 0.1 opacity -> sharp in 4 f, back-to-back. M916: subtitle words from dark blur, 0.09-0.13 s each. M936: second phrase 0.9 opacity, ~5 px blur, sharp within 4 f while sliding left; the unit label fades up from 0.12/5 px over 0.28 s with no slide. M956: header 0.08 -> 1 opacity, blur 5 -> 0 over 0.33 s while sliding down. M955/M958: pale coral + 2.5-4 px blur -> black in 0.10-0.20 s.
- **Choose when** the text must not move (fixed layout, camera already moving), for status/log lines, CTA words, and secondary text.

### 3.5 Per-glyph variety inside one line
- M930: first word glyph by glyph (about 1 glyph/f, blur 10 -> 1.2 px in 0.27 s, cold blue -> white in 0.30 s), each glyph on its own slide, lift or jump path; second word whole with 45 px blur; third as scattered fragments (not sequential) whole by 0.17 s later.
- M927: one word as a scrambled glyph flash (1 glyph per f in the accent, white in ~0.2 s). M916: letter roll (each glyph blurs-and-drops 0.03 H for 2 f, 0.08 s apart). M947: a 11-letter word assembles out of order in 0.23 s, letters contracting inward. M937: a 10-letter final word appears 4 letters at once, then +1 letter per 3 f, left-anchored in its final centred slot.
- **Choose when** one word in the line must differ (the claim word, a proper noun) or when a long film would otherwise repeat the same word-pop; "variety inside one line avoids the typewriter-title look" (M930). Signature move: use rarely.

### 3.6 Hard step, zero ramp
- M921: 1-frame cuts, no opacity ramp, no smear, drift continues through the hold; energy comes from plates behind the type. Choose for crisp-step films, fintech/technical, very short holds.

### 3.7 Wave typing per glyph
- M974 @60: each glyph lives 14 f (0.23 s): opacity 0 -> 1 in 0.05 s; vertical offset +25, +24, +21, +14, +7, -2, -12, -24 (peak at age 7 f = 0.117 s), then -18, -12, -6, 0 (age 11), +2, 0 (age 14); x slides in from +15 px over 12 f; colour #7655CE -> ink in 17 f; amplitude 0.035 H; no blur, no cursor; onsets ~45 chars/s for the first 27 glyphs, then slowing to 2-4 f per glyph. Choose for a long prompt in a container wider than the frame, with the whole UI panning as one group.

### 3.8 Colour sweep through glyphs
- M967: recolour band of 4-5 glyphs, 2 glyphs per 2 f, repeating 1.27 s later while the line shrinks. M920: a 130 px band at 55 px/f, period 0.708 s. M919: two shimmer sweeps of a masked brighter copy, band .23 W, 0.42 s each, 0.21 s gap. Choose for "alive while held" or an agent "thinking" state (no spinner).

### 3.9 Fixed slots vs re-centring

| Choose | When | IDs |
|---|---|---|
| Re-centre the line on every new word | 2-5 words, centred, the line is "being said"; baseline wave allowed (M947 first word walks .42 -> .24) | M921, M947, M962, M964 |
| Fixed slots, no re-centring | Later elements depend on geometry: selection boxes, loops, reticles, a gap that opens for a badge, survivor words after a drop-out, lines longer than 6 words | M914 (survivors stay put), M934 (6 words, 3 f apart), M956 line 2 starts at final x, M967 (each word scales about its slot centre), M937 |
| Left-anchored, grows rightward | Typed UI text | M937, M969 UI field |
| Right-aligned around a still caret | A numeric field | M923 |

## 4. Accent colour on arrival

**R4.1** WHEN a new word arrives and deserves attention -> DO give it the film's one accent for 0.04-0.33 s (sweet spot 0.13-0.28 s), starting on its first frame and decaying to ink; the line is monochrome at rest -- *because* colour then means "this is arriving".

| Frame clock | Duration | IDs |
|---|---|---|
| 24 fps stepped | 1-2 f flash, cycling colours (each word a different flash; single-film signature, use rarely) | M966 |
| 30 fps 2-f holds | 6 f (0.20 s) accent -> white; the connective word goes grey, never white | M967 |
| 60 fps smooth | 0.28 s linear violet -> ink; per glyph | M973, M974 |
| 25-30 fps smooth | 0.13-0.33 s: grey -> black (M941 .33 s), red -> charcoal (M958 .13-.20 s), cold blue -> white (M930 .30 s), 2 f dark -> light (M938), mint 4-6 f -> white (M927) | M927, M930, M938, M941, M958 |
| Slow tint tied to a long tail | accent -> ink over 1.2 s on the last word only | M929 (last word: #177253 -> #12513D at f26 -> ink f36) |
| Luminance instead of hue | 4 stepped opacities 30/50/75/100% (grey #A9AAA0 -> #10110B), 3 f apart | M934 |

**R4.2** WHEN you pick the arrival colour -> DO use the film's single accent (never a new hue per line) and keep a second signal colour only for "done" (green) -- *because* hue is meaning (M913-M920, M929, M967).
**R4.3** WHEN a typed glyph appears -> DO tint the newest 1-3 glyphs for 1 f (M956 red, M914 bright #F5E8FF with 1-2 ghosts, M966 each glyph for 1 f) -- *because* the leading edge shows where the writing is.

## 5. Phrase replacement

**R5.1** WHEN one phrase replaces another -> DO make exits faster than entries and overlap them by about 2 f: exit one word per frame, each 3-4 f (up 0.07 H, fade to #CCC), entries 2-3 f apart settling over ~15 f (M938: in 0.00/.12/.20/.32 s, out 1.00/1.04/1.08/1.12 s, next phrase entering 1.16-1.60 s) -- *because* the eye keeps reading momentum, no dead frames.
**R5.2** WHEN the replacement is a prompt metaphor -> DO drop leading words in single frames without re-centring survivors (M914: .84 s and .88 s), then add the new words to the right (.92/1.08/1.24 s) -- *because* it reads as backspace-and-retype.
**R5.3** WHEN a phrase ends a thought -> DO hard-swap in one frame (M920 at 1.67 s; M921; M929 at f51 after a wind-up) -- *because* the cut is the beat.

| Exit | Numbers | When | IDs |
|---|---|---|---|
| Hard vanish in steps | words 2 f apart (1.42/1.50/1.58 s @24) | short phrase, crisp grammar | M964, M914 |
| Clip-edge wipe | a clip edge sweeps L->R through the glyphs (cutting mid-glyph) while the group slides the same way, 5 f, accelerating (clip fraction .94/.87/.76/.33/.23/0) | removing a typed line | M962 |
| Wind-up then hard replace | nudge right 0 -> 95 px (7.4% W), scaleX 1 -> .923, last 8 f accelerating 13.7 -> 95 px/f, 24 px smear, replace on f51; or lean-out 7 -> 14 px/f in the last 2 f | line pulled out before the cut | M929, M921 |
| Shrink into centre | .55 W -> .28 W -> gone in 0.24 s | oversize/central words | M947 |
| Centre-outward mask wipe | first word erases from its right, second word from its left | two-part phrase | M947 |
| Scramble + hard switch | glyphs rotate +-12 deg -> 39 deg, recolour grey, hard switch | letter ring becoming a title | M947 |
| Staged L->R fade | 4-5 f per word, blur up to 8 px on the last two, 0.56 s total | phrase before a number | M936 |
| Drift up + fade | line drifts up 26-42 px accelerating, line 1 fades #93958A, #C2C3B8, gone; line 2 stays black | claim line before a hard end | M934, M938 |
| Two soft masks | erase front L->R runs ahead of the reveal front by ~0.1 s; leading edge 25-45 px | question -> name | M926 |
| Backspace one letter per 2 f | R->L, remaining letters do not re-centre | brand name erased as a mark transforms | M968 |
| Fade to black (last phrase only) | linear 10 f, one fully black frame | before an avatar-built lockup | M920 |

**R5.4** WHEN you must fade a word -> DO pair the fade with outward motion or a replacing icon (M958: 90% -> 5% over 9 f while phrases push out and badges grow) -- *because* the eye tracks an object instead of seeing a gap.

## 6. Key-word emphasis

| Device | Numbers | Metaphor/film | IDs |
|---|---|---|---|
| Selection boxes | solid rect behind a word 4-5 f each (0.13-0.17 s), one empty frame between boxes, word dims (not inverts), hard cut in and out, fired the instant the line is complete | prompt/text-selection (product mechanic) | M930 |
| Hand-drawn loop | 5 px stroke, round caps, ~9 held poses at 2-f holds on a 12 fps clock over 0.75 s, drawn from under an object, held ~0.7 s, exits as a new curl, behind text and card | editorial/hand-made | M933 |
| Reticle box | 4 thin lines drawn by travelling dashes in sequence over ~0.37 s, locked to the line's drift | technical/lock-on | M927 |
| Accent word | accent colour on the argument noun; rest in ink; or a larger size (10-40%); a different face only as the film's one deliberate second voice (section 1) | any | M914, M932, M936-M938, M953 |
| Size jump | the key words enter 1.44-2x larger and converge to the line (or numerals 2x the words) | any | M947, M953, M955 |
| Gradient clipped to the glyphs | one word only | "AI" moment | M947 |

**R6.1** WHEN a line has one claim word -> DO choose one device by metaphor: selection boxes for a product-mechanic film, loop for editorial, reticle for technical, accent colour/size for the rest; never combine two on one line, never an underline or glow -- *because* the highlight must say which word is the claim without becoming a second object (M930, M933, M927).
**R6.2** WHEN you time the highlight -> DO start it when the line is readable (selection boxes at completion; loop 0.6 s after the words are readable; M930, M933) -- *because* the sentence is read first, then marked.

## 7. Headline typing versus prompt typing

**R7.1** WHEN a headline or claim appears -> DO use whole words (sections 2-3); type only where the film shows a prompt or a person composing in the product's own input field (a brand name typed as an ident is a rare signature move, M962, M968; never a headline) -- *because* letter typing makes titles look like a terminal; word pops match speech (M920, M936, M964, M934). Section 0.4: a narrative reason is not an exception.

| Typing class | Speed | Where | IDs |
|---|---|---|---|
| Content the viewer must read | 14-30 chars/s, 1 char/f with 1-f holds, irregular | prompt, ident title | M928 (30), M931 (21-24), M949 (about 20), M962 (14 with pauses), M969 headline (1 char per 2-4 f) |
| Long prompt / result / status where reading is not the point | 70-85 chars/s in bursts of 3-6 chars/f | UI field | M914 (3.4 chars/f, 85/s), M919 (3.4/f), M935 (84/s result), M956 (70/s), M969 UI (~37/s) |
| Wave typing | ~45/s start, slowing at the end | box wider than frame | M974 |

**R7.2** WHEN you author a typing rhythm -> DO write it by hand: bursts of 1-f letters, a 6-10 f pause after a space (first word + space held 10 f, first three words + space held 6 f at 30 fps, M962), skipped intermediate states (a 2-letter prefix never shown, a 2-letter word arriving as 2 chars at once, a lone leading letter never shown before its 2-letter prefix, a 2-letter ending landing together: M949, M965, M969), a slower last word (letters every 3 f after fast whole words: M966, M969) -- *because* a metronomic char per frame is the clearest slop tell.
**R7.3** WHEN you animate the caret -> DO: show it 0.04 s before the first character and keep it on the last glyph (M914); never blink during typing (M949 jumps with each glyph and exits in 1 f; M956 and M935 steady 2 px; M923 stationary with the value growing to its left); blink only in idle waits after typing, on its own clock (M914 windows [2.44-3.44), [3.76-3.96), [4.24-4.52); M969 UI caret on its own clock); omit it entirely if the field is a result (M928, M942) -- *because* a blinking caret during typing belongs to a terminal.
**R7.4** WHEN a centred line is typed -> DO re-centre on every event and move a carrier object with its right edge (M962 dot steps +0.10 W across 18 chars, even on space-only steps; M969 caret derives x from live text; M949 line slides left, accelerating .006 -> .027 W per step) -- *because* it reads as composing now.
**R7.5** WHEN a typed UI line grows -> DO step the camera or scale during typing so the target is already bigger (M914: 1.6x -> 1.5x drift, one-frame x0.77 contraction at 2.84 s, regrow to 1.13x for the click); hard-cut scale in the same frame as a content jump (a multi-word tail appears at once, M949) -- *because* the cut reads as editing, not two events.
**R7.6** WHEN you type user copy -> DO proof it first; films shipped with typos kept from source (M917-M919, M949, M956, M959) -- PRACTICE: a typo in your own copy is not a style.
**R7.7** WHEN a prompt ends -> DO end without a final period if it is a prompt (M919) and hold ~0.5-0.6 s with a blinking caret before the cursor moves (M919: 1.38-2.1 s; M935 steady caret 0.5 s then it vanishes).

## 8. Counters and numbers

**R8.1** WHEN a hero number "arrives" -> DO roll one value per frame with step sizes decaying to the end, 15-23 steps in 0.5-0.9 s, never an eased tween of the digits:
- M954: 16 values in 0.5 s, steps .75 .81 .85 1.78 1.84 .90 .88 .85 1.56 .69 .61 .95 .32 .20 .07 -> lands $100.00; edge glyphs ($ and last 0) stay ~12 px blurred while centre digits sharpen; pull back .91 -> .63 W in 0.20 s.
- M958: 2.71 -> 522.14 over 0.93 s in 23 events (3.8, 6.0, 8.8, 12.6, 18, 26, 40, 65, 94, then decaying 77, 33, 49, 23, 16, 13, 8 ... .45).
- M936: 29:08, 29:17, 29:25, 29:34, 29:42, 29:51, 30:00 in 7 f (+8.6 s per step, reads as time-lapse); size grows 0.12 -> 0.22 H over 0.4 s while colour/blur resolve (#E4E4E4 + 5 px blur -> #5C sharp -> #000 one beat after landing); hold 1.24 s; label fades up 0.2 s after it lands. 1 -> 5 counter: 1 f per digit (40 ms), size +12%/f, last digit reaches size one beat later.
-- *because* uneven decaying steps look measured; the last 3 frames barely move so the value lands instead of stopping (M936, M954, M958).
**R8.2** WHEN you need a step-based value -> DO skip values and hold 1-3 f per value (M955: 2, 3, 4, 6, 7, 8, 9, 10%, 5% skipped; ticks +1/+2 every 1-3 f for the token counter) -- *because* smooth tweens look like presets.
**R8.3** WHEN a counter or progress ring is the finale -> DO decelerate (3.1 pts/f -> 0.5 pts/f), park on 99 for 5 f (0.083 s at 60 fps), land 100 without flash, keep scaling the card through the last frame (M924) -- *because* the last 1% becomes suspense.
**R8.4** WHEN you choose how a number lands -> DO decide by role: **hero claim** ends on a round value (100.00, 10%, 30:00); **product data** ends on a specific un-round value (522.14, 119, 112/500, $194.67) -- *because* round reads as a claim, un-round reads as real (M954, M955, M958, M923, M936).
**R8.5** WHEN a number is proof texture, not the claim -> DO show it complete at onset, no count-up (view counts, metrics: M917, M919) -- *because* counting calls attention to a number nobody is asked to read.
**R8.6** WHEN a number is too large to count -> DO resolve the final value left to right through 12-15 px squares and ASCII glyphs (final value from frame 0, size 96 -> 176 px, crisp in 0.70 s), hold ~0.47 s, dissolve from both ends toward the middle in 0.33 s (M945) -- *because* it shows magnitude without a ticking counter.
**R8.7** WHEN two quantities are compared -> DO render them at the same height (hero numerals 0.22 H), keep the sentences at 6.5-8% H, reserve pure black for the figure, and leave the second figure cropped and moving (6 slides left at -11, -12, -19, -30 px/f while the unit enters at -70, -62, -54 px/f) -- *because* equal weight reads as fair; motion at the edge implies more (M936).
**R8.8** WHEN several numbers change off one control -> DO move all of them every frame on `M.ease.softInOut` (M923: four numbers over 50 f@60 off one handle, no overshoot) -- *because* viewers read cause and effect without text.
**R8.9** WHEN a number is the hero -> DO grow and sharpen while it counts; hold solid 0.5-1.24 s depending on whether it is one number or a figure with a label -- *because* growth sells impact and the hold makes it a fact (M936, M945).

## 9. Identity and name morphs

**R9.1** WHEN one name must become another -> DO flip per glyph left to right at 2-2.4 f@60 (0.033-0.04 s) per glyph, keeping a fixed left anchor so the eye never travels: the outgoing glyph squashes up to a hairline at y .49 in 0.05 s, the incoming grows from a hairline at y .54 to full in 0.10-0.13 s, two thin strokes at different heights visible mid-swap; outgoing glyphs shift black -> #594390, incoming start dark violet and brighten to #7454D9 -> ink (M973).
**R9.2** WHEN a second flip follows -> DO add an anticipation spread (slots fan right +26% over 0.19 s, `M.ease.softLand`) before it; the outgoing word squashes away in place at the expanded positions (0.83-1.02 s), no slide, no fade; the new word's glyphs arrive violet and darken L->R (M973) -- *because* the viewer sees both names from one lockup.
**R9.3** WHEN a word changes identity inside a line -> DO swap per letter (3.42/3.46/3.54/3.63 s), each blurring and dropping 0.03 H for 2 f, the new glyph arriving with the roll -- *because* the mechanism is visible, so the morph feels built (M916).
**R9.4** WHEN a question becomes a name -> DO run two independent soft masks (erase front L->R ahead of reveal front, mint 25-45 px leading edge, ~0.1 s empty gap), the wordmark revealed in place, the mark sliding back over the text as the name's tail (M926). Never crossfade.
**R9.5** WHEN a ring of letters becomes a title -> DO scramble, hard-switch to exactly the glyph count, start two glyphs at +-90 deg and unwind over 0.30 s on `M.ease.softLand`, no elastic (M947).

## 10. Reading time

Observed holds (fully assembled to departure) and total life:

| Words / chars | Assembly s | Full hold s | Life s | IDs |
|---|---|---|---|---|
| 3 w / 18 | 0.22 | 0.92 | 1.13 | M921 |
| 4 w / 15 | 0.36 | 0.48 | 0.84 | M914 phrase 1 |
| 3 w / 16 | 0.32 | 0.60 | 0.92 | M914 phrase 2 |
| 4 w / 19 | 0.70 | 0.50 | 1.70 (incl. 0.5 s wind-up) | M929 |
| 5 w / 26 | 0.30 | 1.00 | 1.34 | M920 phrase 1 |
| 4 w / 20 | 0.29 | 0.83 | ~1.1 (+0.42 s fade) | M920 phrase 2 |
| 3 w / 14 | 0.71 | 0.42-0.71 | 1.42 | M964 |
| 2 w / 14 | 0.44 | 1.00 | 1.44 | M938 |
| 3 w / 20 | 0.83 | 1.00 | 1.9 | M941 |
| 5 w / ~28 | 0.64 | ~0.45 | ~1.1 | M936 |
| 6 w, 2 lines | 0.75 | 1.66 | 2.4 | M934 |
| 8 w, 2 lines | n/a | ~2.0 | n/a | M933 |
| single number | 0.70 | 0.47-1.24 | n/a | M945, M936 |
| list of 8 lines | n/a | 0.8 | n/a | M939 |

**R10.1** WHEN you set a hold -> DO use: floor **0.45 s** after the line is complete (only with voice carrying it), comfortable **0.2 s per word** for 2-5 words (3 words 0.6-0.9, 4 words 0.8, 5 words 1.0), **1.7-2.0 s** for 6-8 words on two lines (about 0.25 s per word), single number **0.5-1.2 s** -- *because* viewers read along as words arrive, so total life per phrase runs about 0.25-0.35 s per word (derived from the table).
**R10.2** WHEN several phrases follow -> DO shorten scenes then let the last linger (phrase A 1.7 s, phrase B 1.5 s, icon 0.8 s, wordmark 1.44 s: M929); the second phrase may hold only 0.17 s if the same sentence continues (M929 phrase B).
**R10.3** WHEN the copy is texture (UI text 9-14 px) -> DO give it no reading time -- *because* no one is asked to read it (M913, M939).

## 11. No dead frame while holding

**R11.0** WHEN a line holds -> DO make sure one thing on the frame is alive (the line's own drift, a caret, a counter, a camera creep, light moving on the ground); a *designed breath* of 0.6-1.5 s with a reason you can state (a beat before the payoff word) is wanted and may rest more quietly -- *because* the rule is "no dead frame", not constant motion (director.md section 6).

**R11.1** WHEN a held line has no new event -> DO keep it moving along one axis or scale:
- lateral drift: -88 px = 6.9% W over 1.1 s (M921), 0.01 W per 0.44 s (M914), ~0.02 W over a 1 s hold (M920), 1.1-1.5 px/f@24 (M920);
- shrink: -9% in 0.63 s (M953), 0.55 -> 0.53 W in 1 s (M947), 5-10% per second as a default;
- big word: slow shrink 18% in 0.6 s, then accelerate (M937);
- vertical creep: 0.02 H over a 1.24 s hold (M936); parallax drift 0.07 W/s on a ground (M964);
- last frames before a cut: accelerate 2-5x (7 -> 14 px/f in the last 2 f, M921; 13.7 -> 95 px/f over the last 8 f, M929)
-- *because* a locked line reads as a slide, and the lean-out makes the cut feel pulled.
**R11.2** WHEN the end of a phrase is a hold -> DO keep something alive under it: counters ticking (M955 token counter 69 -> 119 across 1.87 s), a mascot blink, a rotating dial at ~14 deg/s (M936), a tile drift, an orbiting rim highlight -- *because* the headline can stay static while the scene lives.
**R11.3** WHEN a true static hold is allowed -> DO restrict it to the moment after a payoff lands (0.67 s on a name lockup M968; headline 0.67 s with a solid caret M969), never mid-phrase.

## 12. Decision table: if the line is X, use mechanic Y

| If the line is... | Use | Timing | IDs |
|---|---|---|---|
| The first word of the film / the thesis noun | start oversized, shrink (3.3) | 33% H, .91 W, 0.30 s to land, then slow shrink | M937, M947 |
| A spoken hook sentence, 3-6 words | pop whole + x-decay (3.2), re-centred | 0.07-0.20 s gaps, accelerate | M920, M936, M964 |
| A calm 3-5 word headline | rise (3.1) | 0.12-0.27 s gaps, offsets shrink | M929, M938, M941 |
| A technical/fintech statement | hard step (3.6) with drifting phrase and busy background | 0.10-0.12 s gaps | M921 |
| A status/log line of an agent | blur-resolve per word (3.4) + shimmer (3.8) | 4 f per word | M919 |
| CTA words | blur-resolve in place (3.4) | 0.17 s per word | M920 |
| A second phrase meant as a reply | change axis: first rises, second slides in from the right with 3 f anticipation | peak 3.2% W/f | M929 |
| A claim with one key noun | accent colour or loop/box (6) | box 4-5 f; loop 0.75 s | M930, M933, M936 |
| A prompt in a UI | typing (7): content 14-30 cps, long/result 70-85 cps | caret 0.04 s early | M914, M919, M949 |
| A very long prompt in a wider-than-frame box | wave typing (3.7) + pan | ~45 cps | M974 |
| A hero number | per-frame decaying steps (8.1), growth + sharpen | 0.5-0.9 s, hold 1.24 s | M936, M954 |
| A huge number (1,000,000) | pixel/ASCII resolve L->R (8.6) | 0.70 s, hold 0.47 s | M945 |
| A name that changes | per-glyph flip with fixed anchor (9) | 0.033-0.04 s per glyph | M973 |
| A word that differs inside a line | per-glyph or scattered fragments (3.5) | ~1 glyph/f | M930, M927 |
| A two-act headline | squeeze old act (scale .98 -> .91 -> .74 -> .30 over 4 steps, +-1 px strip jitter 0.4 s), hard cut, new bigger words from 0.73 scale in accent | gaps 4 then 6 f | M967 |
| A line that must leave | exit faster than entry (5), overlap 2 f | 3-4 f per word | M938 |
| A list tied to voice | whole word + icon, 3 f slide 12 px, onset on the spoken word | 0.7-1.0 s apart | M925 |

---

## Slop tells for type

| An AI default would | A designer does |
|---|---|
| Fade every word in (opacity 0 -> 1), then fade out | Hard step, rise with a 5 f head and long tail, or blur-resolve; exit by motion |
| Type the headline letter by letter with a blinking caret (and justify it as "the film is about typing") | Whole words in speech rhythm; letters appear one at a time only in the product's own input field, with authored bursts and pauses after spaces (section 0.4) |
| Set the word and nothing more | Act out the meaning on the one or two words that matter: slice, widen, tighten, leave all but one (section 0.1) |
| Write launch copy: "Not just X. It's Y.", one-word triplets, "Meet X", "seamless", "the future of" | Write the way the brand speaks, then cut half; a sentence with a full stop and one aside; the feature introduced where the user meets it (section 0.3) |
| Centre one line after another on flat grounds, each held | Centred lines only when paced to speech with a fixed position and a second visual voice moving; otherwise a split phrase or a line the product performs inside |
| A giant cropped word as the opening of every film | One arrival from oversize, once, with a cause; scale spent once and the ending smaller |
| Tracked small caps for brand names, kickers and taglines | Sentence case at role size; no labels (layout.md section 0) |
| Constant 0.1 s per word | Gaps follow speech: 5,5,3,3 f; 10 f before the stinger; slower last word |
| Centre every line and hold it still | Lean/drift 1-2%/s, accelerate before the cut, something alive under it |
| Bounce/overshoot every pop | No overshoot; 80-90% in the first 8-10 f |
| Bold for emphasis | Size, one accent word, a second face, or one device (box/loop/reticle) |
| New accent colour per line | One accent, 0.13-0.28 s on arrival, decays to ink |
| Smooth count-up to a round number | Per-frame decaying steps, skipped values, round hero vs un-round data, growth + sharpen |
| Ease digits between values | Discrete frames; ease the cadence, not the digit |
| Crossfade one name to another | Per-glyph flip with hairline squash and fixed anchor, or two soft masks |
| Hold every phrase 2 s regardless | 0.45 s floor, 0.2 s per word, 1.7-2 s only for 6-8 words |
| Re-centre survivors after a delete | Survivors stay put; new words append (backspace-retype metaphor) |
| Mix smear on some lines and hard steps on others | One grammar per film, one clock per film |
| Leave typos as style | Proof the copy |


---

## FILE: references/ui-demo.md

# UI demo: showing a product working

See also: idea.md (the case is part of the idea; film shapes), judgment.md (show the consequence, not the claim), brand.md (real UI with identity; using the capture's screens), world.md (the world the UI sits in), motion.md (eases, camera, press physics), layout.md (UI framing, magnification, page chrome), type.md (typing cadence, counters, meaning on the word), transitions.md (cuts between UI scenes), close.md (click and typed-prompt endings), slop.md (UI patterns U1-U12, N5).

A UI demo is not a screenshot with animation on it. It is a magnified fragment of a product, a persistent pointer, and a chain of cause and effect that the viewer can read in under a second per link. This file covers how to frame real UI, how the cursor behaves, how clicks and typing look, how lists and grids react, how agent work is shown, and five frame-timed recipes. All times are at 30 fps with seconds in brackets unless stated; positions are 0-1 of frame (x right, y down); sizes are % of frame height H or width W. Evidence is cited as moment IDs.

Reading order: section 0 decides *what* is demonstrated; sections 1-3 are the grammar everything else sits on; 4-11 are mechanics; 12 is the recipe book (mechanics, not a default film); 13 is the slop list.

---

## 0. The case: what the demo is about

Everything below is how to make a UI beat *move* correctly. None of it says what the beat should *show*. That is decided here, first, and it is the main difference between a demo that proves a product and a feature tour.

**0.1 WHEN you demonstrate the product -> DO follow one specific case with stakes**, from its trigger to its result: one trade from question to the alert that fires; one lead from discovery to the message that lands in the team's channel; one shop built from one sentence; one late arrival turned into a sent apology. Not three features in a row. *Because* a single case with something at stake is a story the viewer follows, and a feature tour is a slide deck of cards.

**0.2 WHEN you fill the UI with content -> DO use real, specific, slightly odd, well-designed content**: the real sender, the real icon and app name, a time stamp, a sentence in the product's own voice, a real product the customer would actually sell or write (a shop for vintage postage stamps, a microgenre playlist). Take it from the capture's copy and screens first (brand.md section 3). "Project Alpha", "Your Brand Here", lorem ipsum, a stock name and a round-number stat prove the opposite: that nothing real was gathered. Any invented item you keep is declared in NOTE.md (never on screen as a disclaimer).

**0.3 WHEN the product "thinks", "loads" or "works" -> DO show it with an object from the customer's world, never an AI symbol.** A wok tossing ingredients for a food-ordering agent; the real agent log; a ring of user-dots around a shrinking figure. No orbs, sparkles, neural nets, glowing brains or scrambled-glyph "AI" text. Section 8 holds the mechanics of status and shimmer; this rule decides what the thing being worked on *is*.

**0.4 WHEN the copy names a capability -> DO let the viewer watch the consequence** (the price line crosses the threshold and a real notification fires; a cursor drags a misplaced word into place; a coin is scanned into a ghost of dots) rather than caption it. The strongest version has the product perform inside the sentence (type.md section 0.1). Put the proof first when there is a claim and a proof: run the flow, then say the line.

**0.5 Recipes are mechanics, not a default film.** Recipe A below (prompt, send, agent result) and its cousins are frame-timed templates for when the product genuinely *is* something you type into, drag into or toggle. A "prompt box + send arrow + cursor click" beat is already a cliche of 2025-26 AI-product films; as the default structure of every film it is a genre, not an idea. Choose the film shape in idea.md (director.md section 3a) first; use a recipe only for a beat that shape calls for.

---

## 1. Framing real UI

**1.1 WHEN the UI is the proof** (prompt, checklist, modal, button) -> **DO** crop to ONE object and magnify it: card at 0.76W x 0.44H (3.3x), prompt card 1.6x, tab rail 1.5x, dashboard 1.7x, modal 1.4x, send button 4.4x (2.3x if the cursor must stay in shot, 0.27W macro for a push-in). Keep the top and bottom ~28% of the frame empty. Text that must be read is >= 4% H (rows 5%, prompt 4-5%, tab labels 5-7%). -- *because* the viewer reads one thing at a time and the later pull-back becomes the beat that says "this was inside a real product". (M913, M914, M916, M917, M918, M919, M943, M956)
- **HARD GATE (G1).** The render must show the readable object with text >= 0.04 H and the fragment >= 0.55 W (or cropped by the frame edge), sitting in a world rather than on a void. Magnify with the camera, not by resizing the UI's type. A ~0.31 W code card with ~0.03 H text in a large empty ground fails; a wide establishing shot of that size is allowed only if it lasts < 1 s and a push-in to readable size follows immediately. Captured UI is tiny (12-14 px = 0.015 H): scale it up 2-3x with the camera or build it bigger, and when two objects are needed (code, then result) show ONE per frame and cut or move the camera between them (layout.md R3.5): do not put equal panels side by side.
- Where the films disagree: M939 and M913's editor use 9-14 px labels (1.3-1.9% H) on purpose. Condition: use texture-size text only when the claim is volume or "real product" and nothing in it must be read; then give it distinct silhouettes (one tall card of ~0.49H, a table, green chips) so the rhythm survives without words. If any line must be read, it is >= 4% H and everything else is texture.

**1.2 WHEN you reveal the product by pulling back** -> **DO** one-frame snap, then tail: scale ratio 0.56-0.77 in ONE frame (2.50 -> 1.41; 1.47 -> 1.14; a step to 2.46x mid-typing), then a `M.ease.softLand` tail of 9-18 f (0.3-0.6 s). Precede the snap with a slow accelerating creep (3.31 -> 3.01 over ~12 f) and fade the surrounding UI up behind the card during that creep. Release the pull-back about 12 f (0.40 s) after the last completion beat (a task check; M913, Recipe D). After the snap a 2-frame push (1.06 -> 1.30), decaying to 1.37, then a ~0.6 s (18 f) hold with only a sub-pixel creep, then an accelerating pan that ends hard with no settle. -- *because* the jump has the punch of a cut and the tail lets the eye read; completion releasing the camera makes the product appear as the result of the work. (M913, M914, M923)

**1.3 WHEN anything on the UI moves with the camera** -> **DO** put every part (card, panels, chips, scrubber, video, phone rim, cursor-adjacent elements) under ONE camera group; scale the window, never its bars or text separately (0.70W -> 0.78W over ~36 f). Dot grids and backgrounds stay screen-fixed or drift on their own. Parallax between layers is 2-2.4x (tiles > diagram > orb). -- *because* a single transform makes a flat UI read as one physical object; separate zooms read as a PowerPoint. (M913, M919, M953, M922, M966)

**1.4 WHEN a pan or whip is needed** -> **DO** two phases, not one ease. Pan (`M.ease.softLand`): about 1.2 H/s at the start falling to 0.18 H/s over 2 s; no hold. Whip (`M.ease.whip`, leaving half `M.ease.accelExit`; motion.md R6.4, R6.9): ~1.6 H/s plus 1.4 W/s at peak while shrinking 20%, decelerating after. Or, for a timeline, one shared track for sidebar, ruler and blocks at a peak ~0.1 W per frame, ~2.9 frame-widths of travel in 3.3 s, a fixed 0.03 W left gutter clipping everything. -- *because* two pushes and a clipped gutter look like a camera operator; one ease looks like a keyframe. (M922, M940, M966)

**1.5 WHEN a scene opens on UI** -> **DO** let it arrive built and already moving: the prompt card is mid-slide with 105 px gone on frame 1, the modal is at 1.42x already zooming out, the trace panel is complete and then drops 0.09H decelerating while a pale overlay clears in ~11 f. For a product shot, keep the carried element (header, brand) lit at frame 0 and lift the rest from near-black over 9-30 f with a screen-blend colour wash sweep, not opacity fades. -- *because* it says "the app was already running" and the first frame is not a blank. (M914, M918, M940, M922)

**1.6 WHEN the UI is a backdrop for other things** -> **DO** defocus by blur, not opacity: 4 px keeps copy readable (hold it; the cursor blurs with it), 7-15 px for non-hero panels, a cap of ~11 px when a headline sits over it (headline never blurred, UI also darkens ~0.1). Pull focus back to the destination form by animating blur 4 -> 0 px over ~14 f. -- *because* depth carried by blur still lets the backdrop prove the product. (M942, M943, M956, M918, M953)

**1.7 WHEN you draw the surface** -> **DO** flat, with the product's identity. No browser bar, URL, traffic lights, bezel or full-screen screenshot; but the real icon, name, sender, time and sentence stay, and the plane contrasts with its ground (a generic white card with three toolbar circles and a send arrow is vibe-coded UI, slop.md N5). A floating card/modal/rail/dashboard plane on a dark or pale ground; neutral greys (#141414 panels, #171717 prompt, or #F8F8F8 fill), a 1-1.5 px hairline (#262627 on dark, #DCE1DE on pale), radius about 0.2 x the card height for prompt cards, no shadow or at most ~12% soft, a dot grid or very low-contrast gradient behind (grid pitch 0.06-0.11 W, dots 2-3 px) or, better, a real ground from the capture (world.md). The grid pitch also proves zoom: pitch doubling = 2x. -- *because* chrome is the strongest "stock recording" tell and costs the frame. (M913-M919, M931, M932, M939)

**1.8 WHEN output cards appear** -> **DO** keep live content playing inside them (video, footage cover-fit and never stretched, wide -> portrait by cropping) and add a warm bloom (~20 px) or a neon flash that decays in ~10 f. -- *because* static thumbnails read as slides; moving ones read as outputs. (M917, M919, M920, M930)
- Disagreement on numbers: M917 shows view-count style metrics fully formed with no count-up (marketing output); M923/M955/M958 move numbers off a control (controlled value). Condition: output stats appear whole; values caused by a control animate (section 11).

---

## 2. The cursor

**2.1 WHEN you choose cursor art** -> **DO** design it per ground and keep one family per film: white arrow or hand with a 3-4 px dark outline on dark; black arrow with a 1 px white edge on pale; or a custom bevelled arrowhead in the film's accent. Size at rest 0.04-0.06 W (0.11 H if the film is cursor-led). Never an OS cursor, never an emoji, never an I-beam. -- *because* the cursor is a character in the film's identity. (M914, M918, M919, M930, M931, M932, M933, M953, M956, M959)
- Two valid grammars, pick one per film: (a) **arrow-only**: the cursor never changes shape, the UI carries all response (M914, M919, M939, M942, M969); (b) **pose film**: the cursor swaps art in one frame (arrow -> pointing hand 3-5 f before the click, M928 at 5 f, M931, M935; press pose = finger bend, height 0.06 -> 0.04 H, M930; pointing -> thumbs-up with an 8 px bounce and no scale, M935). Do not mix.

**2.2 WHEN the cursor enters** -> **DO** make it oversized and scale about its TIP: 1.5-2.2x (multi-cursor), 0.36 W rotated 55 deg (glossy 3D), up to 5x blurred 5 px and mostly off-frame, shrinking 5.1 -> 3.45 -> 3.0 -> 2.7 -> 2.45 -> ... -> 1.0 over ~26 f. In the first frame step it covers ~60% of its travel (a 79 px/frame = 0.06 W first step on a 1280 stage; in the oversize case 37% of x and 60% of y), then a long `M.ease.snapSettle` tail; total travel 0.5-0.9 s, with 85% done in the first ~0.7 s and a 0.5 s creep. It shrinks 15-20% as it nears a close target. -- *because* it reads as thrown at the screen and the tip stays the anchor. (M953, M956, M959, M933, M939, M942)

**2.3 WHEN the cursor travels** -> **DO** curve it and rotate its heading with the travel (heading swinging -20 -> -195 deg over a ~0.7 s loop under the card; a 20 deg clockwise lean at peak speed; tip-anchored rotation toward the target). Arcs dip well below the start (0.23 H) on the way to a distant button at peak ~80 px/frame with a one-sided 20-25 px smear (only if the film uses smear). Straight lines are only for drags. In stepped films use 2-frame steps with each step ~0.72 of the previous and x converging faster than y so the path bends. -- *because* a straight constant-speed line is the mouse-macro tell. (M914, M919, M943, M969, M918)

**2.4 WHEN the cursor reaches a target** -> **DO** park, and size the park to what the viewer must find: 2 f (0.07 s) for an obvious button, 3-5 f (0.1-0.17 s) for a switch, 0.16-0.5 s (5-15 f) when the camera must zoom onto the target, 0.3 s hover before a pose swap. Finish any camera zoom BEFORE the press. Hover states act early: a hover rim (#73C8F2) about 0.4 s before a drop; a hover square behind a trigger 5 f BEFORE the hand lands, then popup opens 6-7 f after landing. -- *because* the park gives the eye time to find the target, and early hover states prove the UI is live. (M914, M919, M931, M933, M935, M939)

**2.5 WHEN several cursors exist** -> **DO** one job each, started on different frames, with an event about every 9 f (0.3 s): one presses and drags a card, one recolours a bar twice, one clicks a heading; give each a name pill (~0.06 W x 0.04 H) and let them jump (not interpolate) across a cut. -- *because* collaboration reads as simultaneous cause and effect, and each pointer can be followed. (M953)

**2.6 WHEN the cursor leaves** -> **DO** one of: accelerate off-frame (0.04-0.06 W per frame at peak, curved, tilting 10-45 deg, edge-cropped by f+3); the whole zoomed view slides away with it (smear 20 -> 140 px, 10 f, then 3 empty frames); shrink to nothing in place in ~9 f (0.29 s); or park blurred in a layer behind (4 px) until the next beat. -- *because* an exit by acceleration clears the frame without dead time. (M914, M918, M919, M939, M942, M943)

**2.7 WHEN you build the layers** -> **DO** put the cursor (and a dragged stack) on its OWN top layer outside the camera group, scaling by its own factor (1.5x when the UI zooms 2.33x; follows camera scale in M914). Exactly one instance at a time. It rides a shrinking button during a contract. -- *because* cursor continuity keeps the "real recording" illusion and its scale stays believable. (M914, M918, M943, M969)

**2.8 WHEN the cursor enters relative to typing** -> **DO** decide by its job. If it must focus the field, enter before typing (M914: in at 1.84, typing at 2.48 s source; it rides the zoom). If its job is only "send", enter ~0.4-0.7 s (12-21 f) before the last character lands (pointer appears at 3.20 s while typing ends 3.60 s, M969) or just after (M919). -- *because* a pointer waiting around for 2 s has nothing to do and breaks the pace.

---

## 3. The click

**3.1 WHEN a click happens** -> **DO** cause then effect. Cursor press: 2 f down to 0.71-0.90 (0.81 -> 0.71), tip pushed down ~0.03 H, 3 f back to 1.0 (a 13% compression with the tip down is enough in a hero CTA; 0.75 over ~7 f for a slow one). Target reaction: 0-1 frame after the cursor minimum, to 0.63-0.81 (button 0.63 in M914; 0.76 M922; 0.80 M919/M928; 0.71 M956 held 2 f; 0.97 for a quiet close-up), the arrow glyph inside it lagging one frame. Reaction on the same frame the page responds (a card starts expanding on the press-minimum frame). -- *because* the tiny gap between cause and effect is what sells "real product". (M914, M919, M922, M928, M939, M943, M956, M959)

**3.2 WHEN the click needs weight** -> **DO** shape asymmetry on the target (the cursor itself is 2 f down, 3 f up, see 3.1): fast squeeze (`M.ease.glide`), slower release (6 f down, 10 f up at 30 fps), hold the minimum for 2 f (M956), release without overshoot (`M.ease.softLand`), OR a single small rebound to 1.05 over ~10 f (`M.ease.popOver`). At most one rebound style per film. -- *because* an asymmetric curve feels like a spring-loaded button without cartoon bounce. (M922, M956, M914)

**3.3 WHEN the response is shown** -> **DO** put it in the UI, never in a graphic on the cursor: a hard colour step on the target (green -> coral, no tween), a tint plate at ~0.25 opacity peaking at the press frame, a bar dipping 15% and recovering in ~4 f, a sheen band (25-45 px) crossing the button in 7-16 f, a glow that peaks at 35 px blur @40% about 7 f after press and decays over ~0.3 s. Variant for a "sent" state without a press: cross-colour the button over ~8 f (disc black -> #969696 -> white while the arrow goes white -> same grey, invisible at the midpoint -> black), no scale. -- *because* the click is felt in the object, not announced by decoration. (M930, M931, M953, M956, M928, M974)

**3.4 WHEN a ring is tempting** -> **DO** use none. Ripple rings appear in exactly one film (M914: a ring born ON the press frame at 0.7x button radius, outer to 1.6x then 2.4x, transparent in ~14 f). Six other films explicitly forbid them. Use rings only if the film already speaks in thin accent rings elsewhere. -- *because* a ripple is the stock "click" icon; the target's squash already says it. (M914 vs M930, M931, M939, M942, M953, M956, M959)

**3.5 WHEN you end a CTA-style click** -> **DO** cut at maximum compression or before the release: the last 7 f accelerate (button 0.947 -> 0.74, biggest step on the final frame), one frame of label smear (0.44 W wide) at the press, then cut to the next scene at max velocity; or end 0.11 s (3 f) after the pointer arrives and never show the send. -- *because* the release never happens on screen, so the action transfers to the viewer. (M931, M959, M949, M943)

---

## 4. Typing prompts

*Runtime:* `M.type` also types multi-line and syntax-highlighted code: give the host `<span class>` children and real line breaks and the caret follows the last glyph in 2D (runtime/README.md, Typing). Typed code must still be magnified to >= 0.04 H (hard gate in 1.1).

**4.1 WHEN text is typed in a UI** -> **DO** pick the rate by what the viewer must do with it:

| The viewer must... | Rate | Evidence |
|---|---|---|
| recognise "a person typed a command" | 2.8-3.4 chars/frame at 24-25 fps = ~82-85 chars/s; 68 chars in ~0.8 s, per grapheme in bursts (3/3/4/3) | M914, M919 |
| read the content | 21-24 chars/s, bursty (22 chars in 0.93 s, pauses while something else moves) | M931 |
| see a short result land | burst ~84 chars/s (21 chars in 0.25 s), ~0.5 s stall, second burst | M935 |
| watch a human author a line | ~1 char per frame (30 chars/s) with irregular 1-frame holds, ~40-45 chars/s for 40 chars in ~1 s | M928, M942, M949, M974 |
| see a field fill fast | 2-3 chars/frame (~70 chars/s) | M956 |

-- *because* too slow is boring and too regular reads as a script.

**4.2 WHEN you author the rhythm** -> **DO** write the cadence by hand: 1-frame letter bursts, 6-10 frame pauses after spaces (hold 10 f after the first word, 6 f after the second), skipped intermediate states ("Th" never shown, a two-letter word arriving as 2 letters at once, no lone letter before a pair), gaps of 0.02-0.07 s inside words, ~0.10 s before an ending letter, ~0.20 s before a space, a slower last word (a glyph every 3 f). Keep any deliberate typo. -- *because* metronomic one-character-per-frame typing is the clearest slop tell. (M949, M962, M966, M969)

**4.3 WHEN the caret appears** -> **DO** clear the placeholder, show a lone accent caret 1 f (0.04 s) before the first character, and keep it SOLID and non-blinking while typing and during result bursts. Blink only in a hold after typing, on its own clock (~0.25 s phases, independent of the typing clock; e.g. on 1.4 s, off 0.26 s, on 0.2 s). A big caret (0.008 W x 0.25 H, or a 0.06 W x 0.67 H bar that shrinks every step) may die in 1 frame instead of blinking. -- *because* the cadence tells who is typing; a blink during typing is a UI default. (M914, M919, M923, M935, M956, M968, M969)

**4.4 WHEN the line must stay framed** -> **DO** choose the anchor by text role: composed title text re-centres on every event and the carrier (dot, caret, emblem) follows its live right edge (dot +0.1 W across 18 chars, moving even on space steps); a field's text is left-anchored and the caret follows the last glyph; a numeric field grows LEFT around a stationary caret ($1, $19, $194 ... in gaps of 2-3 f). When erasing, wipe with a clip edge through the glyphs while the line slides (5 f, accelerating) or backspace one letter per step without re-centring survivors. -- *because* it reads as composing now rather than a pre-laid line being revealed. (M962, M969, M923, M968)

**4.5 WHEN the newest glyph needs life** -> **DO** show the leading 1-3 glyphs brighter or in the accent for 1 f then settle (fresh #F5E8FF -> accent, plus ~2 faint ghost glyphs at the leading edge; red for 1 f; violet -> ink over ~17 f). Wave typing: each glyph lives 14 f at 60 fps (~0.23 s), path +25 -> -24 -> 0 px (0.035 H), x slide from +15 px, colour accent -> ink; in a container wider than the frame (1.78 W) whose whole group pans (eased, fastest mid-typing) so controls arrive by pan, not by pop. -- *because* it marks the newest thing without a cursor or a wrap. (M914, M956, M974)

**4.6 WHEN the camera works during typing** -> **DO** step it: drift 1.6 -> 1.5x, then ONE-frame contraction ~0.77 mid-line so the whole input is visible, a fast `M.ease.softLand` return to canonical, then regrow ~1.13x so the send button is big for the click. For a text-only beat, hard-cut the scale (x0.42, then x1.57 of large) on the same frame the copy jumps ahead (a phrase appears at once); never zoom-tween. -- *because* stepping scale converts overflow into a committed line and the eye reads one cut, not two events. (M914, M923, M949)

**4.7 WHEN the placeholder exists** -> **DO** show it grey, clipped by the frame edge or fading in as a whole string (0.15 -> 1.0 over ~6 f); clear it in one frame before the caret appears. Never type placeholder text. (M914, M948, M974)

---

## 5. Toggles, cascades, checklists

**5.1 WHEN a switch flips** -> **DO** 2 frames: knob moves, one pale in-between frame (#CED9DC), full colour; no glow, no bounce, no ring. The flip starts ~1 f after contact, before the press bottoms out; the cursor recoils to 0.92 over 3-5 f and returns to 1.0 in ~10 f. -- *because* sparse cleanliness lets the cascade after it carry the drama. (M933, M935)

**5.2 WHEN one action propagates to a list** -> **DO** start the cascade ~5 f (0.17 s) after the master, 2-3 f per item with uneven gaps (3,2,2,2,2,2 or 3,3,2,2,2,4), 5-7 items, whole wave <= 0.6 s (17 f for 7 rows), each item its own 2-frame flip; or, when the pointer glides over without clicking, begin ~2 f after its peak speed and finish as it stops. -- *because* a wave short enough to hold in working memory reads as one gesture; slower reads as a loading list. (M933, M935)

**5.3 WHEN a wave crosses a 2D grid** -> **DO** origin-first on an orthogonal lattice (5-10 px jitter, never hex/random): the centre rows lead outer rows by 3-6 f (adjacent rows +0.25 s, outer +0.5 s at 24 fps), ~5 f (0.21 s) per column early so the front is convex; the wave's starts span ~1 s; each badge runs avatar -> arc -> ring (about 270 deg, closes, wiggles) -> fill -> slash -> solid disc -> check in ~1.5 s on a 12 fps pose clock while the camera runs 24 fps. -- *because* spreading becomes geometry, and posed items against a smooth camera give craft without noise. (M934)

**5.4 WHEN a checklist shows work** -> **DO** a three-state machine: pending = dashed ring + white text; active = rotating spinner (ring dim, arc bright, 34 px) + GREY text (#808086); done = check + white text. Swap the icon in ONE frame (no scale pop) while the row nudges 14-18 px right and returns over 6-8 f. Cadence ~0.9 s per row (26/26/29 f). Baton: the NEXT row dims and its spinner grows 16 -> 33 px 2-3 f BEFORE the previous check, text brightens ~2 f before its own check, so the list never idles. Rows enter bottom-to-top 2 f apart, whole, sliding ~37 px in ~10 f; each step is a concrete verb plus a number. -- *because* it shows labour in discrete, believable steps. (M913)

---

## 6. Drag and drop

**6.1 WHEN a card is dragged into a field** -> **DO** a reaction stack, earliest first: target grows (box bottom 0.61 -> 0.69 H over ~14 f) and a hover rim (#73C8F2) appears ~0.4 s before the drop; the card rises (0.63 -> 0.37 H, `M.ease.softLand`, ~11 f) with the hand pinned to its top edge, a 2-frame hold at the crest, tilts -8 deg over ~8 f then back to 0 by the drop; the drop is ONE frame (card 0.18 x 0.28 -> a 0.12 square attachment, radius 0.04 -> 0.02, hand -> arrow swap on the same frame, fill flash #DBEBF6); a soft patch slides off by ~7 f; a bottom tint fades by ~0.6 s; the ground cools ~4% across the drag. -- *because* one-frame snap with stacked feedback feels physical. (M931)

**6.2 WHEN a stack drags and drops into an uploader** -> **DO** stack and cursor on their own layer, hold still, fan contracts ~11 f, then travel together ~16 f with a slow start, peak speed mid-way (`M.ease.softInOut`, no overshoot, smear 0.08 W along the travel, -30 deg). No press flash. The drop is cards shrinking to nothing about their own centres in 3 f each with 1-frame stagger and blur up to 10 px; they do not fly to slots; the cursor scales to nothing in place over ~9 f. The next beat (a tile cascade) starts in the same frame range. -- *because* disappearing in place makes the result appear to have been consumed by the target. (M918)

**6.3 WHEN items are collected into a folder** -> **DO** four items from four different edges on ~3 f staggers (one as a huge ~20 px-blurred foreground square), a grab that lifts 0.03 H with no halo, a curved drag while scaling 0.14 -> 0.09 W, the stack hidden by a glass folder lip, folder + cursor vanishing on ONE frame. Then the result may spring (+0.06 H overshoot, thumbnails on 2-frame staggers): this is the film's single overshoot. -- *because* overshoot saved for one payoff reads as reward. (M948)

**6.4 WHEN a card is dragged over another** -> **DO** press 0.72, drag slow-fast-slow with the card painted over its neighbour which slides the other way underneath. (M953)

---

## 7. Cards, carousels, orbits, popups, selection

**7.1 WHEN data cards stack in** -> **DO** one repeatable birth: a 1-frame pale slab with ~25-30 px horizontal blur that grows to 0.5 H over ~14 f (0.47 s) while darkening to the card colour; ~22 f (0.75 s) apart; each front card lasts ~0.8 s then retreats to a rear peek (left edge 0.50, 0.21 W). Give each card one live micro-proof (a gauge to 77% of the arc, only the last digit rolling in a masked slot, a waveform wiping L -> R). Labels sit above, not as tabs. -- *because* repetition becomes rhythm and the micro-proof says "live". (M927)

**7.2 WHEN a list receives a new item at the top** -> **DO** insert the newest as a blank tinted card, fill its text 2-4 f later (whole, one-frame pop), shove older cards in piecewise-linear jumps (the first ~105 px in ONE frame, one true 2-frame hold), add ~0.02 W lateral drift per card. Move DOWN if the previous clip scrolled UP. Exit with a bottom-up wash, then a hard cut. -- *because* jerky, hold-punctuated steps feel like events being processed. (M940)

**7.3 WHEN a row of cards must end on a choice** -> **DO** cards 0.26 W x 0.52 H, pitch 0.27 W; the hero shrinks into the first slot (~14 f); the row slides ~36 f (1.2 s) with peak ~85 px/frame and 25 px smear, `M.ease.softInOut` and NO overshoot; the stop IS the selection (travel of 5 pitches, ~1.35 W; the chosen card ends near centre); it then grows 1.46x over ~23 f, slow start accelerating near the end with a 1-frame 6 px blur, ending mid-ease. -- *because* the stopping point is the answer, so no highlight is needed. (M942)

**7.4 WHEN a selection must reach the form** -> **DO** collapse the chosen card's SURFACE inward around the orb (10 f, box and radius animated) while its children keep size and are cropped by the shrinking rounded mask; shrink the siblings IN PLACE and fade over ~5 f (never slide them off); pull focus on the form by blur 4 -> 0 over ~14 f; fly the orb on a curved path down, left, up for ~24 f (diameter 0.22 W -> 0.036 W, 5 px blur at peak speed, no overshoot) into the form's slot; change the slot's label to the choice. -- *because* one continuous object makes the choice a traceable state change. (M942, M943)

**7.5 WHEN items gather around a mark (orbit)** -> **DO** nine or ten upright items (faces never rotate): nine at 40 deg spacing, or ten of irregular size (0.08 x 0.29 to 0.21 x 0.21, tall ones further out); enter by `M.ease.softLand` convergence (radius 650-800 -> 330-450 px, smear halving every 0.1-0.2 s); radius collapse ~8 f while rotation decelerates 17 -> 10 -> 1 deg/frame; a swell (1.8x for ~4 f) travels AGAINST the orbit with gaps widening 0.07 -> 0.27 s; exit as a clockwise 2-3 f stagger on an expanding orbit; for a hook, fling 7x faster with the headline swelling 1 -> 1.3. A token ring on an ellipse (radii ~0.10 W x 0.15 H, upper tokens smaller) lights each token at its own slot 1-2 f apart. -- *because* irregularity and overlap look photographed, not generated; counter-motion keeps identity. (M941, M945, M956)

**7.6 WHEN you open with a card stack (rolodex)** -> **DO** (signature move, use rarely) two perspective stacks mirrored about the logo (3-5 sheets, outer wider, top photos inverted), on screen at frame 0; flip fast for 3 f, advance slowly ~1.5 s, then spin as one rigid unit (2 -> 4 -> 11 -> 29 -> 74 deg, scale 1 -> 2.0 over 0.7 s, blur to 10 px) and cut while still large. (M941)

**7.7 WHEN a menu or popup opens** -> **DO** height-wipe (0.29 -> 0.41 H in ~4 f), rows to full opacity 1-2 f apart top-down, a divider growing L -> R over ~0.67 s, hover square before the hand lands. Exit by sliding down with the camera and fading only the last 4 f. Never fade the whole panel in. -- *because* staged reveal reads as UI, a fade reads as a slide. (M935)

**7.8 WHEN a card must become a canvas** -> **DO** animate a zoom OUT, not in: the container grows while its header content shrinks (scale 1 -> 0.39, one width overshoot 0.63 -> 1.06 -> 0.82 W), children step in whole 1-2 f apart and are shrunk only by the zoom, and a thin connector draws last. -- *because* the viewer sees a camera, so the content feels spatial. (M939)

---

## 8. Agent work beats

**8.1 WHEN the agent is "thinking"** -> **DO** status text per whole word: blur 12 px and opacity 0.1 -> sharp in 4-5 f, words back-to-back (3 words in 12-15 f), grey ink; then TWO shimmer passes: a masked brighter COPY of the text, band ~0.23 W, 13 f (0.42 s) each with a ~6 f gap, accent hue; no spinner, no dots, never per-character. -- *because* nothing types for the agent and it reads as inference. (M919, M920)

**8.2 WHEN you need an agent marker** -> **DO** one persistent mascot/character: sweep in from beyond the edge with ~25 px smear, decelerate hard, settle; scale with the camera; later drop straight down over ~15 f (slow start, ~100 px smear at burst) leaving a green check where it was; at the end shrink about its fixed centre (0.14 W -> 0.06 W over ~0.6 s), no translation. Never fly in from above, never bounce. -- *because* the viewer tracks the agent's position in the job. (M916, M917, M919, M920)

**8.3 WHEN you show a full agent step** -> **DO** this order: act (send) -> 3 empty frames -> marker arrives -> status words -> shimmer x2 -> the user's prompt returns as a right-aligned bubble (opacity 0.2 -> 1 in ~0.4 s, text NOT shrunk) -> L -> R wipe of the status (~5 f) + a check drawn on (~2-3 f) -> result status (smaller, 40 px vs 80 px as the camera pulls back) -> result cards at near full size 2 f apart with footage playing and a warm bloom -> layout scrolls up 0.04 H accelerating -> next status begins and stays unresolved at the cut. -- *because* every beat answers the previous one and the last never settles. (M919)

**8.4 WHEN colour is spent** -> **DO** one hue for "the machine is acting" (typing, scan, sweep, shimmer, halo) and a second signal (green) ONLY for "done"; never on the same object at once. (M913, M914, M916, M919, M920)

**8.5 WHEN you must show "a lot of work"** -> **DO** at least three items in progress at once, about 0.9 s per step, a concrete verb plus a number per row, completion releasing the camera (1.2). For logs: start fully populated and moving (frame 0), accelerate scroll (section 10), let new system events step in whole. -- *because* volume and specificity read as competence. (M913, M939)

---

## 9. Phone and device

**9.1 WHEN a 3D phone is the hero** -> **DO** crop it (top corners off-frame, bottom ~0.97 H, screen ~0.39 W), start at yaw -54 / x-tilt 29 / roll 11 and reach -9 / 24 / 2 in SIX held poses inside 0.4 s (0.03, 0.07, 0.10, 0.20, 0.30, 0.40 s, each reached in 1 f and held 1-2) under ~1870 px perspective, scale 0.79 -> 0.95, visible side thickness 0.05 W -> 0.01 W early, then a mild drift. All screen UI is one perspective plane. Headline BEHIND the device, a large sparkle IN FRONT of its corner; no drop shadow. -- *because* held poses with thickness look photographed; a CSS tilt looks flat. (M955)

**9.2 WHEN you can't render 3D** -> **DO** fake depth with stepped 2D camera jumps (jumps at 4, 6, 7 f, held 2 f each, a gentle enlarge to ~1.8x, a dive in held steps 3, 2, 2, 7 f long) plus a separate parallax star layer drifting ~0.07 H per frame; or keep the phone flat and rim-lit (a 2-4 px accent edge) and move the camera: cut in at 0.9 W with the lower half out of frame, pan, whip, zoom. -- *because* the camera, not the object, supplies the 3D. (M957, M922)

**9.3 WHEN there is no pointer** -> **DO** an eye carrier: a shaded 0.04 W bead riding the device rim during the camera move, growing x1.5-2.2 per 3 f into the next scene, finally a disk 17x larger that becomes the new (white) ground. Light/dark flips come from a growing object, never an opacity flash. (M922)

**9.4 WHEN the window must "land" then give way to titles** -> **DO** open from a 0.10 W slit with top and bottom fixed and contents cropped, never stretched; hold, then +0.22 W in ONE frame; panel and gallery rise on two slightly different tracks (16 px smear); a logo disc docks 0.10 -> 0.04 W with 20 px smear at peak; then tip the window back over ~34 f (top 0.11 -> 0.46 H, sides splay, lower half off-frame) and drift ~4 px for 2 s as a plinth under the headline. End on an accelerating roll to -76 deg (22/18 px smear) with no settle. (M944)

**9.5 WHEN a phone or notification must be rebuilt** (the real UI cannot be captured) -> **DO** use `runtime/native-ui/` (`NativeUI.phone`, `lockScreen`, `notification`, `banner`, `list`, `tabBar`, `appScreen`; `NativeUI.arrive` for the roll-up and `NativeUI.macro` for the camera push that makes it readable; API in `runtime/README.md` "Phone UI", reference `examples/phone/index.html`); a physically rendered device is `M.hero3d` with `kind: 'phone'` (README "3D"). A real screenshot always wins over a rebuild. -- *because* true-proportion furniture with real identity (icon, sender, time, sentence) is what separates a phone UI from a mock-up.

---

## 10. Dense scrolls and logs

**10.1 WHEN a long chat or log proves volume** -> **DO** start fully populated and already moving, one group y, no blur: ~6 px/frame early accelerating continuously to ~250 px/frame (0.35 H per frame) over ~55 f (1.84 s). The first 0.4 s moves only ~0.07 H. Let the viewport run EMPTY after the last block; do not fill it. Decelerate over ~9 f onto a short, large, readable list (8 lines at y 0.14-0.45) and hold it still 0.8 s (24 f). New system events step in whole, then ride the scroll. -- *because* speed and mass read as competence and the single legible landing is the payoff. (M939)

**10.2 WHEN content passes too fast to read** -> **DO** make blocks of distinct silhouette (table card, one tall red/green diff card ~0.49 H, green chips) at 9-14 px text; keep ONE landmark. -- *because* shapes keep rhythm when words can't. (M939)

**10.3 WHEN wiping between UI scenes** -> **DO** a feathered mask (0.31-0.42 of the axis, 0.56-0.6 s) painted in the NEXT scene's ground, start it 0.1-0.2 s before the voice line ends, enter the next hero (6 px blur) 0.1 s before the wipe completes, rotate directions R -> L, B -> T. Hard cut only when the incoming scene is empty or a single UI frame. (M939, M940)

---

## 11. Counters inside UI

**11.1 WHEN a control moves numbers** -> **DO** drive several numbers off one handle, updating EVERY frame on `M.ease.softInOut` with no overshoot ($60 -> $193 limit, 161 -> 493 amount, 69 -> 100%, profit $9.6k -> $32.1k in ~50 f at 60 fps, all in the same ~0.83 s as a 1.69x -> 1.0 zoom). -- *because* four numbers off one handle shows causality without text. (M923)

**11.2 WHEN numbers have to feel real** -> **DO** end product fields on un-round values ($194.67, 522.14, 119, 112/500); end hero claims on round values (100.00, 10%). Skip values (a 2,3,4,6,7,8,9,10 percent sequence omits 5), hold 1-3 f per value, step sizes decaying toward ~0.07 so it lands rather than stops (15-23 steps in 0.5-0.9 s). Never tween digits. -- *because* uneven steps look measured; smooth rolls look like a preset. (M923, M954, M955, M958)

**11.3 WHEN a counter is the finale** -> **DO** decelerate (about 3 pts/frame at 60 fps to 0.5), park on 99 for ~5 f (~0.1 s), land 100 with no flash and keep scaling the whole card (0.43 -> 0.89 W) through the last frame. For a hero number, defocus only its edge glyphs (~12 px on "$" and the last digit) while the centre stays sharp. (M924, M954)

**11.4 WHEN a timecode or scrubber is on screen** -> **DO** let it creep sub-pixel (never tick), so a 0.6 s hold stays alive. (M913)

---

## 12. Demo beat recipes (30 fps frame timelines)

Each is a mechanic, not a film; swap content and scale, and choose the film shape first (section 0.5). Frames are relative to the start of the recipe (f0). Convert source timing at 24/25 fps by x1.2/x1.25.

### Recipe A: prompt -> send -> agent result (~205 f, 6.8 s). Evidence M914, M919, M969. Use only when the product is typed into (section 0.5).
1. f0: hard cut into the prompt card at 1.6x, already moving: 105 px gone on frame 1, 72% of the slide done by f5, tail to ~f15 (`M.ease.snapSettle`). Placeholder grey, clipped at the edge.
2. f2-f16: cursor enters from bottom-right on a decelerating curve (first step ~0.06 W), heading rotating, parks on the field at f16.
3. f14: placeholder clears. f15: lone solid accent caret. f16-f40: type ~68 chars in ~24 f (~85 chars/s), per grapheme, leading glyph brighter with 1-2 ghosts.
4. f34: ONE-frame camera contraction x0.77, ease-out tail ~9 f. f40: typing ends, caret begins its own blink clock.
5. f40-f61: cursor loops BELOW the card (~21 f curved path, heading -20 -> -195 deg) to the send button; camera regrows to ~1.13x f55-f70; cursor parks f61-f75 (15 f).
6. f76-f81 press: f76 cursor 0.81; f77 cursor 0.71; f78 cursor 0.88 + button 0.86; f79 cursor 1.0 + button 0.80; f80 button 0.93; f81 button 1.0. (No ring. Optional: accent rings only if the film uses them, 14 f.)
7. f82-f87: hold 6 f. f88-f98: box + button + cursor slide left together, accelerating, smear 20 -> 140 px. f98-f101: 3 empty frames.
8. f102: marker sweeps in from the right (25 px smear), decelerates, settles by f115. f117-f132: status words blur in, 5 f each.
9. f132-f145 shimmer pass 1; f151-f164 shimmer pass 2. f165: the prompt returns as a right bubble (opacity 0.2 -> 1 by f177).
10. f170-f175: status wipes L -> R; green check draws f173-f176. f175-f190: marker drops straight down (burst ~f185, smear ~100 px).
11. f178-f190: the result status blurs in per word at half size. f191: first result card at near full size; f193 second; footage playing, 20 px warm bloom.
12. f195-f205: layout scrolls up 0.04 H accelerating. Cut here; next status starts unresolved.

### Recipe B: toggle -> cascade -> claim (~175 f, 5.8 s). Evidence M933, M935.
1. f0: card already mid-open; rows fade in top-down 1 f apart (full by ~f10); divider grows from the centre.
2. f4-f30: glove enters lower right (0.96, 0.78): first step ~0.06 W, long `M.ease.softLand`, tilt ~30 deg straightening, no smear, lands on the master switch (0.87, 0.26) at f30.
3. f30-f33: hover (3 f). f34-f40: press (tip down 0.03 H).
4. f35: master flips: f35 knob moves, f36 pale frame, f37 full blue. f42-f50: cursor recoil 0.92 and back to 1.0.
5. f44, f48, f51, f54, f57, f59, f61: seven rows flip (uneven gaps 4,3,3,3,2,2), each three frames knob -> pale -> colour. Cascade total 17 f, ~0.8 s after the click.
6. f70-f107: card slides and shrinks (scale 1 -> 0.6; 27% of travel in the first 14 f, 42% in the next 3-4 f, a ~21 f tail; keep ~0.2 W of its edge on screen). The cursor leaves in parallel, curving up-right, rotating 0 -> 45 deg, edge-cropped by f78, gone by f80.
7. f88-f92: claim line 1 fades 0.3 -> 1.0 in 4-5 f while gliding x 0.58 -> 0.29 over ~18 f and shrinking 0.078 -> 0.065 H. f99: line 2 starts and glides x 0.34 -> 0.29.
8. f103-f125: key-word loop emerges from under the card edge (9 held poses at 2-3 f), closes into a lopsided oval around the key words; hold ~0.7 s (f125-f146).
9. f130-f157: result badges grow 45 -> 100% over 8 f, glyph lagging 1 f, onsets 2 f apart down each column, second column offset ~8 f (a diagonal ripple). f165-f175: lines drift up 0.025 H, line 1 fades; end mid-fade on a hard cut.

### Recipe C: drag -> drop -> output cascade -> headline (~135 f, 4.5 s). Evidence M918, M931.
1. f0-f10: stack and cursor held still on their own layer. f10-f21: fan contracts. f24-f40: stack + cursor travel together on a straight diagonal, slow start, peak speed f31, smear 0.08 W along -30 deg (shoulders f30, f33, gone by f37).
2. f46-f50: four cards each shrink to nothing about their own centres in 3-4 f, 1-2 f apart, blur to 10 px. f51-f60: cursor scales to nothing in place. f50-f56: a one-word status fades in; out f70-f75.
3. f50-f64: 13 tiles pop in place, ~1 per frame (5+5+3), each 0 -> 1.12 (by +8 f) -> 1.0 (by +13 f) with 3-4 px blur clearing by +10 f. No slide.
4. f79-f100: rack focus: UI blur 0.7 -> 5.5 -> 10 -> 11 px with ~0.1 darkening while the camera zooms out fast.
5. f81, f85, f88, f90: four headline words land (gaps 4,3,3 f), each with a 1-frame horizontal smear of 0.03-0.04 W, the whole line starting at 1.39x clipped at the left and shrinking to 1.0x by f96; headline NEVER blurred. Settles to 0.74 W by ~f135. Cut mid-zoom.

### Recipe D: checklist -> reveal (~165 f, 5.5 s). Evidence M913.
1. f0: card at 3.3x on screen, top row already active. Rows 2 and 3 enter at f2 and f4, each sliding ~37 px in ~10 f; the card slides x 0.26 -> 0.12 with 70% of travel in 5 f.
2. f0: row 1 spinner running, text grey. f23-f28: row 2 dims and its spinner grows 16 -> 33 px. f24: row 1 text brightens. f26: row 1 check (one-frame swap, row nudges 15 px, returns by f34).
3. f49-f54: same overlap for row 3. f53: row 2 check. f79: row 3 text brightens. f82: row 3 check (mid-move, see 5).
4. f76-f90: the editor fades up behind the card; camera starts to pull back, scale 3.31 -> 3.01 (slow then accelerating).
5. f94: ONE-frame snap: scale 2.50 -> 1.41 (44% in 1 f). f95-f112: decelerating settle to 1.0.
6. f102-f114: five chips pop L -> R 2 f apart, small -> full in 2 f, whole text. f104-f120: a cyan band scans down the portrait (forehead f108, mouth f111, chest f114) and merges into a permanent bottom wash.
7. f120-f122: 2-frame push-in 1.06 -> 1.30, decaying to 1.37 by f132. f132-f150: hold with only a sub-pixel scrubber creep (18 f). f150-f166: accelerating left pan, ends hard.

### Recipe E: select from carousel -> commit into a form (~270 f, 9 s; two clips). Evidence M942, M943.
1. f0-f30: prompt card present, ~1 grapheme/f typing, no caret. f24-f60: card enlarges with ~1 deg rotateY and type 22 -> 28 px.
2. f25: cursor enters from (0.38, 0.94) with a 1-frame 20 px smear; asymptotic decay (85% in ~21 f), creeps to f61.
3. f65: target avatar compresses 48 -> 37 px (0.77), cursor dips; f66: release. The orb leaves the badge, grows to 0.25 x 0.47 W/H over 9 f (15 px blur at peak f70, sharp by f75). Background defocus 3 -> 4 px, cursor blurs with it.
4. f74-f88: a shell unfolds behind the fixed orb (rim -> blur blob -> card; radius circle -> 32 px). f90-f104: hero shrinks into the first card slot.
5. f90-f126: the row slides (peak ~85 px/f f100-f114, 25 px smear, `M.ease.softInOut`, no overshoot); it stops on the chosen card near centre. f126-f149: chosen card grows 1.46x, ends mid-ease. [clip cut]
6. f0-f10 (clip 2): same frame: chosen card at full size, prompt blurred 4 px, cursor parked behind a sibling. f10-f20: card surface collapses around the orb (0.36 W x 0.74 H -> 0.15 W x 0.31 H), children cropped, text fades; siblings shrink in place f16-f24.
7. f20-f34: prompt blur 4 -> 0. f26-f50: orb flies down, left, up (lowest point ~f38 at y 0.73; diameter .22 W -> .036 W; 5 px blur peak ~f37), lands in the form slot; slot label changes to the choice. Hold docked ~f50-f81.
8. f54-f81: cursor sweep along an arc to y 0.87 (peak ~80 px/f f60-f61, 20-25 px one-sided smear, 20 deg lean).
9. f82: ONE frame at 50% double exposure; f83: 2.33x close-up, cursor scaled only 1.5x; cursor glides f83-f110 and parks.
10. f112-f116: violet shadow grows to ~22 px on the card's bottom and right. f113-f117: press: cursor 1.5x -> 1.32x, button 0.97, label greys. f117-f122: 5-frame burst (width x2.2, blur 3 -> 25 px). Cut mid-burst.

---

## 13. Slop tells for this topic

| AI default | Pro decision |
|---|---|
| Demonstrate three features in a row, each in its own card | One specific case with stakes, from trigger to result (0.1) |
| Fill the UI with "Project Alpha", lorem ipsum, a stock name, "Good morning" and a status dot | The real sender, icon, time and sentence from the capture; specific, slightly odd, well-designed content (0.2, brand.md section 3) |
| Show the product thinking as an orb, sparkles, a neural net or scrambled glyphs | An object from the customer's world, or the real log (0.3) |
| Caption the capability in type over a thumbnail | Show the consequence: the line crosses, the alert fires (0.4) |
| Make every film "prompt box + send arrow + cursor click" | A recipe only when the product is typed into; otherwise another shape (0.5, director.md section 3a) |
| Leave a small card (0.3 W) in an empty ground as the proof, or show code and result as two equal panels | One object per frame at >= 0.55 W with text >= 0.04 H, in a world (1.1 hard gate G1) |
| Show the whole app window with a title bar and traffic lights | Crop one object at 1.4-4.4x and reveal the product by pull-back (1.1, 1.2) |
| Smooth ease-out zoom into the UI | One-frame snap 0.56-0.77 plus a 9-18 f tail; 2-frame push, 18 f hold, hard-ending pan (1.2) |
| Different cameras on each card | One camera group; background fixed (1.3) |
| Cursor is the OS arrow, switches to a hand and an I-beam | Custom, one family per film; pose swaps only in a declared pose film (2.1) |
| Cursor lands at final size with a gentle ease | 1.5-5x oversize, scale about the tip, ~60% in frame 1, 0.5-0.9 s creep (2.2) |
| Straight line path at constant speed | Curve with heading rotation, arc dips, 2-frame decay steps (2.3) |
| Click and hover at the moment of arrival | Park 2-15 f, finish the camera zoom first, then press (2.4) |
| Click shows a ripple ring | Press 0.71-0.9, target 0.63-0.81 one frame later, colour step (3.1-3.4) |
| Release animation is shown | Cut at max compression / before release (3.5) |
| Typing at one speed with a blinking caret | Authored rhythm, solid caret while typing, rate matched to the viewer's task (4.1-4.3) |
| Placeholder text typed in | Placeholder clears in a frame, lone caret appears first (4.7) |
| Toggle tweens with a long ease and glow | 2 f: knob, pale frame, colour (5.1) |
| Cascade at a uniform 0.1 s stagger | Uneven 2-3 f gaps, convex wave, origin first (5.2, 5.3) |
| Checklist ticks all at once with a bouncy check | Three-state machine, one-frame icon swap, baton overlap, ~0.9 s per row (5.4) |
| Dragged card flies to its slot | Target reacts early; the drop is one frame; cards vanish in place (6.1, 6.2) |
| "Loading..." spinner | Per-word blur-in status, two shimmer passes, wipe to a check (8.1, 8.3) |
| Mascot floats in from above and bounces | One marker, sweeps in from the side, drops straight down, never bounces (8.2) |
| Phone tilted 15 deg with a drop shadow | Cropped, six held poses with visible thickness, headline behind (9.1) |
| Chat scrolls at constant speed with motion blur | Accelerates 6 -> 250 px/frame, no blur, empty viewport, 0.8 s landing hold (10.1) |
| Counts every number up linearly with a round end | One value per frame, decaying steps, skips, un-round product values (11.2) |
| Static thumbnails in "output" cards | Live footage inside, warm bloom, static stats (1.8) |
| Backdrop UI blurred to mush at 20 px | 4 px (readable) or 7-15 px (non-hero), cap 11 px behind a headline (1.6) |


---

## FILE: references/world.md

# World: what a frame is made of

A film is not a layout with animation on it; it is a place with light in it. This file is the richness half of "one focal point inside a built world". Restraint decides where emphasis goes; it does not mean an empty frame. The user said it directly: "It should have more stuff than this, but it should use the animations, the fonts, the logos" (`taste/verdicts.md`), and v2 builds beat flat silent vector "in everyone" (the 09-30 u3/u6 rounds). The opposite failure is real too: clutter, and everything lit at once. The test is one focal point, many layers.

## 1. What a frame is made of

Decide these per act, write them in the storyboard (`director.md` worksheet), and keep them consistent inside the act:

| Layer | Question | Sources, best first |
|---|---|---|
| Ground | What is behind everything? | a surface from the capture (product screen, media plate, signature graphic); a real material (paper, cloth, glass, wood); an imagegen surface plate; a flat colour ONLY if the brand is genuinely flat or it is a flood/dive under ~1 s |
| Light | Where does it come from, what does it do? | one key with a direction, a rim to separate the silhouette, falloff into shade; the brand colour as light more often than paint |
| Depth | What is near, what is far? | 2-3 planes: a blurred or cropped foreground, the lit subject, a quieter background; parallax in camera moves; depth of field spent once |
| Texture | What does the surface feel like? | grain, paper tooth, brushed metal, fabric; a little temporal grain in render (section 5) |
| Material | What are the objects made of? | brand plastic (colour + low roughness + clearcoat), satin or anodised, glass, paper, ink; UI with real chrome |
| Sound | What do you hear? | room tone or a bed that changes where the picture changes; close dry UI sounds; silence before the hit (`sound-sync.md`) |

A frame that is "a card on a flat colour" has only one of six. A frame with all six and one lit subject is a world. Flat swatch grounds per scene (cream, ink, lavender, green) are a slop pattern: five swatches in 19 s was a v1 test film; it reads as a deck. One light logic and one lens per film: assets in four rendering styles read as stock however good each is.

## 2. Light logic

- **Key + rim + falloff + contact shadow.** One source with a direction, a rim light that separates the silhouette, falloff into darkness (or into a lower-luminance tint on a light ground), and a contact shadow that grounds the object. Flat fills with a drop shadow and a glow on every element feel cheap.
- **A sweep of light travelling across a surface reads as premium**; a wide flash over the whole object at once reads as a glitch. Use the sweep on the one thing the idea is about, once.
- **Light only where it means something.** The same soft floor glow under every scene reads as a template (`taste/edits.md`). A glow belongs to an event, a source or an object with a job. A radial glow, vignette and orb around a logo on near-black is the premium pastiche (reach 4).
- **Brand colour as light.** A rim light, a horizon glow, the colour of the one light source, a micro-detail amplified into weather (an icon's iridescence becoming the halo of the phone). A gradient works when it is the brand's own material, carries data, or behaves like one real light; it fails as a constant two-colour backdrop.
- **On a light ground** the same logic: a soft directional key, real shadows with a falloff, a paper or print texture, a warm or cool cast that matches the key. A light ground is as premium as a dark one; choose by the brand, not by habit (six of ten no-skill AI films sat on near-black, under a third of human films did).
- **Flat brands:** if the brand is genuinely flat (a printed, poster-like system), stay flat on purpose: hard colour, hard shadow, grain, and still a ground with an edge and an object with a cause. Say so in NOTE.md.

## 3. Grounds that are not flat swatches

Build the ground from, in this order:
1. The capture: `film/brand/media/` photography, the signature graphic, a product screen. Crop, push in, blur to a plate, tint, or use as the lit surface. a v1 test film used 0 of 9 captured files and shipped invented UI instead.
2. A real material the product lives in (paper for a note app, a desk, a counter, fabric), photographed or generated (section 4, imagegen).
3. A code-built surface that has structure: a shader, a halftone, a paper grain, a lit gradient whose colours come from the product's state colours.
Rule: a ground has light, texture or material; the exception is a flood or a dive under ~1 s, or a brand that is flat on purpose. Flip light and dark between acts by a carried object or a hard cut on motion, never by changing swatches for rhythm.

## 4. Real UI through a camera

"Real UI shown through a camera (cropped, lit, at scale), not a small screen floating in black." Readability comes from the camera, never from inflating the interface: a test film's UI text blown up to 33 px was called a slide; the fix was real size (15-17 pt) and a macro push onto the one element (`edits.md`).
- **Magnify with the camera:** push, snap or crop until the one readable object is the frame (text at least 0.04 H, fragment at least 0.55 W, or cut by the frame edge; this is gate G1).
- **Lit:** the UI is an object in the world: it catches the key, has an edge, a surface that contrasts with the ground, a shadow or a rim; it is not a rectangle with a background colour.
- **At scale and framed:** crop to the active control, the cursor and its consequence; the whole dashboard small is filler.
- **With identity:** the product's real icon, real sender, time, sentence, real status bar or tab bar for a phone, real density (grouped rows, large title), real type. Never the component-library default: a dark rounded card with a status dot and "label . $value", a white card with "+ Aa :)" toolbar circles, a "Good morning" greeting, zinc greys, skeleton bars. Never invented names or numbers where the capture has real ones. `lint.mjs` flags several of these; the rest you find on the sheet.
- If the capture has real screens, crop those. If it does not, build the fragment from the product's own tokens, radius and type (see `runtime/native-ui/` for true-proportion phone and notification builders) and declare in NOTE.md that it is a rebuilt fragment.

## 5. Tools and when to reach for them

**hero3d (real 3D).** WHEN the idea is physical: an object that transforms, catches light, has mass, or that the brand makes (a bottle, a key, a phone, an extruded mark). Not as premium garnish. Use `runtime/hero3d` (usage in `runtime/README.md`, section "3D", driven from the film as `M.hero3d('#gl', { envMap, objects: [...] | build: (THREE, scene, camera, ctx) => ..., state: (t, objs, ctx) => ({ camera, objects }) })`, `t` in seconds; reference `examples/3d-hero/index.html`); every frame is a pure function of `t`.
- The environment is the lighting: metals and glass show their surroundings, so give them a studio environment (bright cards on a dark field, structure behind the camera). Without an environment map everything is grey CG plastic.
- One key, a rim, falloff, contact shadows. Materials: brand plastic = brand colour, low roughness, clearcoat; satin = some metalness, mid roughness; glass needs something in the 3D scene behind it to refract; iridescence needs a non-white base.
- Extruded chrome type with flat faces flashes whole letters white/black; bend the shading normals slightly so each face carries a band of environment.
- Filmic tone mapping for dark chrome; neutral when a brand colour must be exact. Bloom only on true light sources, low strength, high threshold.
- Camera like a lens: narrow FOV (about 25-35 degrees), moves with weight, depth of field spent on one rack focus.
- Slop 3D: default grey material, a spinning logo for no reason, orbiting an object when the film isn't about its form, 3D on every beat, bloom haze, lens flares, glossy clip-art icons (shield, trophy, rocket, lightbulb).

**imagegen surface plates** (`scripts/imagegen.py`, Codex image tool; flags in `references/tools.md`). WHEN a surface the brand doesn't have a photo of is missing: a photographic plate, a texture, a material, an environment, a physical prop. Never text, logos, UI or people presented as real; code owns every letter and every interface. Inspect each image at full size (text leaks, anatomy, style drift) and check the md5 against the previous take (a stale re-use is the usual failure). A plate must PERFORM: be revealed, travelled through, lit, cut out; not sit behind a centred headline. Illustrative imagery is declared in NOTE.md, never captioned on screen. One judged music-app round picked the build with real-looking generated material ("C is very good") because it carried prompt to feed to logo.

**shutter blur** (`node scripts/render.mjs ... --shutter 180 --subframes 8`). Code is perfectly sharp and frozen between frames, and the eye reads that as "computer". Shutter blur integrates sub-frames in one pass (4 sub-frames leave double outlines on fast moves; 8 is the floor). Use it for SMOOTH-clock films. One blur grammar per film: shutter blur, OR per-element directional smear, OR crisp steps (twos clock, hard steps). Never stack real blur on fake smear copies, and never use `--shutter` on a stepped film.

**grain** (`--grain 0.03`). A little temporal grain kills banding in gradients and glows and makes flat colour feel photographed. Skip it when the brand is crisp and flat on purpose; skip it on tiny details that must stay clean.

## 6. The screenshot-worthy hero moment

Before building: name the one frame someone would screenshot and send to a friend. It is a single frame with a focal point, a source of light, a surface you can feel and a thing happening. If you cannot describe it in a sentence, the hero moment is not built; the idea is a topic. The hero moment gets the hardest work: 3D, a shader, a dense composition, a physical simulation, an image plate. It is built FIRST (step 6 in SKILL.md), rendered with `--still`, and looked at. If it doesn't read at speed, fix the idea or the staging before the rest.

## 7. Richness is not clutter

- One focal point inside a built world: many layers, one lit thing. Hierarchy by light and scale, then colour, then isolation.
- Density that rewards a second look (a plate with grain, a rim, a shadow, a detail in the UI) is richness. Everything the same size and brightness is clutter (and a slide).
- The user picked the calm legible film over a frantic one: richness is not energy. Check the human band in `look.py` (mean motion median 6.8, IQR 4.4-9.8) as a question, not a target.
- Empty is allowed when it does a job: a breath before a payoff, isolation after a matched cut, under ~1.5 s. Otherwise fill the ground with the world.
- Test: cover the type. Does each frame still show a picture (a surface, light, an object)? If the answer is "a flat colour" or "a card on a flat colour", the beat has no picture.

## Slop tells for this topic

| AI default | Decision |
|---|---|
| A flat swatch per scene | A surface from the capture or a real material; flat only for a flood under ~1 s |
| Radial glow, vignette, orbs around the logo | Light with a source and a direction, at an event |
| Ghost text at 5-8% opacity, hairline rules, grid patterns, "grain overlay" as decoration (house-style defaults of the HyperFrames skills) | Texture as a surface that belongs to the world; this skill wins where they disagree |
| 3D tilt or 3D bar charts around a flat card | A cropped, held-pose device and a camera move, or a real 3D object with an environment |
| A small card floating on a void | The fragment magnified by the camera in a lit world |
| Glass cards stacked over a gradient | One material, one light logic |
| A generated image as a centred backdrop | A plate that performs (revealed, travelled, lit) |
| Bloom and lens flare as "premium" | Bloom on true light sources only, or none |
| Four rendering styles in one frame | One light, one lens, one drawing style |


---

## FILE: taste/edits.md

# Edits: before, after, why

Corrections that were actually made to films, in prose, from the generation-1 edit log (an earlier generation's private edit log, 18 entries; judge = a blind Claude judge, user = the user) plus the generation-2 notes. A before/after pair is a better teacher than a score. Read it at step 0, and read each lesson with its context: it generalises only as far as the reason does. Add yours: film, beat, before, after, why, who said so.

## Substance: a pipeline is not a film

- **A setup with no payoff.** Astra4 typed a prompt ("Fill out my tax return.") and cut away. The judge: "the task it starts never gets done". After: the answer or result is on screen right after the prompt. Rule of thumb: every prompt, claim or toggle the film starts is answered on screen.
- **Official words over stock words.** Astra4 used a stock AI-launch line ("A new generation of intelligence."); the rival film built on the brand's own launch line, verbatim, scored 7 for concept against 4. After: the brand's real phrasing, quoted exactly. Stock tagline copy is the cheapest tell there is.
- **Type-only film lost to a film with the brand's own picture.** Astra3 had no proof beat and lost 41 to 56 against a film that used the brand's launch photograph. After: the official key visual or the real UI as the picture. Removing slop tells without adding material gave a clean, hollow film (astra3 and astra4 both lost). This is why v2 builds every ground from the capture (`taste/verdicts.md`, "Too sparse").
- **Tasks named, not shown.** Astra v1 flashed capabilities as small labels at random positions for 0.4 s each ("the tasks are named but never shown"). After: one demonstration beat per claim, real UI or a task visibly completing, 1 to 1.5 s, large, at a fixed position.
- **Brand colour from CSS, not from the brand.** Astra3 took a generic blue from the site CSS for a monochrome brand and the blue "read as another company's brand". After: monochrome brand, monochrome film (near-black, white, light). Verify the accent on the board, not in the token list.
- **The name in the house typeface, lit by light.** The without-skill film set the product name in a different wide grotesk with blown-out bloom: "a new 'epic' typeface plus glow reads as a pasted-in template title". After: the name in the brand's own face, light rather than bloom.

## Scale, space, holding

- **A small line on a flat colour is a slide.** Astra3 set a 6-word line small on a flat blue field and buried the payoff word mid-line. After: two big lines, or give the key word its own full-frame beat, on a lit field. A second instance (opus55-v1): short text small on a huge colour field held 4 s, "clean but timid". After: display-size type (96 px and up) or an object on the field; hold equals reading time plus a second. Note the later correction to this: size is spent once (`judgment.md` section 4), and a small line is right when it is the quiet half of a contrast.
- **A static end card read as "the film gave up".** Astra3 held a logo for 6 s, 40 percent of the runtime. After: a 2 to 3 s lockup and the time spent on a proof beat. The same failure recurred in Resend v1 (about 5 s). v2 ceiling: resolved hold 0.6 to 1.4 s, CTA at most a quarter of the film.
- **Inflated UI type turns a product into a slide.** Kiln: UI text was blown up to 33 px and more so the card read at 1080p. After: UI type at real size (15 to 17 pt) and the camera goes macro on the one element. Humans make UI readable by moving the camera, not by resizing the interface. This is the root of gate G1.
- **Numbers.** Count-up tickers with 10 px benchmark labels are "AI-template tells". After: one number, big, with its unit; count-up only when the change is the point; labels 24 px and up. A 440 px number at 43 percent of the width was later pushed to 510 px at 50 percent: the number is the hero, with glyph separation (`type.md`).
- **A 0.2 s "tension beat" as its own scene** was replaced by a sound dip inside a longer held beat. Minimum visual beat is 0.5 s; anticipation belongs to sound.

## Looking real

- **"This looks vibe-coded" (user, Kiln).** Before: a phone outline on near-black holding "Good morning", a dark rounded card "dot Rent in 3 days . $1,450" and a loose "$42". After: a real lock screen (icon, title, time, body) drops in, then a macro push onto the notification; the app screen dense (status bar, large title, grouped rows, tab bar) on the product's own light surface. Why: a dot, a label and a muted value on a dark grey card is the component-library default every AI mock shares; real references show UI with identity, real chrome and density, framed small-in-context or macro. Recorded as the standing rule: no generic web-component cards.
- **Same floor glow under every scene reads as a template.** After: a plain tinted base, light only where it means something (an event, a source).

## Sound

- **Music that ignores the edit scored 5 against 7** for a score synced to the picture. Before: a steady drone and a kick pumping through every cut. After: the arrangement changes at scene cuts, silence before the reveal, SFX on on-screen events. Later refined: not a hit on every cut; one to three hand-placed hits and a dip of 8 to 15 dB before the big move.
- **Headroom and displaced changes** (opus55-astra-updated): AAC at 0.0 dBTP and sound changes landing exactly on 60 percent of cuts became extra mastering headroom and non-hero musical changes moved off the cuts, so the edit does not sound metronomic.

## Plumbing lessons that shipped films blank

- **`tl.set(el, {opacity:0}, 0)` written after the `fromTo` on the same element at the same time.** On a direct seek the later set wins; parallel render workers jump into the film, so a whole scene rendered blank from 1.2 s on. After: initial-state set before the tween, or omitted when t0 is 0. The v2 runtime sets first values itself; run `Motion.selfTest(M)` and look at the render, because a blank scene passes every lint.

## Generation 2 and the first motionmaxxing test (2026-09-29 to 2026-10-05)

- **Killing page chrome was the biggest single jump** (9 of 10 user picks, 09-29 to 09-30). Header bars, kickers, left headline plus phone, footer CTA with an arrow: remove them and give the picture a job.
- **Carry one real material.** The spotify build that carried real cover art from prompt to feed to logo beat the same brief with a headline and a phone, and beat a code-drawn version.
- **Calm legible over frantic** (u5 Halftone): the user picked the calm film. After: pick the energy the brand has; human films' median motion is 6.8 on the look.py scale, the with-skill films averaged 11.7.
- **A chrome-free film can still be hollow.** The v1 Wispr test had no left headline in the final render but did have label chips, five flat swatches, one generic card for 7 s and a web-footer end (`verdicts.md`). After: build from the capture (media plates, product screens), cap the hold on any one object, end on the name.
- **Self-certification fails silently.** A 15 s black render was once reported "VERIFIED / CLEAN" because the lint it ran only read source. After: gates are computed on the render by scripts the agent cannot edit, the agent describes each sheet frame in one sentence, and NOTE.md quotes the numbers.


---

## FILE: taste/verdicts.md

# The user's verdicts

What this user has actually said about films made for them (2026-09-28 → 2026-09-30), with context. Read it before you choose an idea. These are reactions to specific films, not universal rules; generalise them only as far as their context goes. When the user reacts to a new film, append an entry: date, film, quote, what they reacted to, and the narrowest lesson it supports.

## Rejected
- **Slide/PPT layouts are the strongest dislike.** "This looks like a PPT, there is a text on left side, it's in structured." "Clear AI slop… the header, the footer, the text in left side, it is like presentation, it's like slides." Reacting to: header bars with product/version/year, left headline + grey subtitle, kicker above a headline, terracotta hairline, footer CTA with arrow circle.
- **"Still slop, not perfect"**: a big claim on an empty flat ivory field, underline wipe, long holds, ivory/coral "editorial" palette.
- **Copying the example instead of the brand.** "It was just an example. Don't just take the reference from my site… its brand colour is orange, so it should put orange." The look comes from the subject's brand.
- **Copying one reference.** "The goal is not to copy/steal the recreation… take typography from this, gradient from another, effect from another… make something unique."
- **Too sparse.** "It should have more stuff than this, but it should use the animations, the fonts, the logos." Type alone on an empty ground was not enough; they wanted layered product, object and logo motion. (Richness ≠ clutter: see the calm-film pick below.)
- **Vibe-coded objects**: a "patch" drawn as a flat rounded yellow card with a dashed CSS-stitch corner was called slop; so was a dark rounded "Good morning / ● Rent in 3 days · $1,450" card. Objects and UI need real identity, not generic web-component styling.

## Preferred
- Films where every joint had a physical cause (a click floods the frame, a caret becomes a number, the camera dives through a decimal) beat films of repeating cards.
- A film where one small motif carried through every beat of a specific, funny problem ("very good").
- Richer surfaces (photographic plates, a paper ground, a 3D object, real shutter blur) and designed sound (sectioned music, SFX, VO at −14 LUFS) beat flat-vector, silent versions: "Left is better in everyone."
- In one round the user picked a calm, legible film over a frantic, constantly moving one. Energy is not the goal; the right energy for the brand is.
- The user's standing goal: films that look "like an actual motion designer made them, like the references", killing AI slop without boxing the model's own creativity in.

---

## Added 2026-10-05 (motionmaxxing v2)

### Rejected
- **The v1 Wispr Flow film (motionmaxxing v1 test).** User-reported frame: tracked caps `WISPR FLOW` top-left, a chapter counter `02 / SPEAK` top-right, a left-aligned headline on a flat dark ground. It is a slide/HUD template, the same anatomy as the three slop films the user rejected earlier (SuperX reel, "Claude motion reel", "muda": corner name, running counter or timecode, BPM/FPS text, left headline, card on a swatch). Caveat: an autopsy could not find that exact frame in `film/final.mp4` (19.5 s), only its near-twin in the rejected "muda" film; treat the frame as the user's report and the film's other faults as measured. What the same film did, and why each is a fail:
  - Page chrome of any kind (brand label, counter, timecode, metadata, progress hairline) is not rescued by a reason. v1's law text said nothing about it, so the agent shipped label chips ("Messages", "Mail", "Editor") on every shot.
  - Five flat swatch grounds in 19 s (cream, ink, cream, lavender, green) is a deck. v1 had prescribed "ground = brand's darkest or lightest surface, flipped by act". 0 of 9 captured media/screens were used.
  - A 7 s hold on one generic rounded composer card (invented sender names, invented subject lines) is vibe-coded UI, 36% of the film.
  - Headline typed letter by letter with a caret on an empty field: the rule (typing is for the product's input only) was clear and was rationalised away.
  - A stat slide (centred 440 px "4x" over a small label) and a web-footer end card (logo, button, cursor).
  - A pill pinned at one coordinate through five shots reads as a footer dock, not a carrier.
  - 0.9 s of unchanged picture while a card waited; no NOTE.md was written, so nothing was self-reported.
  - Lesson for v2: chrome, deck layouts and swatch grounds are mechanical fails (G5, "Never ship"); the picture is built from the captured material; every delivery has NOTE.md with measured numbers.

### Self-reported, not a user verdict
- **Resend v1 test (a private test run).** The agent's own NOTE.md named the weakest spots: the emptiest stretch is a single small "Email"; the delivered card was 0.33 W for a 0.8 s read; two panels at 0.43 W; the music loop restarted; the end card ran about 5 s. That is the "small card on a void" failure (cf. the dark card on near-black the user called "vibe-coded" in the Kiln round, and the "too sparse" verdict above) and the "6 s static end card read as 'the film gave up'" lesson from the Astra round (see `edits.md`). No user reaction is stored. Lessons: a proof object is magnified by the camera or cropped by the frame, it sits in a lit, textured world, and the end card holds 0.6-1.4 s.

### Picks stored in the evals (for calibration; single rater)
- 09-29 sonnet-55: killing page chrome beat an ivory serif editorial with chrome and bar charts ("L is better").
- 09-30 spotify: one carried motif and a real material beat a left headline + phone; of three builds the one with real cover art won ("C is very good").
- 09-30 five invented brands, two models: 9 of 10 picks were with-skill; the one exception was a calm, legible film over a frantic one.
- 09-30 v2 (rich surfaces, designed sound) over v1 on all three reels: "Left is better in everyone."
- **Pending:** the 10-02 motion-eye A/B results (Spotify, OpenAI Dots) have no stored user pick. Ask before citing a winner; append it here when the user states it.

### Standing instruction for appending
Date, film, quote, what they reacted to, narrowest lesson. Do not generalise beyond the film's context.
