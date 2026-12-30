# Accessibility and responsiveness checklist

## Semantics and names
- Correct native elements for structure and actions.
- Labels associated with fields.
- Buttons with an accessible name and clear purpose.
- Informative images with suitable alternative text; decorative ones ignored by assistive technology.
- ARIA only when HTML semantics are not enough.

## Keyboard and focus
- All actions operable by keyboard.
- Logical focus order.
- Visible focus indicator.
- Dialogs with focus management and a proper way to close.
- Do not depend only on hover, colour or motion.

## Visual
- Sufficient contrast for text and controls.
- States not communicated by colour alone.
- Zoom and resizing without loss of content.
- Interaction targets comfortable for the device.

## Responsiveness
Validate, when possible, desktop, tablet and mobile widths:
- Navigation and sidebar.
- Tables and high-density content.
- Forms and buttons.
- Dialogs, sheets and menus.
- Horizontal overflow and truncation.
- Content order and priority.

## Limit of validation
A static code review does not replace keyboard, screen reader or browser testing. State clearly what was actually checked.
