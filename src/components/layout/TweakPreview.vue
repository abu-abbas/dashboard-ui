<script setup lang="ts">
import { tweaks } from '@/composables/useTweaks'
</script>

<template>
  <div
    class="relative mx-auto h-40 w-full max-w-[15rem] overflow-hidden rounded-[var(--radius-lg)] bg-muted p-2 inset-ring-1 inset-ring-border"
    aria-hidden="true"
  >
    <div
      class="grid h-full gap-1.5"
      :style="{
        gridTemplateColumns: `${tweaks.navCollapsed ? '14%' : '30%'} 1fr`,
        gridTemplateRows: '22% 1fr',
        gridTemplateAreas: tweaks.navFullHeight ? '&quot;nav head&quot; &quot;nav body&quot;' : '&quot;head head&quot; &quot;nav body&quot;',
      }"
    >
      <div style="grid-area: nav" class="rounded-[var(--radius-xs)]" :class="tweaks.navDark ? 'bg-panel' : 'bg-primary'" />
      <div style="grid-area: head" class="relative rounded-[var(--radius-xs)] bg-brand">
        <span v-if="tweaks.headerFixed" class="absolute right-1.5 top-1/2 size-1.5 -translate-y-1/2 rounded-full bg-white/90" />
      </div>
      <div style="grid-area: body" class="rounded-[var(--radius-xs)] bg-card inset-ring-1 inset-ring-border" />
    </div>
    <span v-if="tweaks.navFixed" class="absolute bottom-2 left-3.5 size-1.5 rounded-full bg-white/90" />
  </div>
</template>
