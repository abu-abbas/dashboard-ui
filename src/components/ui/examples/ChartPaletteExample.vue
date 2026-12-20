<script lang="ts">
export const meta = {
  title: 'Chart palette',
  description: 'Series order: orange hero, ink highlight, peach, grey, light grey. Idle bars are hatched.',
  tokens: ['chart-1', 'chart-2', 'chart-3', 'chart-4', 'chart-5', 'muted'],
}
</script>

<script setup lang="ts">
const series = [
  { name: 'chart-1', value: 'Hero', h: 120 },
  { name: 'chart-2', value: 'Highlight', h: 96 },
  { name: 'chart-3', value: 'Soft', h: 72 },
  { name: 'chart-4', value: 'Grey', h: 56 },
  { name: 'chart-5', value: 'Light grey', h: 40 },
]
</script>

<template>
  <div class="flex items-end gap-4">
    <div v-for="s in series" :key="s.name" class="flex flex-col items-center gap-2">
      <div class="w-12 rounded-[var(--radius-lg)]" :style="{ height: `${s.h}px`, background: `var(--${s.name})` }" />
      <span class="text-xs font-semibold">{{ s.value }}</span>
      <code class="text-[11px] text-muted-foreground">{{ s.name }}</code>
    </div>
    <div class="flex flex-col items-center gap-2">
      <div
        class="h-28 w-12 rounded-[var(--radius-lg)] bg-muted"
        style="background-image: repeating-linear-gradient(45deg, transparent 0 3px, var(--card) 3px 6px)"
      />
      <span class="text-xs font-semibold">Idle</span>
      <code class="text-[11px] text-muted-foreground">muted</code>
    </div>
  </div>
</template>
