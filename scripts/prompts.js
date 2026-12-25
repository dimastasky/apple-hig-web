// IDs are stable across languages so a draft follows the selected scenario.
const englishPrompts = {
  detailed: [
    {
      id: 'audit', title: 'Full project audit',
      hint: 'Get a prioritized report and a plan. Leave the code unchanged.',
      text: `Audit the project’s web interface using Apple HIG as design guidance and WCAG 2.2 AA for applicable web criteria. Do not edit the project.

Inspect the source, run the app and exercise the available routes and key user journeys. Check hierarchy, type, color, spacing, navigation, controls, forms, tables, dialogs, loading and error states, motion and consistency across the design system.

Test desktop, tablet and phone layouts. Try keyboard and touch, zoom, long translations and reduced motion. Check recovery from empty results, failed requests and interrupted input.

Rank findings as Critical, High, Medium or Low. For each issue, give the location, reproduction steps, evidence, user impact, relevant principle or criterion, a proposed fix and a retest. Separate confirmed findings from hypotheses.

Finish with an ordered redesign plan and list any untested paths.`,
    },
    {
      id: 'fix', title: 'Apply audit findings',
      hint: 'Use an earlier report in this chat or add its path below.',
      text: `Implement the recommendations from the UI audit. Reproduce each issue first, starting with data loss, blocked tasks and access barriers. If the report is missing, ask for its location.

Reuse or consolidate components, styles, typography, spacing and interaction states. Keep business logic, API contracts, routes and existing capabilities intact. Consider React Bits through MCP where it improves the interaction.

Test the affected journeys and failure cases in a browser. Run the project’s checks. Map findings to fixes and verification results, and explain any remaining risks.`,
    },
    {
      id: 'redesign', title: 'Full redesign',
      hint: 'Rework the interface while preserving product behavior and data.',
      text: `Redesign and refactor the frontend using Apple HIG principles. Start by tracing the current journeys, routes, components, styles and data dependencies. Identify what makes each core task difficult.

Propose a coherent direction that fits the product, then implement it. Establish reusable tokens for typography, spacing, color, surfaces and motion. Improve navigation, information hierarchy, forms, tables, dialogs and feedback. Keep the brand, content, business logic, API contracts, routes and existing functionality.

For React projects, inspect React Bits via MCP when available. Choose components only if they improve a specific task. Keep keyboard, touch and reduced-motion behavior intact. Use existing primitives where they fit better.

Handle loading, empty, error, retry and success states. Test narrow and wide layouts, text resizing, long translations, focus order and relevant WCAG 2.2 AA criteria.

Run the app, exercise the main journeys and their return paths, and run tests and a production build. Summarize the changes, tradeoffs, evidence and remaining gaps.`,
    },
    {
      id: 'new', title: 'New project',
      hint: 'Build a working React, TypeScript and Vite website.',
      field: 'Project description', placeholder: 'For example, a hotel booking site',
      text: `Create a working website for {task} using React, TypeScript and Vite. Apply Apple HIG principles to the web.

Identify the audience and the main outcome. Design the primary journey, navigation, content hierarchy, visual system and reusable components. Implement realistic content and working interactions from entry to completion, including an error and retry path.

Use React Bits through MCP for suitable interactions when available. Provide a functional fallback. Support keyboard and touch, responsive layout, visible focus, increased text size and reduced motion.

Start the app and test it in a browser at desktop and mobile widths. Run the production build and report how to reproduce the result.`,
    },
    {
      id: 'page', title: 'Improve one page',
      hint: 'Focus on one screen and reuse the product’s design system.',
      field: 'Page name or URL', placeholder: 'For example, /checkout',
      text: `Review and redesign the page “{task}”. Trace its main action, entry, exit and failure states.

Improve composition, hierarchy, typography, navigation, spacing and feedback. Preserve the existing design system and functionality. Consider React Bits through MCP if an accessible component fits.

Implement the changes and test the result in a browser on desktop and phone layouts, including keyboard navigation and a recovery path. Explain what you verified.`,
    },
  ],
  short: [
    ['check', 'Audit the UI', 'Run a UI and UX audit. Prioritize observed issues, show how to reproduce them and leave the code unchanged.'],
    ['rebuild', 'Rework the project', 'Redesign and refactor the frontend. Preserve behavior and use React Bits MCP for suitable components.'],
    ['visual', 'Improve visual design', 'Improve visual hierarchy, typography, spacing and color using Apple HIG principles.'],
    ['responsive', 'Responsive layouts', 'Check and fix responsive behavior across all pages. Test small screens, wide screens and zoom.'],
    ['system', 'Design system', 'Create and implement a consistent design system using shared tokens and accessible components.'],
    ['motion', 'Add motion', 'Use React Bits MCP to select and implement purposeful motion with a reduced-motion alternative.'],
    ['wcag', 'Accessibility', 'Review against WCAG 2.2 AA, fix accessibility issues and document manual checks and gaps.'],
    ['refactor', 'Refactor the UI', 'Refactor UI components while preserving functionality. Run the relevant tests.'],
  ].map(([id, title, text]) => ({ id, title, text })),
  custom: [
    ['review', 'Review', 'Prioritize verified issues and provide reproduction steps and retests. Leave the code unchanged.'],
    ['design', 'Design', 'Describe the primary path, return path, states and responsive behavior. Explain the main decisions.'],
    ['implement', 'Implement', 'Follow the project conventions. Verify completion and return in the browser. Report results and limitations.'],
  ].map(([id, title, instruction]) => ({
    id, title, field: 'Task or interface', placeholder: 'For example, the checkout form',
    text: title + ' {task}.\nConsider keyboard, touch, larger text and reduced motion. ' + instruction,
  })),
}
