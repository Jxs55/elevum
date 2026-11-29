# Creative patterns library

Choose a technique to solve a specific creative problem, not to tick a box. Prototype the smallest version, compare with a static composition, and remove it if it adds weight without meaning.

| Pattern | Use when | Implementation direction | Fallback / risk |
|---|---|---|---|
| Dither / halftone | Pixel culture, archival material, editorial contrast | Pre-render raster or small shader | Static asset; don't obscure faces/text |
| Displacement / refraction | Material, glass, fluid metaphor | Local SVG filter, shader or compositing | Static crop; avoid costly full-screen filters |
| Kinetic type | Words carry the story | Semantic HTML, transforms, masked lines | Unsplit readable text |
| Editorial grid break | Feature or image deserves emphasis | CSS Grid, controlled overlap | Straight readable mobile grid |
| Exploded 3D view | Product components are meaningful | Mesh groups, camera and timeline | Labeled static diagram |
| Continuous object | Same subject changes meaning across chapters | Shared element or persistent scene | Match cut or normal layout |
| Cinematic montage | Narrative needs contrasts in time/scale | Poster, crops, short clips, hard cuts | Static sequence, captions |
| Interactive specimen | User benefits from exploring variations | Native controls, canvas/SVG where needed | Accessible selection/list |
| Physical texture | Brand has tactile material | Compressed tile or procedural texture | Solid background |
| Cursor-local reveal | Discovery adds meaning, not essential access | Mask or bounded pointer interaction | Tap/focus or ordinary reveal |
| Scroll-driven diagram | Progressive explanation of a complex process | Sticky only if useful, state-driven timeline | Normal ordered steps |
| Quiet precision | Trust, luxury, clarity | Type, alignment, deliberate spacing | No added motion necessary |

For every selected pattern document intent, trigger, visual states, desktop/mobile variant, reduced-motion behavior, cost and cleanup. Do not clone a reference site's signature execution.
