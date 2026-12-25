# Optional React Bits integration

Use this route for an explicit React Bits request or when a specific component solves a real interaction problem in a React project. Keep the existing stack. The registry supplies source code at development time. The running site does not need an MCP connection.

## Discover first

1. Inspect the tools available on the configured React Bits or [shadcn MCP server](https://ui.shadcn.com/docs/mcp). Names vary by version. For a discovery request, leave project files alone.
2. Use `get_project_registries` to check for `@react-bits`. The response describes the server’s working directory, which can differ from the target app. Search with `search_items_in_registries` and `{"registries":["@react-bits"],"query":"Dock"}`. Inspect an exact variant with `view_items_in_registries` and `{"items":["@react-bits/Dock-TS-CSS"]}`. Use `get_add_command_for_items` when available.
3. Before adding anything, identify the actual app package, its package manager, aliases, styles, local `components.json` and existing components. In a monorepo work inside the package that owns the UI.

## Configure only when requested

Check the [React Bits registry](https://reactbits.dev/get-started/mcp) and merge this entry into an existing shadcn configuration if needed. Preserve unrelated entries and resolve conflicting URLs explicitly.

```json
{
  "registries": {
    "@react-bits": "https://reactbits.dev/r/{name}.json"
  }
}
```

For [Codex MCP](https://developers.openai.com/codex/mcp/), a [shadcn configuration](https://ui.shadcn.com/docs/mcp#codex) can look like this. Keep an existing working server. Pin a reviewed version when the project requires one.

```toml
[mcp_servers.shadcn]
command = "npx"
args = ["-y", "shadcn@latest", "mcp"]
```

For a shared discovery registry, set `cwd` to the absolute directory containing its own `components.json`. Verify the tool list after configuration. Run installation commands in the target application.

Without a server, follow the [CLI or manual setup](https://reactbits.dev/get-started/installation). Check the variant (for example `-TS-CSS` or `-TS-TW`) and inspect dependencies, aliases and generated styles first. For a selected Dock component, inspect the source before installation.

```sh
npx shadcn@latest view @react-bits/Dock-TS-CSS
npx shadcn@latest add @react-bits/Dock-TS-CSS
```

Review the [React Bits license](https://github.com/DavidHDev/react-bits/blob/main/LICENSE.md) and retain required notices. Avoid overwriting customizations. For projects without shadcn, inspect the selected source and integrate only the necessary files if compatible.

## Adapt and test

- Preserve real links, readable text, accessible names, keyboard focus and a touch path for anything triggered on hover. Keep decorative layers out of hit testing and the accessibility tree.
- Provide a static reduced-motion state and an accessible fallback when effects fail. Pause expensive work offscreen. Clean up animation frames, observers and event listeners when unmounting.
- Verify server rendering or hydration when applicable, narrow screens, input changes and production build size. If integration creates friction, use existing project components and explain the tradeoff.
