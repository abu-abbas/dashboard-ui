# Agent guide

Start with `design-system/README.md`: it describes the skins (Warm, Cool), themes, shapes and rules. Read values from `design-system/tokens.json`.

- Source of truth at runtime: `src/assets/index.css`. If a token changes, update it, `design-system/tokens.json`, and the design system artifact together.
- Stack: Vue 3, TypeScript (strict), Vite, Tailwind v4, shadcn-vue style components in `src/components/ui`.
- Components: `src/components/custom-ui/<folder>/` berisi `Name.vue`, `NameExample.vue` (export `meta`: title, group `UI`|`Widgets`, description, tokens), `Name.test.ts`, `index.ts`; subkomponen/types/utils bila perlu (lihat `data-table`, satu Example per folder). Muncul otomatis di sidebar Components. Contoh primitive ada di `src/components/ui/examples/`.
- Prinsip custom-ui: mempersingkat pemakaian dengan gaya default konsisten dari token; kustomisasi lewat props/slot. Tabel memakai Element Plus yang di-skin ke token (`--el-*` -> semantic token). Dialog konfirmasi: `confirm()` dari `confirm-dialog` (pengganti SweetAlert), overlay Modal memakai blur.
- Tweak state lives in `src/composables/useTweaks.ts`.
- Check before finishing: `npx vue-tsc --noEmit && npm test && npm run build`.
