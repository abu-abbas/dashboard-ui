<script setup lang="ts">
import { computed, ref } from 'vue'
import type { Component } from 'vue'
import {
  BarChart3,
  ChevronRight,
  ChevronsUpDown,
  CircleHelp,
  Command,
  Database,
  FileText,
  Folder,
  LayoutDashboard,
  ListTodo,
  LogOut,
  Search,
  Settings,
  Sparkles,
  Users,
  FileBarChart,
  Blocks,
} from 'lucide-vue-next'
import ScrollArea from '@/components/ui/ScrollArea.vue'
import { cn } from '@/lib/utils'
import { tweaks } from '@/composables/useTweaks'
import { navigate, path } from '@/composables/useRoute'
import { registry } from '@/registry'

interface NavItem {
  title: string
  icon: Component
  /** Plain strings are links; `{ heading }` renders a small group label. */
  children?: (string | { heading: string })[]
  to?: string
}

const main: NavItem[] = [
  { title: 'Dashboard', icon: LayoutDashboard, to: '/' },
  { title: 'Lifecycle', icon: ListTodo },
  { title: 'Analytics', icon: BarChart3, children: ['Overview', 'Reports', 'Realtime'] },
  { title: 'Projects', icon: Folder, children: ['Active', 'Archived', 'Templates'] },
  { title: 'Team', icon: Users, children: ['Members', 'Roles', 'Invites'] },
  {
    title: 'Components',
    icon: Blocks,
    children: (['UI', 'Widgets'] as const).flatMap((g) => [{ heading: g }, ...registry.filter((c) => c.group === g).map((c) => c.title)]),
  },
]
const slugOf = (title: string): string => registry.find((c) => c.title === title)?.slug ?? ''
const documents: NavItem[] = [
  { title: 'Data Library', icon: Database },
  { title: 'Reports', icon: FileBarChart },
  { title: 'Word Assistant', icon: FileText },
]
const secondary: NavItem[] = [
  { title: 'Settings', icon: Settings },
  { title: 'Get Help', icon: CircleHelp },
  { title: 'Search', icon: Search },
]

const active = ref('')
const open = ref<Record<string, boolean>>({ Analytics: true, Components: path.value.startsWith('/components') })
const isActive = (n: NavItem): boolean => (n.to ? path.value === n.to : active.value === n.title)
const isChild = (parent: string, c: string): boolean => (parent === 'Components' ? path.value === `/components/${slugOf(c)}` : active.value === c)
function pickChild(parent: string, c: string): void {
  if (parent === 'Components') navigate(`/components/${slugOf(c)}`)
  else active.value = c
}
const collapsed = computed(() => tweaks.navCollapsed)

const item = computed(() =>
  cn(
    'group/item flex w-full items-center gap-3 rounded-[var(--radius-md)] text-left font-medium text-sidebar-foreground outline-none transition-colors hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground focus-visible:ring-2 focus-visible:ring-sidebar-ring',
    tweaks.navMinified ? 'h-8 px-2.5 text-[13px]' : 'h-10 px-3 text-sm',
    // Diciutkan: tombol ikon persegi di tengah, tidak melebar mengikuti kolom.
    collapsed.value && cn('mx-auto justify-center px-0', tweaks.navMinified ? 'size-8' : 'size-10'),
  ),
)

function select(n: NavItem): void {
  const { title, children } = n
  const hasChildren = !!children
  if (n.to) navigate(n.to)
  if (hasChildren) {
    if (collapsed.value) tweaks.navCollapsed = false
    open.value[title] = !open.value[title]
    return
  }
  active.value = title
}
</script>

<template>
  <nav aria-label="Main" class="flex h-full flex-col bg-sidebar text-sidebar-foreground" :class="tweaks.navDark && 'sidebar-dark'">
    <!-- Team switcher (sidebar-07) -->
    <div :class="collapsed ? 'px-2 py-3' : 'p-3'">
      <button type="button" :class="cn(item, 'h-12 gap-3 px-2', collapsed && 'size-10 px-0')" :title="collapsed ? 'Dashboard UI' : undefined">
        <span class="grid size-8 shrink-0 place-items-center rounded-[var(--radius-sm)] bg-sidebar-primary text-sidebar-primary-foreground">
          <Command class="size-4" />
        </span>
        <span v-if="!collapsed" class="grid flex-1 leading-tight">
          <span class="truncate text-sm font-semibold">Dashboard UI</span>
          <span class="truncate text-xs font-normal text-muted-foreground">Enterprise</span>
        </span>
        <ChevronsUpDown v-if="!collapsed" class="size-4 text-muted-foreground" />
      </button>
    </div>

    <ScrollArea class="min-h-0 flex-1" :viewport-class="collapsed ? 'px-2 pb-3' : 'px-3 pb-3'" :hide-scrollbar="collapsed">
      <div class="space-y-4">
        <section>
          <h3 v-if="!collapsed" class="px-3 pb-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-muted-foreground">Platform</h3>
          <ul class="space-y-0.5">
            <li v-for="n in main" :key="n.title">
              <button
                type="button"
                :class="
                  cn(
                    item,
                    isActive(n) &&
                      !n.children &&
                      'bg-sidebar-primary text-sidebar-primary-foreground hover:bg-sidebar-primary hover:text-sidebar-primary-foreground',
                  )
                "
                :title="collapsed ? n.title : undefined"
                :aria-expanded="n.children ? !!open[n.title] : undefined"
                @click="select(n)"
              >
                <component :is="n.icon" class="size-4 shrink-0" />
                <template v-if="!collapsed">
                  <span class="flex-1 truncate">{{ n.title }}</span>
                  <ChevronRight v-if="n.children" class="size-4 text-muted-foreground transition-transform" :class="open[n.title] && 'rotate-90'" />
                </template>
              </button>
              <ul v-if="n.children && open[n.title] && !collapsed" class="ml-5 mt-0.5 space-y-0.5 border-l border-sidebar-border pl-3">
                <li v-for="c in n.children" :key="typeof c === 'string' ? c : c.heading">
                  <p v-if="typeof c !== 'string'" class="px-3 pb-1 pt-2 text-[11px] font-semibold uppercase tracking-[0.06em] text-muted-foreground">
                    {{ c.heading }}
                  </p>
                  <button
                    v-else
                    type="button"
                    class="flex h-8 w-full items-center rounded-[var(--radius-sm)] px-3 text-left text-[13px] font-medium text-muted-foreground transition-colors"
                    :class="
                      isChild(n.title, c)
                        ? 'bg-sidebar-accent font-semibold text-sidebar-accent-foreground'
                        : 'hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground'
                    "
                    :aria-current="isChild(n.title, c) ? 'page' : undefined"
                    @click="pickChild(n.title, c)"
                  >
                    {{ c }}
                  </button>
                </li>
              </ul>
            </li>
          </ul>
        </section>

        <section>
          <h3 v-if="!collapsed" class="px-3 pb-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-muted-foreground">Documents</h3>
          <hr v-else class="mx-2 mb-2 border-sidebar-border" />
          <ul class="space-y-0.5">
            <li v-for="n in documents" :key="n.title">
              <button
                type="button"
                :class="cn(item, active === n.title && 'bg-sidebar-accent text-sidebar-accent-foreground')"
                :title="collapsed ? n.title : undefined"
                @click="select(n)"
              >
                <component :is="n.icon" class="size-4 shrink-0" />
                <span v-if="!collapsed" class="truncate">{{ n.title }}</span>
              </button>
            </li>
          </ul>
        </section>

        <section class="mt-auto">
          <hr class="mx-2 mb-2 border-sidebar-border" />
          <ul class="space-y-0.5">
            <li v-for="n in secondary" :key="n.title">
              <button type="button" :class="item" :title="collapsed ? n.title : undefined">
                <component :is="n.icon" class="size-4 shrink-0" />
                <span v-if="!collapsed" class="truncate">{{ n.title }}</span>
              </button>
            </li>
          </ul>
        </section>
      </div>
    </ScrollArea>

    <!-- User -->
    <div class="border-t border-sidebar-border" :class="collapsed ? 'px-2 py-3' : 'p-3'">
      <button type="button" :class="cn(item, 'h-12 px-2', collapsed && 'size-10 px-0')" :title="collapsed ? 'Abu Abbas' : undefined">
        <span class="grid size-8 shrink-0 place-items-center rounded-full bg-accent text-xs font-semibold text-accent-foreground">AA</span>
        <span v-if="!collapsed" class="grid flex-1 leading-tight">
          <span class="truncate text-sm font-semibold">Abu Abbas</span>
          <span class="truncate text-xs font-normal text-muted-foreground">abu@example.com</span>
        </span>
        <LogOut v-if="!collapsed" class="size-4 text-muted-foreground" />
      </button>
      <p v-if="!collapsed" class="mt-2 flex items-center gap-1.5 px-2 text-[11px] text-muted-foreground">
        <Sparkles class="size-3" /> Dashboard UI design system
      </p>
    </div>
  </nav>
</template>
