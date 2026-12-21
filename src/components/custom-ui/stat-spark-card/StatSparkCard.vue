<script setup lang="ts">
import { computed, useId } from 'vue'
import type { Component } from 'vue'
import { ArrowUpRight } from 'lucide-vue-next'
import Card from '@/components/ui/Card.vue'
import MetricValue from '@/components/ui/MetricValue.vue'

defineOptions({ name: 'StatSparkCard' })

const props = withDefaults(
  defineProps<{
    label: string
    value: number | string
    unit?: string
    symbol?: string
    prefix?: string
    decimals?: number
    /** Singkat angka besar: 2500 → 2.5K / 2,5 rb. */
    compact?: boolean | 'short' | 'long'
    locale?: string
    note?: string
    /** Titik sparkline, minimal 2. */
    points?: number[]
    icon?: Component
    /** Id unik untuk gradien SVG; otomatis kalau kosong. */
    id?: string
    /** Warna garis, default var(--chart-1). */
    color?: string
  }>(),
  {
    unit: undefined,
    symbol: undefined,
    prefix: undefined,
    decimals: undefined,
    compact: false,
    locale: undefined,
    note: undefined,
    points: () => [],
    icon: undefined,
    id: undefined,
    color: 'var(--chart-1)',
  },
)
defineSlots<{
  icon?: () => unknown
  action?: () => unknown
  label?: () => unknown
  value?: () => unknown
  note?: () => unknown
  chart?: () => unknown
}>()

const autoId = useId()
const gid = computed(() => `spark-${props.id ?? autoId}`)
const W = 160
const H = 64
const pts = computed(() => (props.points.length > 1 ? props.points : [0, 0]))
const max = computed(() => Math.max(...pts.value))
const min = computed(() => Math.min(...pts.value))
const xy = (v: number, i: number): [number, number] => [(i / (pts.value.length - 1)) * W, H - 6 - ((v - min.value) / (max.value - min.value || 1)) * (H - 14)]
const line = computed(() => {
  const p = pts.value.map(xy)
  let d = `M ${p[0]![0]} ${p[0]![1]}`
  for (let i = 1; i < p.length; i++) {
    const mx = (p[i - 1]![0] + p[i]![0]) / 2
    d += ` C ${mx} ${p[i - 1]![1]}, ${mx} ${p[i]![1]}, ${p[i]![0]} ${p[i]![1]}`
  }
  return d
})
const end = computed(() => xy(pts.value[pts.value.length - 1]!, pts.value.length - 1))
</script>

<template>
  <Card class="gap-4">
    <div class="flex items-center justify-between px-6">
      <span class="grid size-10 place-items-center rounded-full bg-muted text-muted-foreground">
        <slot name="icon"><component :is="icon" v-if="icon" class="size-4" /></slot>
      </span>
      <slot name="action">
        <span class="grid size-8 place-items-center rounded-full bg-muted text-muted-foreground"><ArrowUpRight class="size-4" /></span>
      </slot>
    </div>
    <div class="flex items-end justify-between gap-4 px-6">
      <div>
        <p class="text-sm text-muted-foreground">
          <slot name="label">{{ label }}</slot>
        </p>
        <p class="mt-2 text-[2.75rem] font-normal leading-none tracking-[-0.03em]">
          <slot name="value">
            <MetricValue
              :value="value"
              :unit="unit"
              :symbol="symbol"
              :prefix="prefix"
              :decimals="decimals"
              :compact="compact"
              :locale="locale"
              unit-style="muted"
              unit-class="text-sm"
            />
          </slot>
        </p>
        <p v-if="note || $slots.note" class="mt-2 text-xs text-muted-foreground">
          <slot name="note">{{ note }}</slot>
        </p>
      </div>
      <slot name="chart">
        <svg :viewBox="`0 0 ${W} ${H}`" class="h-16 w-40 shrink-0 overflow-visible" aria-hidden="true">
          <defs>
            <linearGradient :id="gid" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" :stop-color="color" stop-opacity="0.22" />
              <stop offset="1" :stop-color="color" stop-opacity="0" />
            </linearGradient>
          </defs>
          <path :d="`${line} L ${W} ${H} L 0 ${H} Z`" :fill="`url(#${gid})`" />
          <path :d="line" fill="none" :stroke="color" stroke-width="2.5" stroke-linecap="round" vector-effect="non-scaling-stroke" />
          <circle :cx="end[0]" :cy="end[1]" r="4" :fill="color" />
        </svg>
      </slot>
    </div>
  </Card>
</template>
