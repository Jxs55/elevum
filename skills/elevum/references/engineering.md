# Engineering, responsiveness and performance

## Set budgets before implementation

Illustrative starting targets: LCP ≤2.5s, INP ≤200ms, CLS ≤0.1 at the 75th percentile of field visits; initial compressed JS around 200KB and hero media around 250KB where realistic. Adjust to stack, asset complexity and device requirements; distinguish budgets from measured results. Target smooth frame pacing (e.g. 60fps on a 60Hz device) and avoid long main-thread tasks (>50ms) during interaction. Use optimized AVIF/WebP, appropriate srcsets, short compressed video with poster, WOFF2 subsets and only necessary font preloads. Defer heavy 3D and below-fold work; avoid redundant animation loops, layout thrashing, and unnecessary re-renders. Set reasonable WebGL DPR caps (e.g. 2 desktop, 1.5 mobile) and pause rendering when hidden/offscreen. Avoid forcing a loader; make real loading states honest.

## Progressive enhancement

A: capable device, full intended experience. B: constrained device, fewer layers/particles or postprocessing; preserve meaning. C: static equivalent for reduced motion, unsupported WebGL or severe resource constraints. Reduced motion is a user preference, not a device classification. Use feature detection, user preference and observed performance rather than assuming all phones are weak. Avoid expensive startup benchmarking or changing layout unpredictably. Preserve a fully usable baseline without JS effects where feasible.

## Responsive and accessible

Design for actual content and multiple widths, e.g. 320/390/768/1024/1440; test orientation, touch, keyboard, zoom, focus, menus, overlays, long content, anchor/back navigation, error and loading states. No accidental horizontal overflow. Use semantic landmarks, proper headings, real controls, accessible names, alt text and captions where needed, visible focus, appropriate hit areas, and contrast checks. Reduced motion should remove nonessential movement without hiding information. Sound off by default with explicit control. Primary action must be findable at appropriate points. Functional content cannot depend solely on hover, color, motion or WebGL.

## Measurement

Capture desktop/mobile renders; test actual mobile when available, not just emulation. Use DevTools Performance for frame pacing, long tasks, memory and layout shifts, Lighthouse for lab diagnostics, and CrUX/PageSpeed field data or web-vitals instrumentation for real-user metrics. Lighthouse lab scores and TBT are not field INP; a newly deployed site may have no field data. Record viewport, device, throttling, browser, route, build and date. Measure baseline vs after under the same conditions, preferably multiple runs. Mark untested claims and unavailable tools explicitly. No invented metrics. Verify existing project tests/builds and routes, including affected interactions; avoid overwriting unrelated files.
