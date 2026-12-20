# Agent guide

Start with `design-system/README.md`: it describes the skins (Warm, Cool), themes, shapes and rules. Read values from `design-system/tokens.json`.

- Source of truth at runtime: `src/assets/index.css`. If a token changes, update it, `design-system/tokens.json`, and the design system artifact together.
- Stack: Vue 3, TypeScript (strict), Vite, Tailwind v4, shadcn-vue style components in `src/components/ui`.
- Components page: add `src/demos/<Name>.demo.vue` exporting `meta` (title, description, tokens). It appears automatically in the sidebar under Components.
- Tweak state lives in `src/composables/useTweaks.ts`.
- Check before finishing: `npx vue-tsc --noEmit && npm run build`.
