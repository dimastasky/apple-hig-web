# Browser checks

Use these checks for the flow in scope. Record the browser, viewport, input method, steps, result and a practical retest. An automated observation is a lead to inspect, not a conformance claim.

## 1. Complete a task

- Start from the intended entry point. Go forward, back and through a refresh or deep link. Check that the selected object, query, edits and scroll position survive where expected.
- Try delayed, empty, offline, denied, failed and successful results as appropriate. Submit twice and retry a failed operation on a safe test fixture. Avoid duplicate side effects and stale responses.
- Try a long translation, a very large number, plural forms and mixed-direction text. Verify the document language, translations of names and errors, and meaningful reading order.
- Check wide and narrow views, landscape and portrait, an open software keyboard, dark and light schemes and reduced motion. Verify controls over variable backgrounds with transparency disabled or unsupported.

## 2. Operate without a mouse

- Use Tab and Shift+Tab, Enter, Space, relevant arrow keys and Escape. Check a skip path, native editing, logical order, no traps, [visible focus](https://www.w3.org/TR/WCAG22/#focus-visible) and [focus not entirely obscured by authored layers](https://www.w3.org/TR/WCAG22/#focus-not-obscured-minimum). Aim for a fully visible indicator.
- Test modal focus entry, containment, cancellation and return. For an ordinary disclosure keep focus on the trigger. Match custom widget behavior to the relevant [ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/patterns/).
- Verify names, roles, values, field descriptions and errors in the accessibility tree. Test actual reading and announcements with a screen reader when available. Describe any missing manual coverage.
- Provide alternatives for [dragging](https://www.w3.org/TR/WCAG22/#dragging-movements), complex gestures, hover-only information and device motion. Check [pause, stop or hide](https://www.w3.org/TR/WCAG22/#pause-stop-hide) for automatically moving content.

## 3. Measure with context

Follow [WCAG 2.2](https://www.w3.org/TR/WCAG22/) for applicable web requirements. Apple platform points, physical pixels and browser CSS pixels are different units.

| Check | How to interpret it |
|---|---|
| [Pointer targets, AA](https://www.w3.org/TR/WCAG22/#target-size-minimum) | Inspect targets smaller than 24 × 24 CSS px. Review spacing, equivalent controls, inline text, user-agent controls and essential exceptions. Measure the actual hit area. |
| [Enhanced target size, AAA](https://www.w3.org/TR/WCAG22/#target-size-enhanced) | 44 × 44 CSS px with its own exceptions. This is a useful starting preference for frequent touch actions. |
| [Text contrast, AA](https://www.w3.org/TR/WCAG22/#contrast-minimum) | At least 4.5:1 for ordinary text and 3:1 for large text (18 pt or 14 pt bold and up, or equivalent). Check the weakest background, placeholders and errors. Review exceptions. |
| [Non-text contrast, AA](https://www.w3.org/TR/WCAG22/#non-text-contrast) | Aim for at least 3:1 against adjacent colors for visual information required to identify controls, states and meaningful graphics. Check applicable exceptions. |
| [Text resize](https://www.w3.org/TR/WCAG22/#resize-text) and [reflow](https://www.w3.org/TR/WCAG22/#reflow) | Test 200% text resizing and a 320 CSS px wide viewport for vertically scrolling content separately. Check loss of content or function. Keep genuinely two-dimensional content, such as a data table, scrollable within its region. |

## 4. Optional Playwright probe

Run [measure-ui.mjs](../scripts/measure-ui.mjs) from a trusted project with Playwright and the target engine installed. Use a permitted HTTP(S) URL, preferably a local test page. Replace the path with the installed skill location.

```sh
node /path/to/apple-hig-web/scripts/measure-ui.mjs http://127.0.0.1:5173/ chromium
node /path/to/apple-hig-web/scripts/measure-ui.mjs http://127.0.0.1:5173/ webkit
```

The script loads the URL in six fresh browser contexts. It does not sign in, click or submit. It reports viewport overflow, suspected clipping, missing alt attributes and target sizes as JSON. It cannot assess alt quality, spacing exceptions, meaningful focus order, authenticated screens or dynamic states by itself. The 200% case changes the root font size and needs a separate real zoom check. If Playwright is absent, use available browser tools and describe the coverage.

## 5. Report evidence

For each problem provide location, reproduction, observed impact, affected users, smallest reasonable correction and retest. Distinguish reproduced defects from code-only suspicions. Include working paths, test results and limitations. Keep an audit read-only unless implementation was requested.
