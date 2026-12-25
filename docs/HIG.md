# Applying Apple’s Human Interface Guidelines to the web

[Русский](HIG.ru.md) · [Skill](../skills/apple-hig-web/SKILL.md) · [Offline guide](guide.html) · [Browser checklist](../skills/apple-hig-web/references/web-checks.md)

Imagine a shopper comparing two products on a phone. They have picked one, opened the other in a new tab and returned to a filtered list. Can they tell what is selected? Can they compare matching measurements, change one product and share the result? Those questions connect the [Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/) to concrete choices in a browser.

This is an independent interpretation for the web. The links below open the original guidance. The examples, checklists and suggested browser behaviors are project recommendations.

## 1. Find the right question

The [December 23, 2026 index](hig-index.tsv) records the hierarchy, topic titles, paths and content fingerprints of **173 pages**. There are 158 articles, six top-level groups, eight component subgroups and one landing page. This covers the HIG navigation tree at that snapshot. External documentation linked from those pages has a separate scope.

| Apple section | Articles | Question for the web team | Field notes |
|---|---:|---|---|
| [Getting started](https://developer.apple.com/design/human-interface-guidelines/getting-started) | 9 | What is the person trying to do, and in what environment? | [Principles and contexts](../skills/apple-hig-web/references/foundations.md) |
| [Foundations](https://developer.apple.com/design/human-interface-guidelines/foundations) | 18 | What should stand out, remain legible and adapt? | [Foundations](../skills/apple-hig-web/references/foundations.md) |
| [Patterns](https://developer.apple.com/design/human-interface-guidelines/patterns) | 25 | What happens before, during and after a task? | [Patterns](../skills/apple-hig-web/references/patterns.md) |
| [Components](https://developer.apple.com/design/human-interface-guidelines/components) | 64 | What behavior does this control promise? | [Components](../skills/apple-hig-web/references/components.md) |
| [Inputs](https://developer.apple.com/design/human-interface-guidelines/inputs) | 13 | How else can someone perform the action? | [Inputs](../skills/apple-hig-web/references/inputs.md) |
| [Technologies](https://developer.apple.com/design/human-interface-guidelines/technologies) | 29 | Which service provides the capability and how does the flow recover? | [Technologies](../skills/apple-hig-web/references/technologies.md) |

## 2. Use the eight principles to decide

The [design principles](https://developer.apple.com/design/human-interface-guidelines/design-principles) are most useful when two designs seem reasonable. Here is how they affect the comparison flow.

| Principle | Decision | Evidence to look for |
|---|---|---|
| Purpose | Put Compare beside each item and surface the few specs that matter most. | The shopper can choose two products without leaving the list. |
| Agency | Show selected products with individual remove actions. | Correcting a mistake preserves the query, filters and other selection. |
| Responsibility | Include required fees, currency and location-dependent availability. | A change of region cannot quietly change the price at checkout. |
| Familiarity | Give comparison a URL and use links for product names. | Back, a new tab and a shared URL all lead to useful places. |
| Flexibility | Pair values by specification even when columns no longer fit. | At large text sizes, every value still has a clear owner. |
| Simplicity | Offer a reversible “Differences only” filter. | The shopper knows how many matching rows were hidden and can restore them. |
| Craft | Normalize units and label missing data. | Zero, missing and unavailable have distinct meanings. |
| Delight | Update the comparison count near the action. | The second selection feels immediate and no animation delays the next step. |

A platform recommendation often describes a constraint. A one-handed phone session, a split desktop window and a keyboard-driven tablet each test a different assumption. Prefer available space and input capability when choosing a layout. Keep selections independent of the presentation so the same task survives resizing, rotation and a virtual keyboard.

## 3. Establish hierarchy with real content

Start with the item, price, selected state and next action. Use [layout](https://developer.apple.com/design/human-interface-guidelines/layout) and [typography](https://developer.apple.com/design/human-interface-guidelines/typography) to make comparable values easy to scan. Align numbers consistently. Keep units attached. Try a three-line product name and a translation that doubles the length of an action label.

[Materials](https://developer.apple.com/design/human-interface-guidelines/materials) and [color](https://developer.apple.com/design/human-interface-guidelines/color) can separate a persistent comparison tray from the list beneath it. Check the tray on a bright photo, a dark illustration and a solid fallback. Ensure the final item and keyboard focus stay visible behind fixed controls.

For [motion](https://developer.apple.com/design/human-interface-guidelines/motion), inspect the final frame first. A selected item must remain identifiable after a transition ends. With reduced motion, update the count and selected state immediately. Confirm that the state is announced even when no animation runs.

Test [inclusion](https://developer.apple.com/design/human-interface-guidelines/inclusion), [right-to-left layout](https://developer.apple.com/design/human-interface-guidelines/right-to-left) and [writing](https://developer.apple.com/design/human-interface-guidelines/writing) together. Use local number formats, isolate mixed-direction model codes and check wrapping with real translations. A label such as “Remove Atlas from comparison” still makes sense when read out of context.

## 4. Specify transitions, including failure

| Moment | Expected behavior | Test |
|---|---|---|
| First visit | Show a useful list or a clear route to populate it. | Open a deep link with no prior state. |
| Fetch in progress | Keep previous results readable during refresh. | Slow the connection and change the filter twice. |
| Empty result | Preserve the query and make a relevant filter removable. | Clear a single conflicting condition. |
| Selection | Update the item, tray count and accessible status together. | Add and remove with a keyboard and with touch. |
| Failure | Keep the prior selection and offer a retry near the affected item. | Interrupt the request and retry without duplicate additions. |
| Return | Restore list position, query and current item. | Open comparison, navigate back, then resize. |
| Sharing | Share only the intended public product identifiers. | Open the link in a fresh session and compare the result. |

Apply the same reasoning to [entering data](https://developer.apple.com/design/human-interface-guidelines/entering-data), [feedback](https://developer.apple.com/design/human-interface-guidelines/feedback) and [undo](https://developer.apple.com/design/human-interface-guidelines/undo-and-redo). Keep successful work intact when only one step fails. A destructive confirmation should name what will be lost and how much can be recovered.

## 5. Choose the interaction before the styling

| Intent | Browser implementation | Verification |
|---|---|---|
| Visit a product | An anchor with a real destination | Copy link and open in a new tab. |
| Add to comparison | A labeled button with a meaningful pressed state or a labeled checkbox | Toggle with a keyboard and inspect the accessible state. |
| Choose a region | A labeled select or radio group | Check the current value and keyboard operation. |
| Reveal additional specifications | A disclosure using details and summary | The trigger remains reachable on collapse. |
| Compare values | A table with row and column headers | Read a value in context at a narrow width. |
| Change panels in one widget | [Tabs](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/) where the complete pattern fits | Test arrow keys and the active panel relationship. |
| Make a bounded decision | A named [modal dialog](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/) | Verify initial focus, cancellation and return. |

A hover preview still needs a route by keyboard and touch. Dragging to reorder can be complemented by Move up and Move down commands. Allow ordinary browser selection, zoom, Back and standard editing shortcuts. For an optional [React Bits component](../skills/apple-hig-web/references/react-bits.md), test this behavior after integration.

## 6. Define the boundary with the platform

Identify what the browser, connected service and person each control. Check support at runtime. Request access in the context of a useful action. If location is declined, allow city entry. If system sharing is unavailable, let someone copy the URL. If sign-in is interrupted, keep the comparison and give the person a way back.

Some topics describe native Apple surfaces. Translate their intent into a useful fallback where possible. Avoid promising access to a service without verified browser support, an appropriate integration and the necessary permissions.

## 7. Validate and report

Apple’s platform guidance and [WCAG 2.2](https://www.w3.org/TR/WCAG22/) serve different purposes. Use the [browser checklist](../skills/apple-hig-web/references/web-checks.md) for contrast, pointer targets, reflow, resize, keyboard focus, exceptions and manual testing. A geometry scan alone cannot establish accessibility.

A useful finding is specific enough to retest. For example, on a 320 CSS px viewport, Tab reaches the last Compare button while a sticky tray hides it. Reserve space for the tray and scroll the focused item into view. Retest with long labels, zoom, and the tray expanded and collapsed. Record which browsers and assistive technologies were actually exercised.

## Maintaining the references

Run [the index checker](../scripts/check-hig.py) to compare both language sets with the saved snapshot. Its optional `--online` mode reads Apple’s documentation tree and compares metadata and fingerprints. When a topic changes, review the original, edit both references, regenerate the guide and rerun the tests. See [development instructions](../README.md#development).
