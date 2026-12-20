import type { Component } from 'vue'

/** Metadata every `src/demos/*.demo.vue` exports from its plain <script> block. */
export interface DemoMeta {
  title: string
  /** Section on the Components page; defaults to 'UI'. */
  group?: 'UI' | 'Widgets'
  description: string
  /** Design-system tokens this component uses. */
  tokens?: string[]
}

export interface ComponentEntry extends DemoMeta {
  slug: string
  group: 'UI' | 'Widgets'
  demo: Component
  source: string
}

const modules = import.meta.glob<{ default: Component; meta: DemoMeta }>('./demos/*.demo.vue', { eager: true })
const sources = import.meta.glob<string>('./demos/*.demo.vue', { eager: true, query: '?raw', import: 'default' })

/** Auto-loaded: drop a new `Name.demo.vue` in src/demos and it appears in the sidebar and the Components page. */
export const registry: ComponentEntry[] = Object.entries(modules)
  .map(([file, mod]) => ({
    slug: (file.split('/').pop() ?? '').replace('.demo.vue', '').replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase(),
    demo: mod.default,
    source: sources[file] ?? '',
    ...mod.meta,
    group: mod.meta.group ?? 'UI',
  }))
  .sort((a, b) => a.group.localeCompare(b.group) || a.title.localeCompare(b.title))
