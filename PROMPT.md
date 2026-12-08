# Prompt used to create the Arbor Residence home page

This is the prompt that was used to generate the project. Paste it into an AI coding tool inside an empty Next.js project to reproduce the build. The images listed at the end must already exist in `/public/home/*` (see `BUILD_STEPS.md` for how they were made).

---

Build the home page of a luxury residential-development website using Next.js 15 (App Router), TypeScript and Tailwind CSS only. No custom CSS files, no CSS keyframes, no inline <style>. Use Tailwind utilities and theme tokens in tailwind config. All motion uses GSAP + ScrollTrigger, with Lenis for smooth scroll, initialised in one client provider. Use next/image for all images. Apply the installed skills: Emil Design Engineering for animation and interaction details, Impeccable Design for layout, typography and spacing, Taste for a restrained, premium look.

PROJECT: "Arbor Residence" (placeholder name). Tone: calm, architectural, editorial. Palette: warm off-white, deep forest green, soft charcoal text, one muted gold accent. Typography: a refined serif for headings, a clean sans for body, generous letter-spacing on small uppercase labels. Define all of this in the Tailwind theme.

GLOBAL
- Preloader: full-screen, shows a percentage counter from 0% to 100% tied to real image-load progress, then slides up to reveal the hero.
- Fixed header: logo left, "Inquire" button and "Menu" button right. Menu opens a full-screen overlay with staggered link reveal: Home, 3D Experience, Residences, Business, Retail Spaces, Location, Amenities, Contact, About, FAQ, plus an EN / SR switch.
- Smooth scrolling with Lenis, synced to ScrollTrigger.
- Fully responsive, with separate mobile image crops where needed. Respect prefers-reduced-motion by disabling pinned scroll effects.

SECTIONS (in this order)
1. Hero: full-viewport background image (leaf canopy), large title centered, subtle parallax and slow scale-down as the user scrolls.
2. Story, pinned: section pins while three text blocks (labelled 01, 02, 03) cross-fade and shift vertically over the background. Small counter shows the active step. Includes a design statement, a vision statement, and a heading with a short paragraph and an "Explore Our Apartments" link.
3. Location: large image left, text right. Below, a list of 6 nearby places (station, school, mall, business park, food market, airport). Selecting or hovering one swaps the description panel with a fade and shows walking and driving minutes.
4. Residences teaser and Business/Retail teaser: two large image blocks with headline, short text and link. Image scales slightly on hover; text reveals on scroll.
5. "Your roots", pinned: two images cross-fade while a heading and short line stay fixed. CTA "Explore residences".
6. Amenities: full-bleed background, heading and paragraph listing gyms, rooftop parks and a top-floor café.
7. "View from above": pinned horizontal scroll gallery of 3 wide images driven by vertical scroll.
8. Installment plan: 5-step timeline (20% / 20% / 20% / 30% / 10%) with a progress line that draws as it scrolls into view, plus a "Building permit" PDF link.
9. Newsletter form: first name, last name, email, consent checkbox, "Let's begin" button. Validate on the client and submit via a server action.
10. Footer: nav links, social links, phone number, legal disclaimer, large footer image with decorative tree images on the left and right that rise slightly on scroll.

CONTENT
Use clearly marked placeholder text and images from /public (I will replace them). Keep all copy in a typed content file.

MOTION RULES
- Easing: power3.out for reveals, power2.inOut for pinned transitions.
- Reveals: fade + 24px translate, staggered 0.08s.
- Pinned sections use scrub: 1 for smoothness.
- Every animation lives in a reusable hook; clean up ScrollTrigger on unmount.

I will supply a screen recording of the real site next. Leave the timing values in one config object so they can be tuned to match it exactly.

DELIVERABLES

- Working project that runs with npm run dev, clean component structure (one component per section), strict TypeScript, no lint errors.
- Images are already in /public/home/* using these exact paths: introduction/leafs.webp, location/location.webp, residences/residences-hero.webp, business/business.webp, roots/image2.webp, roots/image3.webp, amenities/amenities-bg.webp, horizontal/horizontal.webp, horizontal/1.webp, 2.webp, 3.webp, installment/image.webp, installment/image-t.webp, footer/front.webp, footer/tree-l.webp, footer/tree-r.webp. Use these paths in a typed content file. Do not generate or substitute images.

---

## Follow-up prompts used after the first build

### Hero intro video (made with an image-to-video tool, first frame + last frame mode)

**Step 1 - last frame (finished building)**

> Photorealistic architectural photograph of a luxury residential building, "Arbor Residence". Front elevation, perfectly frontal, symmetrical composition, eye level. Pale warm limestone and light oak timber facade, tall arched openings, deep recessed balconies with lush planted terraces, slender stone columns, a lush mature tree on each side. Soft overcast morning light, calm and airy, bright pale-cream sky. Large empty pale area above and around the building so a title can sit over it. Editorial architectural photography, premium, calm, muted palette of warm off-white, soft green and a touch of muted gold. No text, no logos, no people, no cars. 16:9, 2560x1440.

**Step 2 - first frame (line drawing of the same building)**

> Convert this exact building into a fine architectural pencil line drawing on warm off-white paper with subtle paper grain. Same composition, same framing, same proportions, line for line. Thin charcoal outlines only, no shading, no color, no fill. No hand, no pencil, no pen, no tools, no text, no people. 16:9, 2560x1440.

**Step 3 - video**

> Fine ink outlines gradually appear on their own across the paper, adding the windows, balconies, columns and foliage until the elevation drawing is complete. Then the drawing softly dissolves into the finished photorealistic building, and color and light bloom upward from the ground. The camera is completely static and locked, with no zoom or pan. The building keeps the same shape, proportions and position from start to end. Calm, slow, elegant pacing, soft overcast light.

Negative prompt: `hand, fingers, arm, person, pencil, pen, brush, tool, camera movement, zoom, pan, shake, morphing, melting, extra floors, different building, text, watermark, logo`

Settings: 16:9, highest resolution, about 8 seconds, audio off.

### Changes requested on the video behaviour

- The hero video plays once and holds its last frame (no loop).
- It starts only after the preloader curtain has fully lifted.
- Scrolling is locked until the video ends.
- Playback speed is adjustable in one place (`lib/motion-config.ts`).
- Only the clip up to the columned building is used; the later frames (where it morphs into a different building) are cut.
- The hero still image is the same building as the last video frame.
