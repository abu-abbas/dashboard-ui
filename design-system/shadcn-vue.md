# shadcn-vue integration

Paste into `src/assets/index.css` (the file that `components.json` points to). Values are hex so they work with Tailwind v3 and v4.

```html
<html data-skin="warm">  <!-- or "cool"; add class="dark" for dark mode -->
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
  --background: #f4f2ef;
  --foreground: #1a1816;
  --card: #ffffff;
  --card-foreground: var(--foreground);
  --popover: var(--card);
  --popover-foreground: var(--foreground);
  --primary: #d23f19;
  --primary-foreground: #ffffff;
  --secondary: #ece8e3;
  --secondary-foreground: var(--foreground);
  --muted: #f0ece7;
  --muted-foreground: #6b645d;
  --accent: #fde7de;
  --accent-foreground: #8f2a0e;
  --destructive: #b42318;
  --destructive-foreground: #ffffff;
  --border: #e6e1db;
  --input: var(--border);
  --ring: var(--primary);
  --panel: #151413;
  --panel-foreground: #f5f2ee;
  --panel-muted: #a39b93;
  --brand: #e8552f;
  --success: #25673f;
  --success-soft: #e3f1e6;
  --warning: #8f5006;
  --warning-soft: #fbeccb;
  --info: #3d5a99;
  --info-soft: #e4e9f5;
  --chart-1: #e8552f;
  --chart-2: #1a1816;
  --chart-3: #f4b6a0;
  --chart-4: #b9b4d8;
  --chart-5: #a9c8a2;
  --sidebar: var(--card);
  --sidebar-foreground: var(--foreground);
  --sidebar-primary: var(--primary);
  --sidebar-primary-foreground: var(--primary-foreground);
  --sidebar-accent: var(--accent);
  --sidebar-accent-foreground: var(--accent-foreground);
  --sidebar-border: var(--border);
  --sidebar-ring: var(--ring);
  --shadow-xs: 0 1px 2px rgba(26,24,22,0.050);
  --shadow-sm: 0 1px 2px rgba(26,24,22,0.040), 0 4px 12px -4px rgba(26,24,22,0.080);
  --shadow-card: 0 1px 2px rgba(26,24,22,0.040), 0 12px 32px -16px rgba(26,24,22,0.140);
  --shadow-md: 0 2px 4px rgba(26,24,22,0.050), 0 16px 32px -16px rgba(26,24,22,0.160);
  --shadow-float: 0 2px 4px rgba(26,24,22,0.060), 0 24px 56px -20px rgba(26,24,22,0.280);
  --shadow-xl: 0 4px 8px rgba(26,24,22,0.060), 0 32px 72px -24px rgba(26,24,22,0.350);
  --shadow-inner: inset 0 1px 2px rgba(26,24,22,0.080);
  --shadow-brand: 0 10px 24px -10px rgba(210,63,25,0.5);
  --shadow-focus: 0 0 0 3px rgba(210,63,25,0.35);
}

.dark, [data-skin="warm"].dark {
  --background: #121110;
  --foreground: #f5f2ee;
  --card: #1c1a18;
  --card-foreground: var(--foreground);
  --popover: var(--card);
  --popover-foreground: var(--foreground);
  --primary: #ff7048;
  --primary-foreground: #1a0a04;
  --secondary: #26231f;
  --secondary-foreground: var(--foreground);
  --muted: #211e1b;
  --muted-foreground: #a39b93;
  --accent: #3a1e14;
  --accent-foreground: #ffb59d;
  --destructive: #f0705f;
  --destructive-foreground: #1a0604;
  --border: #2e2a27;
  --input: var(--border);
  --ring: var(--primary);
  --panel: #26221f;
  --panel-foreground: #f5f2ee;
  --panel-muted: #a39b93;
  --brand: #ff7048;
  --success: #5fbf86;
  --success-soft: #17301f;
  --warning: #f2b04a;
  --warning-soft: #33260c;
  --info: #8fa8e0;
  --info-soft: #1a2238;
  --chart-1: #ff7048;
  --chart-2: #f5f2ee;
  --chart-3: #7a3a26;
  --chart-4: #8d86c4;
  --chart-5: #6fa36a;
  --sidebar: var(--card);
  --sidebar-foreground: var(--foreground);
  --sidebar-primary: var(--primary);
  --sidebar-primary-foreground: var(--primary-foreground);
  --sidebar-accent: var(--accent);
  --sidebar-accent-foreground: var(--accent-foreground);
  --sidebar-border: var(--border);
  --sidebar-ring: var(--ring);
  --shadow-xs: 0 1px 2px rgba(0,0,0,0.110);
  --shadow-sm: 0 1px 2px rgba(0,0,0,0.088), 0 4px 12px -4px rgba(0,0,0,0.176);
  --shadow-card: 0 1px 2px rgba(0,0,0,0.088), 0 12px 32px -16px rgba(0,0,0,0.308);
  --shadow-md: 0 2px 4px rgba(0,0,0,0.110), 0 16px 32px -16px rgba(0,0,0,0.352);
  --shadow-float: 0 2px 4px rgba(0,0,0,0.132), 0 24px 56px -20px rgba(0,0,0,0.616);
  --shadow-xl: 0 4px 8px rgba(0,0,0,0.132), 0 32px 72px -24px rgba(0,0,0,0.770);
  --shadow-inner: inset 0 1px 2px rgba(0,0,0,0.176);
  --shadow-brand: 0 10px 24px -10px rgba(255,112,72,0.5);
  --shadow-focus: 0 0 0 3px rgba(255,112,72,0.35);
}

[data-skin="cool"] {
  --background: #e9e8e8;
  --foreground: #111111;
  --card: #f7f7f6;
  --card-foreground: var(--foreground);
  --popover: var(--card);
  --popover-foreground: var(--foreground);
  --primary: #cc3b1a;
  --primary-foreground: #ffffff;
  --secondary: #e0dfdf;
  --secondary-foreground: var(--foreground);
  --muted: #e2e1e1;
  --muted-foreground: #605d5b;
  --accent: #fbe1d7;
  --accent-foreground: #8a2609;
  --destructive: #b42318;
  --destructive-foreground: #ffffff;
  --border: #d8d7d6;
  --input: var(--border);
  --ring: var(--primary);
  --panel: #111111;
  --panel-foreground: #f4f4f4;
  --panel-muted: #a1a1a1;
  --brand: #e8472a;
  --success: #25673f;
  --success-soft: #e3f1e6;
  --warning: #8f5006;
  --warning-soft: #fbeccb;
  --info: #3d5a99;
  --info-soft: #e4e9f5;
  --chart-1: #e8472a;
  --chart-2: #111111;
  --chart-3: #f1a58a;
  --chart-4: #b4aed4;
  --chart-5: #b4d0aa;
  --sidebar: var(--card);
  --sidebar-foreground: var(--foreground);
  --sidebar-primary: var(--primary);
  --sidebar-primary-foreground: var(--primary-foreground);
  --sidebar-accent: var(--accent);
  --sidebar-accent-foreground: var(--accent-foreground);
  --sidebar-border: var(--border);
  --sidebar-ring: var(--ring);
  --shadow-xs: 0 1px 2px rgba(17,17,17,0.050);
  --shadow-sm: 0 1px 2px rgba(17,17,17,0.040), 0 4px 12px -4px rgba(17,17,17,0.080);
  --shadow-card: 0 1px 2px rgba(17,17,17,0.040), 0 12px 32px -16px rgba(17,17,17,0.140);
  --shadow-md: 0 2px 4px rgba(17,17,17,0.050), 0 16px 32px -16px rgba(17,17,17,0.160);
  --shadow-float: 0 2px 4px rgba(17,17,17,0.060), 0 24px 56px -20px rgba(17,17,17,0.280);
  --shadow-xl: 0 4px 8px rgba(17,17,17,0.060), 0 32px 72px -24px rgba(17,17,17,0.350);
  --shadow-inner: inset 0 1px 2px rgba(17,17,17,0.080);
  --shadow-brand: 0 10px 24px -10px rgba(204,59,26,0.5);
  --shadow-focus: 0 0 0 3px rgba(204,59,26,0.35);
}

[data-skin="cool"].dark {
  --background: #0f0f0f;
  --foreground: #f4f4f4;
  --card: #1a1a1a;
  --card-foreground: var(--foreground);
  --popover: var(--card);
  --popover-foreground: var(--foreground);
  --primary: #ff6a3d;
  --primary-foreground: #1a0a04;
  --secondary: #262626;
  --secondary-foreground: var(--foreground);
  --muted: #202020;
  --muted-foreground: #a1a1a1;
  --accent: #3a1d12;
  --accent-foreground: #ffb59d;
  --destructive: #f0705f;
  --destructive-foreground: #1a0604;
  --border: #2e2e2e;
  --input: var(--border);
  --ring: var(--primary);
  --panel: #262626;
  --panel-foreground: #f4f4f4;
  --panel-muted: #a1a1a1;
  --brand: #ff6a3d;
  --success: #5fbf86;
  --success-soft: #17301f;
  --warning: #f2b04a;
  --warning-soft: #33260c;
  --info: #8fa8e0;
  --info-soft: #1a2238;
  --chart-1: #ff6a3d;
  --chart-2: #f4f4f4;
  --chart-3: #7b3b26;
  --chart-4: #7b78a8;
  --chart-5: #6e9a67;
  --sidebar: var(--card);
  --sidebar-foreground: var(--foreground);
  --sidebar-primary: var(--primary);
  --sidebar-primary-foreground: var(--primary-foreground);
  --sidebar-accent: var(--accent);
  --sidebar-accent-foreground: var(--accent-foreground);
  --sidebar-border: var(--border);
  --sidebar-ring: var(--ring);
  --shadow-xs: 0 1px 2px rgba(0,0,0,0.120);
  --shadow-sm: 0 1px 2px rgba(0,0,0,0.096), 0 4px 12px -4px rgba(0,0,0,0.192);
  --shadow-card: 0 1px 2px rgba(0,0,0,0.096), 0 12px 32px -16px rgba(0,0,0,0.336);
  --shadow-md: 0 2px 4px rgba(0,0,0,0.120), 0 16px 32px -16px rgba(0,0,0,0.384);
  --shadow-float: 0 2px 4px rgba(0,0,0,0.144), 0 24px 56px -20px rgba(0,0,0,0.672);
  --shadow-xl: 0 4px 8px rgba(0,0,0,0.144), 0 32px 72px -24px rgba(0,0,0,0.840);
  --shadow-inner: inset 0 1px 2px rgba(0,0,0,0.192);
  --shadow-brand: 0 10px 24px -10px rgba(255,106,61,0.5);
  --shadow-focus: 0 0 0 3px rgba(255,106,61,0.35);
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
