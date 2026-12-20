<script setup lang="ts">
import { computed } from 'vue'
import { ArrowUpRight } from 'lucide-vue-next'
import type { Component } from 'vue'
import Card from '@/components/ui/Card.vue'

const props = defineProps<{ label: string; value: string; note: string; points: number[]; icon: Component; id: string }>()
const W = 160
const H = 64
const max = computed(() => Math.max(...props.points))
const min = computed(() => Math.min(...props.points))
const xy = (v: number, i: number): [number, number] => [
  (i / (props.points.length - 1)) * W,
  H - 6 - ((v - min.value) / (max.value - min.value || 1)) * (H - 14),
]
const line = computed(() => {
  const p = props.points.map(xy)
  let d = `M ${p[0]![0]} ${p[0]![1]}`
  for (let i = 1; i < p.length; i++) {
    const mx = (p[i - 1]![0] + p[i]![0]) / 2
    d += ` C ${mx} ${p[i - 1]![1]}, ${mx} ${p[i]![1]}, ${p[i]![0]} ${p[i]![1]}`
  }
  return d
})
const end = computed(() => xy(props.points[props.points.length - 1]!, props.points.length - 1))
</script>

<template>
  <Card class="gap-4">
    <div class="flex items-center justify-between px-6">
      <span class="grid size-10 place-items-center rounded-full bg-muted text-muted-foreground"><component :is="icon" class="size-4" /></span>
      <span class="grid size-8 place-items-center rounded-full bg-muted text-muted-foreground"><ArrowUpRight class="size-4" /></span>
    </div>
    <div class="flex items-end justify-between gap-4 px-6">
      <div>
        <p class="text-sm text-muted-foreground">{{ label }}</p>
        <p class="mt-2 text-[2.75rem] font-normal leading-none tracking-[-0.03em] tabular-nums">{{ value }}</p>
        <p class="mt-2 text-xs text-muted-foreground">{{ note }}</p>
      </div>
      <svg :viewBox="`0 0 ${W} ${H}`" class="h-16 w-40 shrink-0 overflow-visible" aria-hidden="true">
        <defs>
          <linearGradient :id="`spark-${id}`" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="var(--chart-1)" stop-opacity="0.22" />
            <stop offset="1" stop-color="var(--chart-1)" stop-opacity="0" />
          </linearGradient>
        </defs>
        <path :d="`${line} L ${W} ${H} L 0 ${H} Z`" :fill="`url(#spark-${id})`" />
        <path :d="line" fill="none" stroke="var(--chart-1)" stroke-width="2.5" stroke-linecap="round" vector-effect="non-scaling-stroke" />
        <circle :cx="end[0]" :cy="end[1]" r="4" fill="var(--chart-1)" />
      </svg>
    </div>
  </Card>
</template>
