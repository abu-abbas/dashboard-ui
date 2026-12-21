# Agent guide

Start with `design-system/README.md`: it describes the skins (Warm, Cool), themes, shapes and rules. Read values from `design-system/tokens.json`.

- Source of truth at runtime: `src/assets/index.css`. If a token changes, update it, `design-system/tokens.json`, and the design system artifact together.
- Stack: Vue 3, TypeScript (strict), Vite, Tailwind v4, shadcn-vue style components in `src/components/ui`.
- Components: `src/components/custom-ui/<folder>/` berisi `Name.vue`, `NameExample.vue` (export `meta`: title, group `UI`|`Widgets`, description, tokens), `Name.test.ts`, `index.ts`; subkomponen/types/utils bila perlu (lihat `data-table`, satu Example per folder). Muncul otomatis di sidebar Components. Contoh primitive ada di `src/components/ui/examples/`.
- Widget tidak menyimpan data contoh: angka, satuan, item dan label masuk lewat props (angka pakai `MetricValue`: `value`, `symbol` mis. '°', `unit`, `prefix`, `decimals`, `locale`, `compact`), dan tiap bagian punya slot. Data contoh ada di `*Example.vue` dan `src/data/dashboard-sample.ts`.
- Format angka: `formatValue` dan `formatCompact` di `src/lib/format.ts` bisa dipakai di mana saja. `formatCompact(2500)` jadi "2.5K", dengan `locale: 'id-ID'` jadi "2,5 rb".
- Prinsip custom-ui: mempersingkat pemakaian dengan gaya default konsisten dari token; kustomisasi lewat props/slot. Tabel memakai Element Plus yang di-skin ke token: palet dasar `--el-*` dipetakan terpusat di `src/assets/element-plus.css` (selector `html:root` supaya menang atas `:root` bawaan Element Plus), variabel per komponen (mis. `--el-table-*`) ditimpa di elemen komponennya (`.data-table .el-table`), karena Element Plus mendefinisikannya di sana. Dialog konfirmasi: `confirm()` dari `confirm-dialog` (pengganti SweetAlert), overlay Modal memakai blur.
- Tweak state lives in `src/composables/useTweaks.ts`.
- Skill desain: Impeccable (`.claude/skills/impeccable`, salinan Codex di `.agents/skills/impeccable`, v4.13.16 dari github.com/pbakaus/impeccable). Pakai `/impeccable critique|audit|colorize|polish <target>` untuk menilai UI; palet skin Warm mengacu ke Medisense dan Cool ke FleetX (nama skin tetap Warm/Cool).
- Check before finishing: `npx vue-tsc --noEmit && npm test && npm run build`.
