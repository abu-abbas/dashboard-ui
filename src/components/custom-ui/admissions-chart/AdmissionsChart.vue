<script setup lang="ts">
import { computed } from 'vue'
import Card from '@/components/ui/Card.vue'
import MetricValue from '@/components/ui/MetricValue.vue'
import SegmentedTabs from '@/components/ui/SegmentedTabs.vue'
import { formatValue } from '@/lib/format'
import type { RangeOption, RangeSeries } from './types'

defineOptions({ name: 'AdmissionsChart' })

const props = withDefaults(
  defineProps<{
    title?: string
    /** Label sumbu X, satu per grup. */
    labels?: string[]
    /** Dua seri: pertama oranye (brand), kedua tinta. */
    series?: [RangeSeries, RangeSeries] | RangeSeries[]
    /** Angka besar di atas chart. Default jumlah seri pertama. */
    total?: number | string
    /** Teks di samping angka total. */
    totalCaption?: string
    unit?: string
    locale?: string
    /** Nilai tertinggi sumbu Y. */
    max?: number
    /** Garis putus-putus target. Kosongkan untuk menyembunyikan. */
    target?: number
    /** Grup yang disorot oranye walau tidak aktif: indeks grup -> indeks seri (0/1). */
    flagged?: Record<number, 0 | 1>
    ranges?: RangeOption[]
    /** Akhiran tooltip, default label seri pertama huruf kecil ("97 admitted"). */
    tooltipSuffix?: string
  }>(),
  {
    title: 'Patient Admissions',
    labels: () => [],
    series: () => [],
    total: undefined,
    totalCaption: undefined,
    unit: undefined,
    locale: undefined,
    max: 140,
    target: undefined,
    flagged: () => ({}),
    ranges: () => [
      { value: 'week', label: 'Week' },
      { value: 'month', label: 'Month' },
      { value: 'year', label: 'Year' },
    ],
    tooltipSuffix: undefined,
  },
)
const range = defineModel<string>('range', { default: 'month' })
const active = defineModel<number>('active', { default: 0 })
defineSlots<{
  title?: () => unknown
  total?: () => unknown
  legend?: () => unknown
  actions?: () => unknown
  tooltip?: (p: { index: number; label: string; value: number }) => unknown
}>()

const a = computed(() => props.series[0]?.values ?? [])
const d = computed(() => props.series[1]?.values ?? [])
const totalValue = computed(() => props.total ?? a.value.reduce((x, y) => x + y, 0))
const suffix = computed(() => props.tooltipSuffix ?? props.series[0]?.label.toLowerCase() ?? '')

interface Seg {
  top: number
  h: number
}
const pct = (v: number): number => (Math.min(Math.max(v, 0), props.max) / (props.max || 1)) * 100
function segs(v: number): Seg[] {
  return [
    { top: 100 - pct(v + 26), h: pct(v + 26) - pct(v + 2) },
    { top: 100 - pct(v - 6), h: pct(v - 6) - pct(v - 40) },
  ]
}
const stem = (v: number): { top: number; h: number } => ({ top: 100 - pct(v - 46), h: pct(v - 46) })
const val = (i: number, col: 0 | 1): number => (col === 0 ? a.value[i] : d.value[i]) ?? 0
const colour = (i: number, col: 0 | 1): string => {
  if (i === active.value) return col === 0 ? 'bg-brand' : 'bg-foreground'
  return props.flagged[i] === col ? 'bg-brand' : 'bg-muted-foreground/20'
}
const dot = (i: number, col: 0 | 1): string =>
  i === active.value ? (col === 0 ? 'bg-brand' : 'bg-foreground') : props.flagged[i] === col ? 'bg-brand' : 'bg-muted-foreground/25'
const cols = computed<(0 | 1)[]>(() => (props.series.length > 1 ? [0, 1] : [0]))
</script>

<template>
  <Card>
    <div class="flex flex-wrap items-start justify-between gap-3 px-6">
      <div>
        <h3 class="text-base font-semibold">
          <slot name="title">{{ title }}</slot>
        </h3>
        <p class="mt-3 flex items-baseline gap-2">
          <slot name="total">
            <MetricValue :value="totalValue" :unit="unit" :locale="locale" class="text-[2.75rem] leading-none tracking-[-0.03em]" />
            <span v-if="totalCaption" class="text-xs text-muted-foreground">{{ totalCaption }}</span>
          </slot>
        </p>
      </div>
      <div class="flex flex-col items-end gap-3">
        <slot name="actions"><SegmentedTabs v-if="ranges.length" v-model="range" :options="ranges" solid /></slot>
        <div class="flex gap-4 text-xs text-muted-foreground">
          <slot name="legend">
            <span v-if="series[0]" class="flex items-center gap-1.5"><i class="size-2 rounded-full bg-brand" />{{ series[0].label }}</span>
            <span v-if="series[1]" class="flex items-center gap-1.5"><i class="size-2 rounded-full bg-foreground" />{{ series[1].label }}</span>
          </slot>
        </div>
      </div>
    </div>
    <div class="px-6">
      <div class="relative h-72" role="img" :aria-label="`Range chart: ${series.map((s) => s.label).join(' and ')}`">
        <div
          v-if="target !== undefined"
          class="pointer-events-none absolute inset-x-0 border-t border-dashed border-muted-foreground/40"
          :style="{ top: `${100 - pct(target)}%` }"
        />
        <div class="absolute inset-0 flex justify-between">
          <div v-for="(l, i) in labels" :key="l" class="relative flex w-12 cursor-pointer justify-center gap-3" @mouseenter="active = i">
            <div
              v-if="i === active"
              class="absolute -top-2 z-10 -translate-y-full whitespace-nowrap rounded-[var(--radius-pill)] bg-panel px-4 py-1.5 text-sm font-medium text-panel-foreground shadow-[var(--shadow-float)]"
              :style="{ top: `${100 - pct(val(i, 0) + 26)}%` }"
            >
              <slot name="tooltip" :index="i" :label="l" :value="val(i, 0)">{{ formatValue(val(i, 0), { locale }) }} {{ suffix }}</slot>
            </div>
            <div v-for="col in cols" :key="col" class="relative h-full w-3.5" :style="col === 1 ? { marginTop: '6%' } : undefined">
              <i
                v-for="(s, k) in segs(val(i, col))"
                :key="k"
                class="absolute left-0 w-full rounded-full transition-colors"
                :class="colour(i, col)"
                :style="{ top: `${s.top}%`, height: `${s.h}%` }"
              />
              <i
                class="absolute left-1/2 w-px -translate-x-1/2 bg-gradient-to-b from-current to-transparent opacity-50"
                :class="dot(i, col).replace('bg-', 'text-')"
                :style="{ top: `${stem(val(i, col)).top}%`, height: `${stem(val(i, col)).h}%` }"
              />
              <i class="absolute left-1/2 size-3.5 -translate-x-1/2 rounded-full" :class="dot(i, col)" :style="{ top: `${stem(val(i, col)).top}%` }" />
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
