# Aayush Garg · Scroll Portfolio

A scroll-driven portfolio built with **React + TypeScript + Vite**, animated with **GSAP ScrollTrigger** and smoothed by **Lenis**.

The story, in order:

1. **Hello, Welcome** fills the screen.
2. An upright glove (four fingers, one-finger-thick thumb) sweeps in, pushes the text off the right edge and drags the **About** panel in behind it.
3. A slim, cap-sized fountain pen draws a sleek curve; **Skills** cards appear as the nib passes them.
4. The camera pans across the room to **Projects**.
5. The screen shakes and every project tumbles out of frame; **Highlights** settle in.
6. The highlights are hit like a pane of glass: cracks spread from the impact, the glass shatters into shards that fly out and fall, and **Contact** comes out from behind them.

Every animation is *scrubbed*: it is a pure function of scroll position. Stop scrolling halfway and the hand, pen and camera stop at exactly that frame. Nothing is triggered by a tiny scroll.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build
```

Deploy `dist/` anywhere static (Vercel, Netlify, GitHub Pages).

## Edit your content (no animation code involved)

Everything on screen comes from `src/data/`:

| File | What it controls |
| --- | --- |
| `profile.ts` | name, roles, tagline, summary, email |
| `education.ts` | school, degree, dates |
| `skills.ts` | the skill cards on the pen scene (add or remove groups freely) |
| `projects.ts` | project cards (add or remove freely) |
| `highlights.ts` | achievements, practice, interests |
| `links.ts` | GitHub, LinkedIn, LeetCode… **add your URLs; empty ones are hidden** |
| `sections.ts` | navbar entries |

Your resume is served from `public/Aayush_Garg_Resume.pdf`. Replace the file to update it.

## Project structure

```
src/
  main.tsx, App.tsx        entry and top-level wiring
  data/                    all editable content
  types/                   TypeScript shapes for the content
  scenes/                  one React component (+ CSS module) per scene
  components/
    layout/                Stage, Navbar, SceneDots, ScrollProgress
    graphics/              GloveHand, FountainPen, CurveLine, RoomBackdrop, ShatterLayer
    ui/                    SplitText, Chip, ChipList
  animations/
    masterTimeline.ts      the order of the story (start here)
    entrance.ts            first-load text animation
    scenes/                one timeline per scene (hand, pen, room shift, shake/fall, shatter…)
    helpers/               proxy tween, path maths, small DOM utilities
  hooks/                   smooth scroll, timeline lifecycle, viewport size, reduced motion
  lib/                     gsap setup, tuning constants, curve and shatter geometry
  styles/                  tokens, base reset, reduced-motion layout
```

Rule of thumb: **a scene's look lives in `scenes/`, its motion lives in `animations/scenes/`.**

## Common changes

- **Scroll feel:** `src/lib/constants.ts`. `SCROLL_UNIT_VH` is how much scrolling each beat costs (lower = faster), `SMOOTH_SCROLL_LERP` is how quickly the page catches up with your wheel (higher = snappier, lower = glidier), `WHEEL_MULTIPLIER` is wheel sensitivity.
- **Longer or shorter beats** (hand, pen, shake…): the `DURATION` object in the same file.
- **Reorder or remove a scene:** edit the `place(...)` calls in `src/animations/masterTimeline.ts`.
- **Change the pen's path:** `curvePoint` in `src/lib/curve.ts`. The line, pen and card positions all follow it.
- **Change the glove:** `PARTS`, `PALM` and `CUFF` in `src/components/graphics/GloveHand.tsx` (each finger is one thick line).
- **Change the pen size:** `FountainPen.module.css` (width and height, plus the matching nib-tip origin in the comment).
- **Change the glass shatter:** `RINGS` and `SECTORS` in `src/lib/shatter.ts` control how many shards and how fine they are near the impact; timings are in `src/animations/scenes/shatterScene.ts`.
- **Colors and fonts:** `src/styles/tokens.css` (and the `--hue` in `Stage.module.css`, which drifts from blue to violet during the room shift).
- **Swap the hand for something else** (a bullet, a broom): replace `GloveHand`, keep the `data-hand-wrap` and `data-hand` attributes.

## Notes

- **No database.** This is a portfolio; the content is typed data in `src/data/`, which is faster, free and has nothing to break. If you later want a contact form or visitor counter, Supabase (free Postgres) is the easiest add-on.
- **Reduced motion:** visitors with "reduce motion" enabled get a plain stacked layout with all content visible.
- **Resizing:** the story rebuilds itself for the new viewport size and keeps the reader's place.
- **Mobile:** works with native touch scrolling; layout switches to a vertical pen curve on tall screens.
