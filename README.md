# My personal website

## Tech Stack
- React with TanStack Start (SPA mode)
- Tailwind CSS
- Deployed on Cloudflare Workers (Static Assets)

## Some challenges

### Creating the ripple buttons
Each click spawns a ripple entry (`{ id, x, y }`) stored in `useState` with a monotonically increasing ID from a `useRef` counter (incremented only inside the click handler, never read during render). This lets multiple ripples animate concurrently without clobbering each other, and each ripple removes itself via `onAnimationEnd` rather than a hardcoded timeout. Coordinates come from `event.currentTarget` (the `<button>`) rather than `event.target` (which could be an inner `<span>`), and keyboard activations (`event.detail === 0`) center the ripple instead of spawning it at `(0, 0)`.

### SVGs vs images
I initially opted for SVGs since who doesn't want infinitely scalable graphics. But I found that the draw paths of SVGs are tightly coupled with its `viewbox` property. This means it isn't trivial to alter the dimensions of the SVG which made aligning multiple SVGs together difficult. Images didn't have this issue. However, using `img` also made changing its color on hover more complicated (needed to use `hue-rotate`, `brightness`, `saturation`). I wouldn't have had this issue with SVGs where I could've simply declared the final HSL code I wanted (or Tailwind class in my specific case).

## Credits
All the code in this repository is original, but the design was heavily inspired by [Gazi Jarin](https://gazijarin.com/#about) and [Brittany Chiang](https://v4.brittanychiang.com/).