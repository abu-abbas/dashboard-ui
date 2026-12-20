<script setup lang="ts">
import { computed } from 'vue'
import AppSidebar from '@/components/layout/AppSidebar.vue'
import SiteHeader from '@/components/layout/SiteHeader.vue'
import TweakPanel from '@/components/layout/TweakPanel.vue'
import { ConfirmProvider } from '@/components/custom-ui/confirm-dialog'
import ComponentPage from '@/pages/ComponentPage.vue'
import ComponentsIndex from '@/pages/ComponentsIndex.vue'
import Dashboard from '@/pages/Dashboard.vue'
import { path } from '@/composables/useRoute'
import { tweaks } from '@/composables/useTweaks'

const HEADER = '3.5rem'
const sidebarWidth = computed(() => (tweaks.navCollapsed ? '3.5rem' : tweaks.navMinified ? '14rem' : '16rem'))
const grid = computed(() => ({
  gridTemplateColumns: `${sidebarWidth.value} minmax(0, 1fr)`,
  gridTemplateRows: 'auto 1fr',
  gridTemplateAreas: tweaks.navFullHeight ? '"nav head" "nav main"' : '"head head" "nav main"',
}))
const navTop = computed(() => (!tweaks.navFullHeight && tweaks.headerFixed ? HEADER : '0px'))
</script>

<template>
  <div class="grid min-h-svh bg-background text-foreground transition-[grid-template-columns] duration-200" :style="grid">
    <aside class="border-r border-sidebar-border bg-sidebar" style="grid-area: nav">
      <div
        :class="tweaks.navFixed ? 'sticky overflow-hidden' : 'h-full'"
        :style="tweaks.navFixed ? { top: navTop, height: `calc(100svh - ${navTop})` } : undefined"
      >
        <AppSidebar />
      </div>
    </aside>
    <div style="grid-area: head" :class="tweaks.headerFixed && 'sticky top-0 z-30'"><SiteHeader class="!static" /></div>
    <main style="grid-area: main" class="min-w-0">
      <ComponentPage v-if="path.startsWith('/components/')" :slug="path.replace('/components/', '')" />
      <ComponentsIndex v-else-if="path === '/components'" />
      <Dashboard v-else />
    </main>
    <TweakPanel />
    <ConfirmProvider />
  </div>
</template>
