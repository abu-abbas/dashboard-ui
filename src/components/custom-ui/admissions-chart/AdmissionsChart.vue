<script setup lang="ts">
import { computed, ref } from 'vue'
import Card from '@/components/ui/Card.vue'
import SegmentedTabs from '@/components/ui/SegmentedTabs.vue'

type Range = 'week' | 'month' | 'year'
const range = ref<Range>('month')
const ranges: { value: Range; label: string }[] = [
  { value: 'week', label: 'Week' },
  { value: 'month', label: 'Month' },
  { value: 'year', label: 'Year' },
]

const labels = ['Nov 1', 'Nov 4', 'Nov 7', 'Nov 10', 'Nov 13', 'Nov 16', 'Nov 19', 'Nov 22', 'Nov 25', 'Nov 28', 'Nov 30']
const admitted = [52, 70, 48, 86, 97, 66, 74, 40, 108, 58, 62]
const discharged = [40, 62, 44, 70, 78, 52, 60, 34, 72, 50, 56]
const flagged: Record<number, 'a' | 'd'> = { 0: 'd', 3: 'a', 10: 'd' }
const MAX = 140
const TARGET = 100
const active = ref(4)
const total = computed(() => admitted.reduce((a, b) => a + b, 0) * 6)

interface Seg {
  top: number
  h: number
}
const pct = (v: number): number => (Math.min(Math.max(v, 0), MAX) / MAX) * 100
function segs(v: number): Seg[] {
  return [
    { top: 100 - pct(v + 26), h: pct(v + 26) - pct(v + 2) },
    { top: 100 - pct(v - 6), h: pct(v - 6) - pct(v - 40) },
  ]
}
const stem = (v: number): { top: number; h: number } => ({ top: 100 - pct(v - 46), h: pct(v - 46) })
const colour = (i: number, col: 'a' | 'd'): string => {
  if (i === active.value) return col === 'a' ? 'bg-foreground' : 'bg-primary'
  return flagged[i] === col ? 'bg-primary' : 'bg-muted-foreground/20'
}
const dot = (i: number, col: 'a' | 'd'): string =>
  i === active.value ? (col === 'a' ? 'bg-foreground' : 'bg-primary') : flagged[i] === col ? 'bg-primary' : 'bg-muted-foreground/25'
</script>

<template>
  <Card>
    <div class="flex flex-wrap items-start justify-between gap-3 px-6">
      <div>
        <h3 class="text-base font-semibold">Patient Admissions</h3>
        <p class="mt-3 flex items-baseline gap-2">
          <span class="text-[2.75rem] leading-none tracking-[-0.03em] tabular-nums">{{ total }}</span><span class="text-xs text-muted-foreground"
            >admissions in November</span
          >
        </p>
      </div>
      <div class="flex flex-col items-end gap-3">
        <SegmentedTabs v-model="range" :options="ranges" solid />
        <div class="flex gap-4 text-xs text-muted-foreground">
          <span class="flex items-center gap-1.5"><i class="size-2 rounded-full bg-primary" />Admitted</span
          ><span class="flex items-center gap-1.5"><i class="size-2 rounded-full bg-foreground" />Discharged</span>
        </div>
      </div>
    </div>
    <div class="px-6">
      <div class="relative h-72" role="img" aria-label="Range chart of daily admissions and discharges">
        <div class="pointer-events-none absolute inset-x-0 border-t border-dashed border-muted-foreground/40" :style="{ top: `${100 - pct(TARGET)}%` }" />
        <div class="absolute inset-0 flex justify-between">
          <div v-for="(l, i) in labels" :key="l" class="relative flex w-12 cursor-pointer justify-center gap-3" @mouseenter="active = i">
            <div
              v-if="i === active"
              class="absolute -top-2 z-10 -translate-y-full whitespace-nowrap rounded-[var(--radius-pill)] bg-panel px-4 py-1.5 text-sm font-medium text-panel-foreground shadow-[var(--shadow-float)]"
              :style="{ top: `${100 - pct(admitted[i]! + 26)}%` }"
            >
              {{ admitted[i] }} admitted
            </div>
            <div v-for="col in ['a', 'd'] as const" :key="col" class="relative h-full w-3.5" :style="col === 'd' ? { marginTop: '6%' } : undefined">
              <i
                v-for="(s, k) in segs(col === 'a' ? admitted[i]! : discharged[i]!)"
                :key="k"
                class="absolute left-0 w-full rounded-full transition-colors"
                :class="colour(i, col)"
                :style="{ top: `${s.top}%`, height: `${s.h}%` }"
              />
              <i
                class="absolute left-1/2 w-px -translate-x-1/2 bg-gradient-to-b from-current to-transparent opacity-50"
                :class="dot(i, col).replace('bg-', 'text-')"
                :style="{ top: `${stem(col === 'a' ? admitted[i]! : discharged[i]!).top}%`, height: `${stem(col === 'a' ? admitted[i]! : discharged[i]!).h}%` }"
              />
              <i
                class="absolute left-1/2 size-3.5 -translate-x-1/2 rounded-full"
                :class="dot(i, col)"
                :style="{ top: `${stem(col === 'a' ? admitted[i]! : discharged[i]!).top}%` }"
              />
            </div>
          </div>
        </div>
      </div>
      <div class="mt-3 flex justify-between text-sm text-muted-foreground">
        <span v-for="(l, i) in labels" :key="l" class="w-12 text-center" :class="i === active && 'font-semibold text-foreground'">{{ l }}</span>
      </div>
    </div>
  </Card>
</template>
