# shadcn-vue integration

Paste into `src/assets/index.css` (the file that `components.json` points to). Values are hex so they work with Tailwind v3 and v4.

```html
<html data-skin="warm">  <!-- warm = Medisense, cool = FleetX; add class="dark" for dark mode -->
```

Tailwind v4: map the variables once.

```css
@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-card: var(--card);
  --color-card-foreground: var(--card-foreground);
  --color-popover: var(--popover);
  --color-popover-foreground: var(--popover-foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-secondary: var(--secondary);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-accent: var(--accent);
  --color-accent-foreground: var(--accent-foreground);
  --color-destructive: var(--destructive);
  --color-border: var(--border);
  --color-input: var(--input);
  --color-ring: var(--ring);
  --color-panel: var(--panel);
  --color-panel-foreground: var(--panel-foreground);
  --color-brand: var(--brand);
  --color-chart-1: var(--chart-1); --color-chart-2: var(--chart-2); --color-chart-3: var(--chart-3);
  --color-chart-4: var(--chart-4); --color-chart-5: var(--chart-5);
  --radius-sm: var(--radius-sm); --radius-md: var(--radius-md); --radius-lg: var(--radius-lg); --radius-xl: var(--radius-xl); --radius-2xl: var(--radius-2xl);
  --shadow-card: var(--shadow-card); --shadow-float: var(--shadow-float); --shadow-xl: var(--shadow-xl);
  --font-sans: var(--font-sans); --font-mono: var(--font-mono);
}
```

Tokens and skins:

```css
:root {
  --radius: 16px;
  --font-sans: "Plus Jakarta Sans", system-ui, -apple-system, "Segoe UI", sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, "SF Mono", monospace;
  --radius-none: 0;
  --radius-xs: 6px;
  --radius-sm: 10px;
  --radius-md: 14px;
  --radius: 16px;
  --radius-lg: 20px;
  --radius-xl: 28px;
  --radius-2xl: 36px;
  --radius-pill: 999px;
  --space-0.5: 2px;
  --space-1: 4px;
  --space-1.5: 6px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 20px;
  --space-6: 24px;
  --space-8: 32px;
  --space-10: 40px;
  --space-12: 48px;
  --space-16: 64px;
  --space-20: 80px;
  --weight-regular: 400;
  --weight-medium: 500;
  --weight-semibold: 600;
  --weight-bold: 700;
  --tracking-tight: -0.03em;
  --tracking-snug: -0.015em;
  --tracking-normal: 0;
  --tracking-wide: 0.02em;
  --tracking-caps: 0.06em;
  --leading-none: 1;
  --leading-tight: 1.1;
  --leading-snug: 1.25;
  --leading-normal: 1.5;
  --leading-relaxed: 1.65;
  --border-1: 1px;
  --border-2: 2px;
  --opacity-disabled: 0.45;
  --opacity-muted: 0.7;
  --opacity-overlay: 0.5;
  --z-sticky: 10;
  --z-dropdown: 30;
  --z-overlay: 40;
  --z-modal: 50;
  --z-toast: 60;
}

:root, [data-skin="warm"] {
  --background: #f4f4f4;
  --foreground: #121212;
  --card: #ffffff;
  --card-foreground: var(--foreground);
  --popover: var(--card);
  --popover-foreground: var(--foreground);
  --primary: #121212;
  --primary-foreground: #ffffff;
  --secondary: #ececec;
  --secondary-foreground: var(--foreground);
  --muted: #f0f0f0;
  --muted-foreground: #6b6b6b;
  --accent: #ffe5dc;
  --accent-foreground: #a8350f;
  --destructive: #b42318;
  --destructive-foreground: #ffffff;
  --border: #e6e6e6;
  --input: var(--border);
  --ring: var(--primary);
  --panel: #141414;
  --panel-foreground: #f4f4f4;
  --panel-muted: #a3a3a3;
  --brand: #f36b3d;
  --success: #25673f;
  --success-soft: #e3f1e6;
  --warning: #8f5006;
  --warning-soft: #fbeccb;
  --info: #3d5a99;
  --info-soft: #e4e9f5;
  --chart-1: #f36b3d;
  --chart-2: #121212;
  --chart-3: #f4b09a;
  --chart-4: #a4a4a4;
  --chart-5: #d9d9d9;
  --sidebar: var(--card);
  --sidebar-foreground: var(--foreground);
  --sidebar-primary: var(--primary);
  --sidebar-primary-foreground: var(--primary-foreground);
  --sidebar-accent: var(--muted);
  --sidebar-accent-foreground: var(--foreground);
  --sidebar-border: var(--border);
  --sidebar-ring: var(--ring);
  --shadow-xs: 0 1px 2px rgba(18, 18, 18, 0.05);
  --shadow-sm: 0 1px 2px rgba(18, 18, 18, 0.04), 0 4px 12px -4px rgba(18, 18, 18, 0.08);
  --shadow-card: 0 1px 2px rgba(18, 18, 18, 0.04), 0 12px 32px -16px rgba(18, 18, 18, 0.14);
  --shadow-md: 0 2px 4px rgba(18, 18, 18, 0.05), 0 16px 32px -16px rgba(18, 18, 18, 0.16);
  --shadow-float: 0 2px 4px rgba(18, 18, 18, 0.06), 0 24px 56px -20px rgba(18, 18, 18, 0.28);
  --shadow-xl: 0 4px 8px rgba(18, 18, 18, 0.06), 0 32px 72px -24px rgba(18, 18, 18, 0.35);
  --shadow-inner: inset 0 1px 2px rgba(18, 18, 18, 0.08);
  --shadow-brand: 0 10px 24px -10px rgba(18, 18, 18, 0.4);
  --shadow-focus: 0 0 0 3px rgba(18, 18, 18, 0.25);
}

.dark, [data-skin="warm"].dark {
  --background: #0e0e0e;
  --foreground: #f4f4f4;
  --card: #191919;
  --card-foreground: var(--foreground);
  --popover: var(--card);
  --popover-foreground: var(--foreground);
  --primary: #f4f4f4;
  --primary-foreground: #121212;
  --secondary: #252525;
  --secondary-foreground: var(--foreground);
  --muted: #202020;
  --muted-foreground: #a3a3a3;
  --accent: #3a1c12;
  --accent-foreground: #ffb59d;
  --destructive: #f0705f;
  --destructive-foreground: #1a0604;
  --border: #2c2c2c;
  --input: var(--border);
  --ring: var(--primary);
  --panel: #262626;
  --panel-foreground: #f4f4f4;
  --panel-muted: #a3a3a3;
  --brand: #ff7a4d;
  --success: #5fbf86;
  --success-soft: #17301f;
  --warning: #f2b04a;
  --warning-soft: #33260c;
  --info: #8fa8e0;
  --info-soft: #1a2238;
  --chart-1: #ff7a4d;
  --chart-2: #f4f4f4;
  --chart-3: #7a3a26;
  --chart-4: #6e6e6e;
  --chart-5: #3a3a3a;
  --sidebar: var(--card);
  --sidebar-foreground: var(--foreground);
  --sidebar-primary: var(--primary);
  --sidebar-primary-foreground: var(--primary-foreground);
  --sidebar-accent: var(--muted);
  --sidebar-accent-foreground: var(--foreground);
  --sidebar-border: var(--border);
  --sidebar-ring: var(--ring);
  --shadow-xs: 0 1px 2px rgba(0, 0, 0, 0.11);
  --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.088), 0 4px 12px -4px rgba(0, 0, 0, 0.176);
  --shadow-card: 0 1px 2px rgba(0, 0, 0, 0.088), 0 12px 32px -16px rgba(0, 0, 0, 0.308);
  --shadow-md: 0 2px 4px rgba(0, 0, 0, 0.11), 0 16px 32px -16px rgba(0, 0, 0, 0.352);
  --shadow-float: 0 2px 4px rgba(0, 0, 0, 0.132), 0 24px 56px -20px rgba(0, 0, 0, 0.616);
  --shadow-xl: 0 4px 8px rgba(0, 0, 0, 0.132), 0 32px 72px -24px rgba(0, 0, 0, 0.77);
  --shadow-inner: inset 0 1px 2px rgba(0, 0, 0, 0.176);
  --shadow-brand: 0 10px 24px -10px rgba(0, 0, 0, 0.5);
  --shadow-focus: 0 0 0 3px rgba(244, 244, 244, 0.3);
}

[data-skin="cool"] {
  --background: #eeeeee;
  --foreground: #141212;
  --card: #fbfbfb;
  --card-foreground: var(--foreground);
  --popover: var(--card);
  --popover-foreground: var(--foreground);
  --primary: #d0391f;
  --primary-foreground: #ffffff;
  --secondary: #e4e4e4;
  --secondary-foreground: var(--foreground);
  --muted: #e7e7e7;
  --muted-foreground: #5e5e5e;
  --accent: #fde2da;
  --accent-foreground: #9a2c0f;
  --destructive: #b42318;
  --destructive-foreground: #ffffff;
  --border: #dddddd;
  --input: var(--border);
  --ring: var(--primary);
  --panel: #141212;
  --panel-foreground: #f4f4f4;
  --panel-muted: #a1a1a1;
  --brand: #f04c33;
  --success: #25673f;
  --success-soft: #e3f1e6;
  --warning: #8f5006;
  --warning-soft: #fbeccb;
  --info: #3d5a99;
  --info-soft: #e4e9f5;
  --chart-1: #f04c33;
  --chart-2: #141212;
  --chart-3: #f5a898;
  --chart-4: #9e9e9e;
  --chart-5: #d4d4d4;
  --sidebar: var(--card);
  --sidebar-foreground: var(--foreground);
  --sidebar-primary: var(--primary);
  --sidebar-primary-foreground: var(--primary-foreground);
  --sidebar-accent: var(--muted);
  --sidebar-accent-foreground: var(--foreground);
  --sidebar-border: var(--border);
  --sidebar-ring: var(--ring);
  --shadow-xs: 0 1px 2px rgba(20, 18, 18, 0.05);
  --shadow-sm: 0 1px 2px rgba(20, 18, 18, 0.04), 0 4px 12px -4px rgba(20, 18, 18, 0.08);
  --shadow-card: 0 1px 2px rgba(20, 18, 18, 0.04), 0 12px 32px -16px rgba(20, 18, 18, 0.14);
  --shadow-md: 0 2px 4px rgba(20, 18, 18, 0.05), 0 16px 32px -16px rgba(20, 18, 18, 0.16);
  --shadow-float: 0 2px 4px rgba(20, 18, 18, 0.06), 0 24px 56px -20px rgba(20, 18, 18, 0.28);
  --shadow-xl: 0 4px 8px rgba(20, 18, 18, 0.06), 0 32px 72px -24px rgba(20, 18, 18, 0.35);
  --shadow-inner: inset 0 1px 2px rgba(20, 18, 18, 0.08);
  --shadow-brand: 0 10px 24px -10px rgba(208, 57, 31, 0.45);
  --shadow-focus: 0 0 0 3px rgba(208, 57, 31, 0.35);
}

[data-skin="cool"].dark {
  --background: #0f0f0f;
  --foreground: #f4f4f4;
  --card: #1a1a1a;
  --card-foreground: var(--foreground);
  --popover: var(--card);
  --popover-foreground: var(--foreground);
  --primary: #ff6a4d;
  --primary-foreground: #1a0704;
  --secondary: #262626;
  --secondary-foreground: var(--foreground);
  --muted: #202020;
  --muted-foreground: #a1a1a1;
  --accent: #3a1a12;
  --accent-foreground: #ffb09d;
  --destructive: #f0705f;
  --destructive-foreground: #1a0604;
  --border: #2e2e2e;
  --input: var(--border);
  --ring: var(--primary);
  --panel: #262626;
  --panel-foreground: #f4f4f4;
  --panel-muted: #a1a1a1;
  --brand: #ff6a4d;
  --success: #5fbf86;
  --success-soft: #17301f;
  --warning: #f2b04a;
  --warning-soft: #33260c;
  --info: #8fa8e0;
  --info-soft: #1a2238;
  --chart-1: #ff6a4d;
  --chart-2: #f4f4f4;
  --chart-3: #7b3426;
  --chart-4: #6b6b6b;
  --chart-5: #3a3a3a;
  --sidebar: var(--card);
  --sidebar-foreground: var(--foreground);
  --sidebar-primary: var(--primary);
  --sidebar-primary-foreground: var(--primary-foreground);
  --sidebar-accent: var(--muted);
  --sidebar-accent-foreground: var(--foreground);
  --sidebar-border: var(--border);
  --sidebar-ring: var(--ring);
  --shadow-xs: 0 1px 2px rgba(0, 0, 0, 0.12);
  --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.096), 0 4px 12px -4px rgba(0, 0, 0, 0.192);
  --shadow-card: 0 1px 2px rgba(0, 0, 0, 0.096), 0 12px 32px -16px rgba(0, 0, 0, 0.336);
  --shadow-md: 0 2px 4px rgba(0, 0, 0, 0.12), 0 16px 32px -16px rgba(0, 0, 0, 0.384);
  --shadow-float: 0 2px 4px rgba(0, 0, 0, 0.144), 0 24px 56px -20px rgba(0, 0, 0, 0.672);
  --shadow-xl: 0 4px 8px rgba(0, 0, 0, 0.144), 0 32px 72px -24px rgba(0, 0, 0, 0.84);
  --shadow-inner: inset 0 1px 2px rgba(0, 0, 0, 0.192);
  --shadow-brand: 0 10px 24px -10px rgba(255, 106, 77, 0.45);
  --shadow-focus: 0 0 0 3px rgba(255, 106, 77, 0.35);
}
```

Skin and mode switch (Vue):

```ts
document.documentElement.dataset.skin = 'cool'
document.documentElement.classList.toggle('dark', true)
```

Shape option (soft square default, pill optional). Add to your global CSS, then set `data-shape="pill"` on `<html>` or any container:

```css
:root { --radius-button: var(--radius-md); --radius-badge: var(--radius-sm); }
[data-shape="pill"] { --radius-button: var(--radius-pill); --radius-badge: var(--radius-pill); }
```

Use `rounded-[var(--radius-button)]` in your shadcn-vue `Button` variants and `rounded-[var(--radius-badge)]` in `Badge`.
