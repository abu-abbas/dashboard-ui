# Dashboard UI

Design system for shadcn-vue dashboards: warm surfaces, one vivid orange, a dark inverted panel, pastel data colours. Two skins: Warm (white and orange) and Cool (neutral grey).

## Themes and skins

One token set, four themes = 2 skins × 2 modes. Switch with `data-theme` here; in an app use `data-skin` + `.dark` (see **shadcn-vue integration**).

| Theme id | Skin | Mode | Feel |
| --- | --- | --- | --- |
| `light` | Warm | Light | Warm off-white `background`, white cards, orange accent |
| `dark` | Warm | Dark | Warm near-black, lifted `panel` |
| `cool-light` | Cool | Light | Cool neutral grey, ink-black panel, pastel chart set |
| `cool-dark` | Cool | Dark | Neutral black, same orange |

Token names are the standard shadcn-vue variables (`background`, `foreground`, `card`, `primary`, `muted`, `accent`, `destructive`, `border`, `input`, `ring`, `chart-1…5`, `sidebar-*`) plus five additions: `panel`, `panel-foreground`, `panel-muted`, `brand`, and status pairs (`success`, `warning`, `info` with `-soft`).

## Scales (quick reference)

| Token group | Values |
| --- | --- |
| Radius | `xs` 6 · `sm` 10 · `md` 14 · base 16 · `lg` 20 · `xl` 28 (cards) · `2xl` 36 · `pill` |
| Shadow | `xs` · `sm` · `card` (default) · `md` · `float` · `xl` · `inner` · `brand` · `focus` |
| Spacing | 4px grid: 0.5, 1, 1.5, 2, 3, 4, 5, 6 (card padding), 8, 10, 12, 16, 20 |
| Font | Plus Jakarta Sans; JetBrains Mono for IDs |
| Weights | 400 body · 500 display and KPI · 600 headings, buttons, names · 700 rare |
| Sizes | display-xl 64 · display 48 · kpi-xl 56 · kpi 44 · kpi-sm 32 · h1 32 · h2 24 · h3 20 · h4 16 · body-lg 16 · body 14 · small 13 · xs 12 · caption 11 · label 11 caps |
| Tracking | tight -0.03em (display, KPI) · snug -0.015em (headings) · normal · wide 0.02em · caps 0.06em |
| Leading | none 1 · tight 1.1 · snug 1.25 · normal 1.5 · relaxed 1.65 |
| Border | 1px hairline · 2px focus |
| Motion | 150ms ease-out for hover/press, 250ms for panels; none under reduced motion |

## Content fundamentals

- Greeting headings are two-tone: first clause in `foreground`, second in `muted-foreground` ("Your patients are stable, AI is watching 24/7.").
- Big numbers carry a small muted unit beside them: **1,248** patients, **72** bpm.
- Short labels, sentence case. Buttons are verbs: "Generate report", "Export report".

## Visual foundations

- **Surfaces:** `background` canvas, `card` tiles at `radius-xl` (28px) with `shadow-card`. Inner tiles use `muted` at `radius-lg`.
- **Primary** (`primary`) fills the main action and the active pill. Use `brand` only for big shapes and charts, never small text.
- **Panel:** one inverted `panel` per screen (AI summary, chat, export). It stays dark in every light theme.
- **Shape:** soft square by default (`radius-md` 14px buttons, `radius-sm` 10px badges and chips). Pill (`radius-pill`) is optional: set `data-shape="pill"` and keep buttons, badges, tabs and search in the same shape.
- **Charts:** hero series `chart-1`, highlight `chart-2` (ink), soft series `chart-3…5`. Unselected bars are hatched `muted` with a peach gradient fill.
- **Motion:** short fades and slides; honour `prefers-reduced-motion`.

## Iconography

Lucide (`lucide-vue-next`), 1.5px outline, 16–20px, in `muted-foreground`; active icons sit on a `primary` rounded square.

## Rules

- Text on `card`/`background`: `foreground` or `muted-foreground` (4.5:1 in every theme).
- Status text sits on its `-soft` ground, never on `card`.
- Never put `brand` behind white text under 24px; use `primary`.
