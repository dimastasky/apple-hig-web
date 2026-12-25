---
name: apple-hig-web
description: Design, implement, audit or redesign websites and web apps with Apple Human Interface Guidelines. Use for accessible interaction, navigation, responsive layouts, visual hierarchy, forms, UI states, motion, and frontend reviews in any stack, including React, TypeScript, Vite and optional React Bits. Подходит для аудита, редизайна и разработки веб-интерфейсов по HIG. Skip backend-only work with no user-facing impact.
---

# Apple HIG for the web

Start with the task a person needs to complete. Preserve the product’s identity, language, existing conventions and behavior. Use [Apple’s HIG](https://developer.apple.com/design/human-interface-guidelines/) as design guidance. Let HTML semantics, browser behavior and web accessibility standards determine the implementation.

Respond in the user’s language. Keep product copy in the project’s locales unless translation is requested. For Russian, use the [Russian workflow and references](references/ru/overview.md). In other languages, use the English references and localize the advice.

## Choose a workflow

- **Review only.** Reproduce the flow and report findings before recommendations. Start with data loss, blocked tasks and access barriers. For each, locate the screen or file, state the evidence and impact, propose a small fix and a retest. Leave files unchanged when asked to audit only.
- **Design.** Identify the audience, action, desired result and escape route. Explain the structure, states and responsive behavior through concrete tasks. Resolve conflicts in favor of the most important user outcome.
- **Build or redesign.** Inspect the stack, components, tokens, routing, tests and data contracts. Establish a baseline for existing behavior. Implement a working path through completion, including recovery. Limit changes to the requested scope and reuse existing patterns where they work.

## Make the interaction work

1. **Purpose and simplicity.** Lead with the actual content and next useful action. Use order, alignment, spacing and type to guide attention. Defer secondary detail. Keep cost, consequences, blockers and the way back in view.
2. **Familiarity and agency.** Use links for destinations, buttons for commands and native inputs for data. Preserve history, open-in-new-tab, zoom, paste and text selection. Offer undo for reversible work. Name the affected object and consequence before irreversible actions.
3. **Responsibility.** Ask for access when its value is clear. Cover applicable loading, empty, error, denial, retry and success states. Preserve input and prevent duplicate submissions. Confirm the result near the action only after it succeeds.
4. **Flexibility.** Adapt to space and input capabilities. Preserve selection, meaning and commands across resizes. Test long translations, text enlargement, local number and date formats, and right-to-left layouts where supported. Provide clear labels, visible focus, and alternatives to gestures. Distinguish focus from selection.
5. **Craft and delight.** Compose around real content. Use surfaces sparingly to separate controls from the subject. Check legibility without transparency. Let motion explain change, respond to interruption and settle quickly. With reduced motion, keep the same end state and remove decorative loops.
6. **Verification.** Exercise the primary path and return on a narrow and a wide viewport with keyboard and touch when available. Try a failure and retry. Run the project’s relevant checks. Report what changed, what you observed, important assumptions and anything unverified.

## Load only the relevant reference

| Decision | Reference |
|---|---|
| Priorities, use contexts, layout, typography, color, materials, language | [Principles and foundations](references/foundations.md) |
| Search, permissions, loading, collaboration, recovery and media | [Interaction patterns](references/patterns.md) |
| HTML elements, controls, navigation, tables, dialogs and indicators | [Components](references/components.md) |
| Focus, keyboard, touch, pointer, gestures and alternative inputs | [Inputs](references/inputs.md) |
| VoiceOver, payments, maps, AI, platform features and fallbacks | [Technologies](references/technologies.md) |
| WCAG 2.2, contrast, target sizes, reflow and optional Playwright checks | [Web checks](references/web-checks.md) |
| Selecting and adapting a React Bits component via shadcn MCP or CLI | [React Bits](references/react-bits.md) |

These are independent web adaptations with links to the source topics. Check current primary sources for service availability, versions, licensing and numeric requirements. Separate Apple guidance, WCAG criteria and project heuristics. Avoid converting native points directly into CSS pixels or imposing a specific theme, font, visual effect or library.
