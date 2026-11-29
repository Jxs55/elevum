# Microinteractions: feedback and craft

Every interactive element should communicate affordance, input acknowledgement and outcome. Every applicable state must be designed; motion is optional. Do not give static content fake click affordances. Start from the component's meaning and brand motion vocabulary. Prefer subtle, responsive changes to color, underline, icon, opacity, transform or material; reserve signature effects for high-value moments. Never delay the action until an animation finishes.

| Control | Applicable feedback |
|---|---|
| Button / CTA | Hover on fine pointers, visible keyboard focus, pressed, pending, success/error and disabled when applicable; subtle icon shift or material change if meaningful |
| Link / navigation | Hover and focus, current location, activation; underline or indicator that conveys meaning |
| Form control | Focus, input, validation, pending and error; stable layout, clear label and textual feedback |
| Card / selectable row | Selection, hover/focus if truly interactive, activation; no tilt or movement that obscures content |
| Toggle / checkbox | Clear selected and unselected states; accessible checked state and immediate feedback |
| Dialog / drawer / menu | Intentional open/close, focus management, Escape, no blocked input; restore focus where appropriate |
| Async action | Visible progress when useful, truthful result, retry on failure and protection from duplicate submission |

## Motion rules
Use a shared duration/easing scale (e.g. 100–180ms press, 150–250ms hover, 200–350ms small transitions as starting points). Keep feedback interruptible, reversible where sensible and responsive to rapid input. Prefer CSS/WAAPI for small effects; use the existing motion library when justified. Avoid layout shifts and expensive effects; do not animate disabled controls or hide focus. Use `:focus-visible`, fine-pointer media queries, meaningful touch/keyboard alternatives and native semantics. Reduced motion should remove nonessential displacement, scale and continuous motion while retaining immediate visual feedback. Async success/error must reflect actual state and be announced where appropriate; never fake functionality. Keep target sizes, contrast and accessible names intact.

## Audit
Inventory interactive controls and applicable states, then test pointer, keyboard and touch, rapid repeated input, error/loading paths and reduced motion. Check that an effect improves feedback or personality rather than becoming decoration. Capture key states and record failures; don't claim untested states pass.
