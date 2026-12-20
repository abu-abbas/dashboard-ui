<script setup lang="ts">
import { Moon, PanelLeft, Search, SlidersHorizontal, Sun } from 'lucide-vue-next'
import Button from '@/components/ui/Button.vue'
import { panelOpen, tweaks } from '@/composables/useTweaks'
import { navigate, path } from '@/composables/useRoute'
import { registry } from '@/registry'
import { computed } from 'vue'

const crumb = computed(() => (path.value.startsWith('/components') ? registry.find((c) => path.value === `/components/${c.slug}`)?.title : undefined))
</script>

<template>
  <header class="flex h-14 items-center gap-2 border-b bg-background/85 px-4 backdrop-blur" :class="tweaks.headerFixed && 'sticky top-0 z-30'">
    <Button variant="ghost" size="icon-sm" aria-label="Toggle sidebar" @click="tweaks.navCollapsed = !tweaks.navCollapsed"><PanelLeft /></Button>
    <div class="mx-1 h-5 w-px bg-border" />
    <nav aria-label="Breadcrumb" class="flex items-center gap-1.5 text-sm font-semibold">
      <template v-if="path.startsWith('/components')">
        <button type="button" class="text-muted-foreground hover:text-foreground" @click="navigate('/components')">Components</button>
        <template v-if="crumb"
          ><span class="text-muted-foreground">/</span><span>{{ crumb }}</span></template
        >
      </template>
      <span v-else>Dashboard</span>
    </nav>

    <div class="ml-auto flex items-center gap-1.5">
      <label class="relative hidden md:block">
        <Search class="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <input
          type="search"
          placeholder="Search for anything"
          class="h-9 w-56 rounded-[var(--radius-button)] bg-card pl-9 pr-3 text-sm shadow-xs inset-ring-1 inset-ring-border placeholder:text-muted-foreground focus:outline-none focus:inset-ring-2 focus:inset-ring-ring"
        />
      </label>
      <Button variant="ghost" size="icon-sm" :aria-label="tweaks.dark ? 'Switch to light mode' : 'Switch to dark mode'" @click="tweaks.dark = !tweaks.dark">
        <Sun v-if="tweaks.dark" /><Moon v-else />
      </Button>
      <Button variant="outline" size="sm" @click="panelOpen = true"><SlidersHorizontal /> Tweaks</Button>
    </div>
  </header>
</template>
