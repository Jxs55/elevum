# Design system: sizing, alignment and contextual consistency

## Establish the system before styling
Inspect existing tokens, CSS variables, Tailwind theme, component variants and responsive layout. Reuse approved tokens; introduce new ones only to solve a documented gap. Do not migrate unrelated views. For new work, define a scale with semantic aliases for component padding, inline gaps, stack gaps, section spacing, gutters, container max widths, control heights, icon sizes, borders, radii and type. A 4px-based scale (4, 8, 12, 16, 24, 32, 48, 64, 96, 128) is an example, not a mandate; fluid spacing with clamp() and optical adjustments can be appropriate. Use logical CSS properties and gap rather than accumulating arbitrary margins. Preserve density variants and align controls with shared baselines, not their raw bounding boxes alone.

## Layout and components
- Establish page edges, grid columns, container widths, section rhythm and responsive gutters. Align repeated sections to common anchors unless a deliberate composition breaks them. Use intrinsic sizes, min/max widths and appropriate wrapping; avoid rigid dimensions for variable content.
- Equivalent components share sizes, variants, icon alignment, internal padding and state styling. Reuse existing primitives rather than duplicating nearly identical components. Controls should have appropriate hit areas (aim for 44 CSS px where practical; assess applicable WCAG 2.2 AA 24 CSS px target size and exceptions). Decorative icons can be smaller than their hit areas.
- Check text baselines, optical centering, perceived spacing, icon stroke weight, card edges, alignment across rows and vertical rhythm. Avoid awkward isolated offsets, accidental gaps, inconsistent card heights where comparison matters, and layout shifts on state changes.
- Test narrow, mid and wide viewports, long labels, localization, browser zoom, wrapped lines and real content. Use responsive tokens and grid changes rather than scaling the desktop down. Avoid unnecessary fixed positioning and horizontal overflow.

## Coherence without uniformity
Retain the brand's visual grammar (type, palette, material, spacing and interaction vocabulary), not a rigid template. If a layout or effect conflicts with content, clarity, device constraints or accessibility, change the composition or remove the effect. Preserve familiar controls where they improve use. Document intentional departures: location, reason, shared anchors and responsive behavior. A quiet pricing table may belong in an experimental site; a dramatic hero need not dictate every section. Never force originality into a control whose purpose requires familiarity.

## Verification
Review actual screenshots with grid overlays or computed styles where available. Sample repeated controls and spacing across sections and states; compare against tokens and flag unexplained deviations. Verify contrast, wrapping, zoom, alignment and responsiveness. Document exceptions and fix the underlying shared primitive when the same defect recurs. Do not claim a pixel-perfect audit without inspecting the render.
