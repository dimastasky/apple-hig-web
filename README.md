# Apple HIG for Web Skill

**A Codex skill for auditing, redesigning and building web interfaces.** Turn [Apple’s Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/) into decisions you can test in a browser. Keep the product’s identity and stack.

[Русский](README.ru.md) · [Open the prompt builder](https://dimastasky.github.io/apple-hig-web/) · [Download the skill](https://github.com/dimastasky/apple-hig-web/raw/refs/heads/main/docs/apple-hig-web.zip) · [Field guide](docs/HIG.md) · [Browser checklist](skills/apple-hig-web/references/web-checks.md)

## Try it

With the skill installed, open a project in Codex and paste a request like this one.

```text
$apple-hig-web Audit checkout on a phone and with a keyboard.
Find where someone could lose their input. Give a reproduction,
code location and retest for each issue. Leave the code unchanged.
```

Follow up in the same conversation when you want implementation.

```text
$apple-hig-web Fix the confirmed checkout issues, starting with lost input.
Keep the API and routes. Test an interrupted payment and a retry on a
local fixture. Show what changed and what you could not verify.
```

## Install

1. [Download the skill ZIP](https://github.com/dimastasky/apple-hig-web/raw/refs/heads/main/docs/apple-hig-web.zip) and extract it. For a source checkout, use [skills/apple-hig-web](skills/apple-hig-web/).
2. Put the entire `apple-hig-web` folder in one location below. The installed folder should directly contain `SKILL.md`, `references/`, `agents/` and `scripts/`. Keep a backup of any local changes before updating.
3. Open a new conversation and select `$apple-hig-web`. If it does not appear, restart Codex. See the [Codex skills documentation](https://developers.openai.com/codex/skills/).

| Scope | Installed entry point |
|---|---|
| All your projects | `~/.agents/skills/apple-hig-web/SKILL.md` |
| One repository | `.agents/skills/apple-hig-web/SKILL.md` under the project root |

On macOS or Linux, these commands clone the repository and install a first copy without replacing an existing one.

```sh
git clone https://github.com/dimastasky/apple-hig-web.git &&
cd apple-hig-web &&
mkdir -p "$HOME/.agents/skills" &&
if [ ! -e "$HOME/.agents/skills/apple-hig-web" ]; then
  cp -R skills/apple-hig-web "$HOME/.agents/skills/"
fi
```

English and Russian references ship together. Ask in your preferred language. The skill keeps UI copy in the product’s own locales unless you request translation. No framework, MCP server or Node installation is required for the guidance.

## Prompt builder

[Open the builder online](https://dimastasky.github.io/apple-hig-web/) or [download the standalone HTML](https://github.com/dimastasky/apple-hig-web/raw/refs/heads/main/docs/guide.html) and open it in your browser. In a checkout, open `docs/index.html` to start directly in the builder. Choose **RU** or **EN** in either view.

![The English prompt builder with the full redesign scenario and a checkout constraint](docs/generator.png)

| Mode | Scenarios |
|---|---|
| Detailed | Full audit, apply findings, full redesign, new React + TypeScript + Vite site, improve one page |
| Short | UI review, project rework, visual design, responsive layouts, design system, motion, accessibility, refactoring |
| Custom | Review, design or implement a task you describe |

Select articles to include specific HIG topics. Add constraints, edit the full text if needed, then copy the result into Codex. If clipboard access is blocked, the builder selects the text for manual copying. Fields and selected topics follow language changes. Manual drafts are separate for each language and scenario. They live in memory until reload. The builder runs offline and sends no prompt data.

## What the skill covers

The [workflow](skills/apple-hig-web/SKILL.md) loads only the references needed for the task. The [index](docs/hig-index.tsv) covers 158 articles and 15 navigation pages from the December 23, 2026 snapshot. Each language includes original web guidance and links to the sources.

| Reference | Use it for |
|---|---|
| [Principles and foundations](skills/apple-hig-web/references/foundations.md) | Context, hierarchy, typography, color, materials, motion and localization |
| [Patterns](skills/apple-hig-web/references/patterns.md) | Search, permissions, loading, errors, undo and recovery |
| [Components](skills/apple-hig-web/references/components.md) | HTML semantics, controls, navigation, dialogs and tables |
| [Inputs](skills/apple-hig-web/references/inputs.md) | Keyboard, touch, pointer and gesture alternatives |
| [Technologies](skills/apple-hig-web/references/technologies.md) | Platform constraints, integrations and fallbacks |
| [Browser checks](skills/apple-hig-web/references/web-checks.md) | WCAG 2.2, focus, contrast, reflow and optional Playwright measurements |
| [React Bits](skills/apple-hig-web/references/react-bits.md) | Optional component discovery via shadcn MCP, installation and adaptation |

## Development

Python 3.9+ builds the self-contained guide and skill archive. Edit the [English](scripts/prompts.js) and [Russian](scripts/prompts.ru.js) prompts together. Keep scenario IDs stable. Update [interface strings](scripts/locales.json) and both reference sets when a topic changes.

```sh
python3 scripts/check-hig.py
python3 scripts/build-guide.py
python3 scripts/package-skill.py
```

For an optional live comparison, run `python3 scripts/check-hig.py --online` with curl and an internet connection. Review changed pages before updating the index.

For browser tests use Node.js 22+ and Playwright.

```sh
npm ci
npx playwright install chromium webkit
npm test
npm run test:skill
```

The tests cover filtering, offline operation, prompt generation, copying, responsive layout and draft preservation. The [optional probe](skills/apple-hig-web/scripts/measure-ui.mjs) flags potential overflow, small targets and missing alt attributes. Follow up manually before drawing conclusions about [WCAG 2.2](https://www.w3.org/TR/WCAG22/).

## License and attribution

[MIT](LICENSE) covers this project’s original code, prompts and guidance. Linked Apple documentation and third-party components remain subject to their own terms. This is an independent project with no affiliation with Apple or OpenAI.
