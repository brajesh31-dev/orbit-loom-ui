# Orbit Loom UI accessibility guide

The machinery visualizes an underlying state; the status, selected value, and real controls remain available without knowing the colors or watching the motion. All interactive states are local to the page. Native input remains the source of truth wherever possible.

| Instrument | Keyboard | Touch and pointer | State and focus |
| --- | --- | --- | --- |
| Switch | Tab to the switch; Space or Enter toggles it. | Tap or drag the lever across its center. | The native button reports `aria-checked`. Pointer cancellation preserves committed state. |
| Vector Selector | Arrow keys navigate the native radio group. | Choose any radio. Fine-pointer decorative parallax is optional. | The legend names the group and the selected radio is announced. |
| Orbit Meter | Use range arrows, Home or End. | Move the slider. | The native range is named; the moon illustration is decorative. |
| Beacon Disclosure | Tab to its summary and activate it. | Tap the summary. | Native expanded/collapsed semantics and normal content focus. |
| Tether Tabs | Left/Right, Home and End select and focus a tab. | Tap a tab. | One tab stop, matching `aria-selected` and visible panel. |
| Thread Notice | Activate the trigger, then the Dismiss notice button. | Tap either control. | The live status is announced once. Dismissal returns focus to the trigger. |
| Tether Field | Use native station buttons, or focus the handle, choose with arrow keys, then Enter/Space. Escape clears the handle preview. | Drag the captured carrier and release in a station, or tap its native button. | A miss or cancelled pointer keeps the prior committed link. The status names the result; animation is never required for confirmation. |

Phase Alignment (source preview) uses separately named native reference and observed range inputs. Keyboard users can adjust either, use the same Lock phase button, and unlock without changing their bearings. The signed arc is decorative; exact values, lock guidance, and threshold changes appear as text and status.

System reduced motion removes decorative travel, pulses, and gallery smooth scrolling without changing the outcome or focus order. It remains possible to drag the Tether Field and immediately confirm a link without a trailing animation. The SVG geometry is not a separate keyboard stop.

## Check your integration

1. Serve the gallery and browse only with Tab, Shift+Tab and the keys in the table. Verify the focus outline is visible on your page background.
2. Disable animation with your OS preference. Repeat switch, tabs and Tether Field. Confirm the same state is available.
3. Test at a narrow viewport and with larger default text. Keep labels visible when overriding tokens, and check actual rendered contrast rather than importing the demo theme blindly.
4. In your preferred screen reader, verify the control name, value and feedback. While debugging, avoid adding an additional live region for every visual frame.

The automated Chromium suite covers representative keyboard/DOM state, pointer/cancel behavior, isolated pages and reduced motion. It is not comprehensive WCAG, screen reader, or physical device certification.
