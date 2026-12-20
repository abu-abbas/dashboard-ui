import type { Component } from 'vue'

/** Metadata yang di-export setiap `*Example.vue` dari blok <script> biasa. */
export interface ExampleMeta {
  title: string
  /** Bagian di halaman Components; default 'UI'. */
  group?: 'UI' | 'Widgets'
  description: string
  /** Token design system yang dipakai komponen. */
  tokens?: string[]
}

export interface ComponentEntry extends ExampleMeta {
  slug: string
  group: 'UI' | 'Widgets'
  demo: Component
  source: string
}

type ExampleModule = { default: Component; meta: ExampleMeta }

// Auto-discover: tambah `<Nama>Example.vue` di folder custom-ui/<nama>/ (atau ui/examples/) dan komponen
// langsung muncul di sidebar dan halaman Components.
const modules = import.meta.glob<ExampleModule>(['/src/components/custom-ui/**/*Example.vue', '/src/components/ui/examples/*Example.vue'], { eager: true })
const sources = import.meta.glob<string>(['/src/components/custom-ui/**/*Example.vue', '/src/components/ui/examples/*Example.vue'], {
  eager: true,
  query: '?raw',
  import: 'default',
})

const kebab = (s: string): string => s.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase()

function slugOf(file: string): string {
  const custom = /custom-ui\/([^/]+)\//.exec(file)
  if (custom) return custom[1]!
  return kebab((file.split('/').pop() ?? '').replace('Example.vue', ''))
}

export const registry: ComponentEntry[] = Object.entries(modules)
  .map(([file, mod]) => ({
    ...mod.meta,
    slug: slugOf(file),
    group: mod.meta.group ?? 'UI',
    demo: mod.default,
    source: sources[file] ?? '',
  }))
  .sort((a, b) => a.group.localeCompare(b.group) || a.title.localeCompare(b.title))
