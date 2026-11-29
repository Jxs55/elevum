# Visual language

## Composition

Establish a clear hierarchy, focal point(s) appropriate to the viewport and reading task, grid, spacing scale, optical alignment, and purposeful negative space. Balance visual weight and asymmetry; break the grid only when it directs attention. Use scale, overlap, light and blur to suggest depth where appropriate. Negative space can be intentionally quiet; remove only accidental emptiness. Give sections distinct pacing without changing their identity. Use consistent tokens for background, ink, accent, muted, spacing, radius, border, shadow, type and motion; integrate with existing system rather than replacing it indiscriminately.

## Typography

Choose type by brand personality, script/language support, licensing and legibility, not novelty alone. Usually one display family and one reading family (or a single flexible family); justify deviations. Define display/body/UI scales, responsive `clamp()` ranges, optical kerning and tracking, weights, line heights and measure. Aim for 55–75 characters per line for long reading where feasible. Negative tracking at large sizes and expanded tracking on small uppercase may help; test actual glyphs instead of forcing it. Use `text-wrap: balance`/`pretty` as progressive enhancement, variable font axes only when they add value. Preserve actual semantic text and accessible names when splitting animated text. Check overflow, wrapping, zoom, font fallbacks and layout shift. Never render important text only as an image.

## Color and material

Select a palette from the brand/concept: background, ink, accent(s), muted and functional colors. A warm/cool neutral and one or two accents are useful starting points, not requirements. Use pure black/white or extra colors if meaningful. Material can derive from paper, metal, fabric, glass or product patterns. Subtle texture around 2–6% luminance difference is a starting point, not a constraint. Verify contrast against actual rendered backgrounds: normal text 4.5:1; large text 3:1; applicable non-text UI boundaries/states 3:1. Preserve semantic status colors. Never rely on color alone.

## Immersive recipe (optional)

A hero subject may occupy 70–90% of viewport height and bleed past a boundary. Display type may use `clamp(4rem, 16vw, 22rem)` and tight leading around 0.8–0.9, only if it fits the content. Use foreground/background layering and strong contrast of scale. Small metadata must remain readable. On mobile, compose/crop art deliberately rather than shrinking the desktop, but never obscure copy, controls or subject meaning. Validate the static frame without effects.

For detailed sizing, layout tokens and intentional deviations, read [design system](design-system.md). For interactive state consistency, read [microinteractions](microinteractions.md).
