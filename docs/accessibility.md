# Accessibility

- The switch exposes `role="switch"` and `aria-checked` on a native button.
- The vector selector uses a native fieldset, legend and radio options; the meter uses a labelled native range input.
- Beacon Disclosure uses native `details` and `summary`.
- Tether Tabs use a tab list, named tabs and tab panels with roving tab stops. Left/Right/Home/End navigate and activate.
- The notice uses a status region, stays available without a timer, and returns focus to the trigger on dismissal.
- A visible focus indicator and textual names carry meaning without depending on color. Decorative SVG in the meter is excluded from the accessibility tree.
- System reduced-motion preference removes component animation and gallery smooth scrolling.

The Chromium smoke test checks DOM semantics and representative keyboard behavior, not the output of assistive technology. Validate with your own screen reader and contrast checks after changing theme tokens.

