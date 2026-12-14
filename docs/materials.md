# Observatory material system

This package remains dependency-free and ships its own geometry. The shared visual palette describes materials, not states: graphite enclosures, brass contacts, etched plates, smoked glass and illuminated conductors. Each control maps its existing value to a mechanically different motion.

| Control | Mechanism and confirmation | Equivalent input |
| --- | --- | --- |
| Tether Field | Grip deforms under tension; jaws arm near a target; landing closes them before a packet crosses the real cable and emits that station's signal | Press a station button, or use arrow keys and Enter on the handle |
| Orbit Switch | Drag the short lever across the rail to set a binary switch; at the committed endpoint two shutters part and reveal current | Activate the native switch button with Enter or Space |
| Vector Selector | Radio selection tips the brass turret onto an etched bearing; a fine-pointer interaction can shift the chart independently | Native radio arrows and activation |
| Orbit Meter | The moon occludes the disk around mid-travel while the ring tracks the same value | Native range arrows and Home/End |
| Beacon Disclosure | Six iris blades rotate against a fixed housing, correlating lens illumination with disclosure | Native summary activation |
| Tether Tabs | A lens on a gimbal aims toward the selected pane, with a separate elastic wire response | Roving tab stop; arrows, Home and End |
| Thread Notice | The transport carriage runs to the dock, opens its shell and illuminates the payload; dismissal retrieves it | Native send and dismiss buttons |

Switch and Tether Field each capture one primary pointer. A pointer cancellation or capture loss restores the last committed selection and never fires a successful commit. Touch can still scroll vertically on the switch. Bind and cancel handlers are scoped or tied to the instance DOM. The flagship stops requesting frames once the spring and bounded trail settle; the other scenes use bounded CSS transitions and do not render continuously. All semantic controls update promptly rather than waiting for decoration.

System reduced motion removes the travel, lamp ripple, and packet effects while preserving identical state and announcements. Normal-motion visual transitions are independently inspectable in the gallery. Automated check results do not establish full accessibility compliance or physical-device performance.
