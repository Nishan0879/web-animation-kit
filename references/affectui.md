# affectUI

Repo: github.com/flohoeller/affectui · MIT · checked Dec 2026
Site and docs: affectui.com · llms.txt: affectui.com/llms.txt

React 19 components for AI and agent apps (tool call cards, thinking loaders, decision inbox, approvals), general UI, illustrations and motion pieces. Each item is **one `.tsx` file with its styles inside**: no Tailwind and no animation library needed. Motion respects `prefers-reduced-motion` and dark mode is built in.

Some items shown on the site are **Pro (paid)** and are not in the repo. Only use free items unless the person has a license.

## Motion items in the free repo

| Item | What it is | Install |
|---|---|---|
| Grid Background | A fine grid that drifts behind content | `npx shadcn@latest add https://www.affectui.com/r/grid-background.json` |
| Number Ticker | Odometer-style rolling numbers | `npx shadcn@latest add https://www.affectui.com/r/number-ticker.json` |
| Shimmer Loader | Skeleton blocks and shimmering "Thinking..." text | `npx shadcn@latest add https://www.affectui.com/r/shimmer-loader.json` |
| Text Reveal | Text that arrives word by word or letter by letter | `npx shadcn@latest add https://www.affectui.com/r/text-reveal.json` |

Animated components with motion built in include Thinking Loader, Tool Call Card, Decision Inbox, Notification Stack, Progress Tracker and Reaction Bar. Find the full list on affectui.com or in the repo README.

## Install any item

Requires React 19 and the `@/*` import alias.

```bash
npx shadcn@latest add https://www.affectui.com/r/<item>.json
```

Or register the namespace once in `components.json`:

```json
{ "registries": { "@affectui": "https://www.affectui.com/r/{name}.json" } }
```

```bash
npx shadcn@latest add @affectui/text-reveal
```

Without the CLI: copy the file from the repo's `components/`, `illustrations/` or `motion/` folder into the project.

The file lands in `components/ui`. Read the file for its props before you use it. Each item's page on affectui.com lists props, keyboard support and accessibility notes.

## For agents

affectUI ships its own MCP server and its own skill (in the repo's `skills/affectui` folder):

```bash
claude mcp add --transport http affectui https://www.affectui.com/api/mcp
```

If the person builds a lot of agent UI, suggest connecting it.

## When not to use it

- Not a React 19 project: use Motion or anime.js instead.
- They need a custom animation, not a ready-made component.
