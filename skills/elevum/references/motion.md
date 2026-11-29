# Storytelling, motion and technology

Narrative can be before → problem → decision → result, or another arc appropriate to the content. Use real proof. Make the first two sections clear and compelling. Connect sections when meaningful; hard cuts and quiet sections can be deliberate. Motion should guide attention, explain state, reveal relationships or reinforce brand personality. Define a vocabulary (precise/mechanical, organic, editorial, etc.), 2–3 curves and a duration scale; choose durations by function. A hero reveal of 0.8–1.4 seconds is a starting point, not an obligation; never delay critical content for an intro. Avoid hiding the LCP candidate until animation finishes. Verify paint timing rather than assuming a transform or mask is free.

| Technique | Purpose |
|---|---|
| Morph | Evolve shape with SVG, mask or shader |
| Match cut | Link scenes via shape, color or position |
| Shared element | Preserve continuity as an element changes role between views |
| Camera motion | Reframe, pan or zoom a world |
| Material transition | Change light/texture to mark a chapter |
| Parallax | Show different layers of depth |
| Hard cut / static | Create contrast, clarity or rest |

Scroll-linked motion must support native touch, keyboard, scrollbars, anchor links, browser back/forward and interruption. Make progress reversible where appropriate; avoid scroll hijacking, mandatory audio, excessive pinning and effects that block access. Hover behavior must have keyboard/touch equivalents when functional. Respect reduced motion with an equally usable composition; pause offscreen and hidden loops. For cursor effects use fine-pointer detection and cleanup. Do not animate reading text away from its baseline unnecessarily.

## Parallax recipe (only when useful)

Assign depth 0–1; keep reading text fixed relative to its natural layout. Use transforms and modest amplitude (up to ~20% layer height, 10–30px pointer displacement or small rotation). Oversize layers to prevent gaps. Separate cursor and scroll transforms in nested wrappers. Reduce motion on mobile; no reliance on gyroscope. GSAP ScrollTrigger scrub or CSS scroll-driven animation may fit; CSS support must be checked and baseline static. Clean up subscriptions and triggers on route/component teardown.

## Stack selection

| Need | Options |
|---|---|
| Simple state, hover, reveal | CSS transitions/keyframes, WAAPI |
| Simple scroll-linked animation | CSS scroll-driven animations with fallback |
| Shared elements / routes | View Transitions API or GSAP Flip |
| Complex scroll choreography | Existing Anime.js, GSAP/ScrollTrigger or equivalent appropriate to the stack |
| JS timelines and interactions | Anime.js, GSAP, Framer Motion or WAAPI |
| Vector illustration / morph | SVG with CSS/JS |
| Generative 2D | Canvas 2D |
| 3D materials, camera | Three.js or React Three Fiber |
| Image distortion, depth map | WebGL shaders with static fallback |

Use the project's existing libraries before adding one. Only one smooth-scroll controller at most, if truly necessary. Read official docs for current APIs and browser support. Discover specialist skills for nontrivial selected techniques according to [skill discovery](skill-discovery.md); installation remains optional and must be inspected/authorized first. Apply [microinteractions](microinteractions.md) to applicable control states. No agent-specific directory or automatic commits. Useful documentation: https://developer.mozilla.org/ ; https://animejs.com/documentation/ ; https://gsap.com/docs/v3/ ; https://threejs.org/docs/ .
