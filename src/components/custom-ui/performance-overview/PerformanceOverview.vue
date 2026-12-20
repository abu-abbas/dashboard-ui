<script setup lang="ts">
import { BarChart3, MoreVertical } from 'lucide-vue-next'
import Card from '@/components/ui/Card.vue'

const bars = [
  { label: 'Stability', value: 80, bg: 'var(--chart-4)', fg: 'var(--foreground)' },
  { label: 'Agility', value: 75, bg: 'color-mix(in srgb, var(--info) 32%, var(--card))', fg: 'var(--foreground)' },
  { label: 'Durability', value: 85, bg: 'var(--brand)', fg: 'var(--primary-foreground)' },
  { label: 'Speed', value: 70, bg: 'var(--chart-5)', fg: 'var(--foreground)' },
]
</script>

<template>
  <Card class="gap-5 p-5">
    <div class="flex items-center gap-3">
      <span class="grid size-12 place-items-center rounded-[var(--radius-md)] bg-muted"><BarChart3 class="size-5" /></span>
      <h3 class="flex-1 text-lg font-semibold tracking-tight">Performance Overview</h3>
      <button type="button" aria-label="More" class="grid size-12 place-items-center rounded-[var(--radius-md)] bg-muted">
        <MoreVertical class="size-5" />
      </button>
    </div>
    <div class="flex h-60 gap-3" role="img" aria-label="Performance bars: stability 80%, agility 75%, durability 85%, speed 70%">
      <div
        v-for="b in bars"
        :key="b.label"
        class="relative flex-1 overflow-hidden rounded-[var(--radius-xl)]"
        style="background-image: repeating-linear-gradient(45deg, transparent 0 5px, var(--muted) 5px 8px)"
      >
        <div
          class="absolute inset-x-0 bottom-0 flex flex-col justify-between rounded-[var(--radius-xl)] p-3"
          :style="{ height: `${b.value}%`, background: b.bg, color: b.fg }"
        >
          <span class="truncate text-xs font-medium">{{ b.label }}</span>
          <span class="rounded-[var(--radius-lg)] bg-white/30 py-2 text-center text-xl font-medium tabular-nums inset-ring-1 inset-ring-white/40"
            >{{ b.value }}%</span
          >
        </div>
      </div>
    </div>
  </Card>
</template>
