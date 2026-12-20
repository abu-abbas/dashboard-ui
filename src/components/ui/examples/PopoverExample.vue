<script lang="ts">
export const meta = {
  title: 'Popover',
  description: 'Popover, tooltip and dialog surfaces with their shadows.',
  tokens: ['popover', 'panel', 'radius-lg', 'radius-2xl', 'shadow-float', 'shadow-xl'],
}
</script>

<script setup lang="ts">
import Button from '@/components/ui/Button.vue'
</script>

<template>
  <div class="flex flex-wrap items-start justify-center gap-6">
    <span class="rounded-[var(--radius-pill)] bg-panel px-3 py-1.5 text-xs font-semibold text-panel-foreground" role="tooltip">97 admitted</span>
    <div class="w-60 rounded-[var(--radius-lg)] bg-popover p-4 text-sm text-popover-foreground shadow-[var(--shadow-float)] inset-ring-1 inset-ring-border">
      <b>Quick actions</b>
      <p class="mt-1 text-muted-foreground">Schedule follow-ups, show risk factors, notify team.</p>
    </div>
    <div class="w-72 rounded-[var(--radius-2xl)] bg-card p-6 shadow-[var(--shadow-xl)]">
      <h3 class="text-xl font-semibold tracking-tight">Export report</h3>
      <p class="mb-4 mt-1 text-sm text-muted-foreground">PDF · Nov 1 – Nov 30, 2026</p>
      <Button>Export</Button>
    </div>
  </div>
</template>
