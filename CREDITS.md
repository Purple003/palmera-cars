# Palmera Cars — Asset Credits & License Register

Every external image or visual asset used by this project **must** have an entry here
before it ships: file path, source URL, photographer, license, commercial-use
confirmation, and date verified. **Unverified assets are not used.**

Non-agency imagery is labelled in the UI (FR/EN/AR) as illustrative / licensed
placeholder photography. It is never presented as final client photography.

## Current assets

| File | Usage | Source & photographer | License | Commercial use | Status |
|---|---|---|---|---|---|
| `public/brand/palmera-logo.webp` | Official logo in header, footer and metadata slot | Supplied by the client at the exact path `public/brand/palmera-logo.webp` (verified on disk 2027-01-01; 988 × 988 px, 32,984 bytes) | Client-owned brand identity | Yes — display only; rendered untouched with intrinsic aspect ratio preserved (`object-contain`), never recolored, redrawn, cropped or distorted | **Final official asset.** The square badge already contains the PALMERA wordmark; the header/footer additionally render an HTML text lockup beside it for legibility at small sizes. |
| `public/photos/hero-desktop.jpg` (2400 × 1350, 16:9 art-directed crop) and `public/photos/hero-mobile.jpg` (1200 × 1500, 4:5 art-directed crop) | Homepage hero photograph — one source photo delivered as two crops: desktop full-bleed cover with left/right dark-green scrims; mobile dedicated stage with the whole vehicle kept inside the frame | **Photo:** “Black Bmw Car on Road during Sunset” by **Dmitry Limonov** — page: <https://www.pexels.com/photo/black-bmw-car-on-road-during-sunset-10507791/> · photographer: <https://www.pexels.com/@limonophoto/> · original file (2520 × 3151): <https://images.pexels.com/photos/10507791/pexels-photo-10507791.jpeg> · local derivatives produced 2027-01-01 with sharp (desktop crop source y=940, h=1417; mobile full-frame 4:5), mozjpeg q84 | **Pexels License** — <https://www.pexels.com/license/> (verified 2027-01-01 via the live photo page JSON-LD: creator “Dmitry Limonov”, license URL pexels.com/license). Free for commercial use and modification; attribution not required but given here and in the hero caption. | Yes, under the Pexels License. **Trademark/plate caveat:** the vehicle is a BMW X3 with a visible Russian plate; Pexels terms do not grant trademark/endorsement rights and the plate is not Moroccan. Used solely as a generic luxury-SUV illustration for a car-rental service, not as the client’s fleet or an endorsement. The plate remains visible in the hero and is not Moroccan; this is a temporary licensed stand-in, so replace with client-owned or brand-cleared photography before launch. | **Temporary licensed placeholder, not client photography.** Chosen after visually reviewing ten candidates against the brief (black luxury SUV, dramatic golden backlight/flare through pines, glossy paint reflections, dark forest-green/gold surroundings, cinematic grade). The earlier candidate `37049414` was rejected after visual inspection (flat hazy daytime light, blown pale sky — not the required golden cinematic look) and its file was deleted. Hero caption states “Photo illustrative · Licence Pexels” (FR) / “Illustrative photo · Pexels License” (EN) / “صورة توضيحية · رخصة Pexels” (AR). |
| OG preview image (`app/[lang]/opengraph-image.tsx`) | Social-share image (1200 × 630) | Generated at build time with `next/og` from `hero-desktop.jpg` plus brand colours/typography | Same Pexels License terms as the source photograph; generated composition is original code | Yes | Live. Inherits the temporary-placeholder status of the hero photo. |
| Favicon `app/favicon.ico` | Browser tab icon | Scaffold default carried over from the initial Next.js project — **not** derived from the Palmera logo | Framework default | N/A | **To replace** with an icon exported from the official logo. |

## Removed in the photography-first redesign (2027-01-01)

The previous interactive-3D direction was explicitly cancelled by the client. The
following were deleted from the working tree after a full source backup was made:

- `components/hero/car-scene.tsx` — procedural R3F vehicle (the source of the cartoonish look).
- `components/Aurora.tsx`, `components/AnimatedContent.tsx`, `components/Magnet.tsx`,
  `components/SplitText.tsx`, `components/SpotlightCard.tsx` — React Bits / GSAP decoration.
- `public/demo/hero-fallback.jpg` — unverified AI-style placeholder copied from the
  read-only `zellige-drive` exploration. It is **not** used anywhere in the redesign.
- npm dependencies uninstalled: `three`, `@react-three/fiber`, `@react-three/drei`,
  `gsap`, `@gsap/react` (56 packages removed).
- The hero no longer contains WebGL, GLB loading, drag-to-rotate, headlights,
  day/night, colour selection or any configurator control. The vehicle image is static.

**Pre-removal source backup (do not delete):**
`C:\Users\PC\AppData\Local\Temp\opencode\palmera-cars-step2-backup-20270101-181615`
— complete copy of the project excluding `node_modules`, `.next` and `.git`
(245 files), including the old 3D implementation and this file’s prior version.

## Assets still missing (client action needed)

1. **Final hero photograph** — client-owned automotive photography is priority 1;
   otherwise a commercially licensed image with a clean trademark position. Brief:
   dark luxury SUV/premium vehicle, dramatic golden backlight/rim light, realistic
   paint reflections and shadow, deep forest-green/black surroundings, cinematic
   automotive advertising grade, ≥ 2400 px wide, with a mobile-crop-safe composition
   (whole vehicle visible in portrait crop).
2. **Fleet/category photography** for the seven categories and the 24 sample cars
   (Step 3 scope). Until supplied, fleet imagery must carry the “Illustrative photo”
   label in FR/EN/AR.
3. **Agency favicon/app icons** exported from the official logo.
4. Optional Marrakech / palm / architecture photography for supporting sections —
   agency-owned or licensed only. Instagram content is a brand reference, **not** a
   source of reusable images.

## Verification log

- 2027-01-01: Logo file confirmed present and inspected (square 988 × 988 badge:
  palm + SUV silhouette + PALMERA / CARS · MARRAKECH / by CLA Company).
- 2027-01-01: Hero candidate verified in a real browser against the live Pexels
  page; photographer, profile URL, license link, dimensions and JSON-LD creator
  recorded above. Downloaded through the official `images.pexels.com` CDN.
- 2027-01-01: Pexels License terms verified at <https://www.pexels.com/license/>
  (commercial use permitted; attribution not required; no resale of unaltered
  copies; depicted trademarks/people remain the licensee’s responsibility).
- 2027-01-01: Ten Pexels candidates downloaded to a temp folder and visually
  inspected. Photo `10507791` (Dmitry Limonov) selected; creator/profile/license
  re-verified from the live page JSON-LD. Desktop and mobile crops generated
  locally with sharp and visually checked to keep the entire vehicle in frame.
  Rejected candidate `37049414` and the old `hero-placeholder.jpg` removed from
  `public/photos/`.
