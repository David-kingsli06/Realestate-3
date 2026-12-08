# How the Arbor Residence project was built

A step-by-step record of how this project went from a prompt to the finished page. The prompt itself is in `PROMPT.md`.

## Stack

- Next.js (App Router), React, TypeScript (strict), Tailwind CSS v4 (theme tokens in `app/globals.css`)
- GSAP + ScrollTrigger for all motion, Lenis for smooth scroll (one client provider)
- `next/image` for images, a plain `<video>` for the hero video

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npx tsc --noEmit
npm run build
```

## 1. Generate the code from the prompt

1. Created the project with Create Next App.
2. Gave the prompt in `PROMPT.md` to the coding tool.
3. Result: one component per section in `components/sections/`, a `Header` with the menu overlay, a `Preloader`, and a `SmoothScrollProvider` that initialises Lenis and ScrollTrigger once.
4. All copy lives in `lib/content.ts` (typed, English and Serbian). All timing values live in `lib/motion-config.ts`. All animations live in reusable hooks in `lib/use-gsap-animations.ts`.

## 2. Review and fix the first build

1. Ran `tsc`, `eslint` and `next build`, then loaded the page in headless Chrome at desktop and mobile sizes.
2. Fixed the mobile header: the logo wrapped onto two lines on narrow screens, so it now stays on one line and the Inquire button is slightly smaller on phones.
3. Found that every image slot showed a placeholder because the files did not exist yet.

## 3. Add the images

1. Wrote an image prompt for each of the 16 slots listed in the prompt (paths under `public/home/`).
2. Generated the images with an AI image tool.
3. Processed them with a small Python script (Pillow): cover-crop to each slot's aspect ratio, export as WebP, lower the quality until each file is 300 KB or less.
4. The two footer trees needed transparent backgrounds. Cut them out with OpenCV (flood fill plus a soft matte) so the canopy has no white pockets.
5. Saved the files at the exact paths the content file expects.

## 4. Add the hero intro video

1. Studied the reference site's opening: a full-screen muted video. Did not copy any of its files; the video here is original.
2. Generated the video with an image-to-video tool using a first frame (line drawing) and a last frame (finished building). The prompts are in `PROMPT.md`.
3. Cleaned the clip with ffmpeg and OpenCV:
   - removed the audio track
   - removed the generator watermarks frame by frame
   - cut the clip at the last frame of the columned building, because later frames morph into a different building
   - re-encoded as H.264 MP4 (`public/home/hero/hero.mp4`, with `hero-mobile.mp4`)
4. Made the final video frame the hero still image (`public/home/introduction/hero-building.webp`), so the still and the video end on the same building.

### How the hero video behaves

- The video stays on its first frame under the preloader. The preloader counter also waits for that first frame.
- It starts playing only after the preloader curtain has fully lifted.
- It plays once at a speed set in `lib/motion-config.ts` (`video.heroPlaybackRate`) and holds its last frame. It does not loop.
- Scrolling is locked until it ends. A safety cap (`duration.heroIntroMaxLock`) unlocks scrolling if the video stalls.
- The hero text stays hidden until the video ends, then fades in on a frosted panel so it is readable over the building.
- The still image is hidden while a video is expected, so it never flashes when the curtain lifts. It shows for visitors with reduced motion, or if the video fails to load or start.
- The video pauses while the hero is off screen.

## 5. Test

For every change, ran lint, type-check and a production build, then checked in headless Chrome:

- video plays after the curtain, at the set speed, ends and holds its last frame
- wheel, touch and keyboard scrolling are blocked during the video and work after it
- the video does not restart when scrolling away and back
- no console errors on desktop, mobile and reduced-motion runs
- frame-by-frame sampling around the curtain lift to confirm that neither the hero text nor the still image flashes

## Project layout

```
app/                    layout, page, globals.css (theme), actions/newsletter.ts (server action)
components/             Header, Preloader, providers/SmoothScrollProvider, sections/*
lib/                    content.ts, motion-config.ts, use-gsap-animations.ts
public/home/            all images (WebP) and hero/ video files
public/docs/            building-permit.pdf
```

## Known limits

- The hero video is 1280x720, so it is softer than the still image on large screens.
- The mobile video is the same wide clip as desktop, so phones show the centre of the building.
- Contact details, addresses and legal text in `lib/content.ts` are placeholders.
