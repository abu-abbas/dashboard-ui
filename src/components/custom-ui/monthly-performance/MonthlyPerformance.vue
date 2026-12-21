<script setup lang="ts">
import { computed } from 'vue'
import { Calendar, ChevronDown, MoreVertical, TrendingDown, TrendingUp } from 'lucide-vue-next'
import Badge from '@/components/ui/Badge.vue'
import Button from '@/components/ui/Button.vue'
import Card from '@/components/ui/Card.vue'
import MetricValue from '@/components/ui/MetricValue.vue'
import SegmentedTabs from '@/components/ui/SegmentedTabs.vue'
import type { PerformanceSeries } from './types'

defineOptions({ name: 'MonthlyPerformance' })

const props = withDefaults(
  defineProps<{
    title?: string
    /** Label sumbu X, mis. nama bulan. */
    labels?: string[]
    series?: PerformanceSeries[]
    /** Baris kedua di samping angka, mis. "November 2026 · all departments". */
    period?: string
    /** Teks tombol rentang tanggal. Kosongkan untuk menyembunyikan. */
    rangeLabel?: string
    /** Nilai yang setara tinggi penuh bar. */
    max?: number
    locale?: string
  }>(),
  {
    title: 'Monthly Performance',
    labels: () => ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    series: () => [],
    period: undefined,
    rangeLabel: undefined,
    max: 100,
    locale: undefined,
  },
)
const metric = defineModel<string>('metric')
/** Indeks bar yang disorot (hover). */
const active = defineModel<number>('active', { default: 0 })
const emit = defineEmits<{ range: []; more: [] }>()
defineSlots<{
  title?: () => unknown
  actions?: () => unknown
  headline?: (p: { series: PerformanceSeries }) => unknown
  range?: () => unknown
}>()

const cur = computed<PerformanceSeries>(
  () => props.series.find((s) => s.key === metric.value) ?? props.series[0] ?? { key: '', label: '', values: [], headline: '' },
)
const tabs = computed(() => props.series.map((s) => ({ value: s.key, label: s.label })))
const currentKey = computed({ get: () => cur.value.key, set: (v: string) => (metric.value = v) })
const h = (v: number | undefined): number => Math.min(100, Math.max(0, ((v ?? 0) / (props.max || 1)) * 100)) * 0.88
</script>

<template>
  <Card>
    <div class="flex flex-wrap items-center justify-between gap-3 px-6">
      <h3 class="text-base font-semibold">
        <slot name="title">{{ title }}</slot>
      </h3>
      <div class="flex items-center gap-2">
        <slot name="actions">
          <SegmentedTabs v-if="tabs.length > 1" v-model="currentKey" :options="tabs" solid />
          <Button variant="ghost" size="icon-sm" aria-label="More" @click="emit('more')"><MoreVertical /></Button>
        </slot>
      </div>
    </div>
    <div class="flex flex-wrap items-center justify-between gap-3 px-6">
      <div class="flex flex-wrap items-center gap-4">
        <slot name="headline" :series="cur">
          <MetricValue
            :value="cur.headline"
            :unit="cur.unit"
            :symbol="cur.symbol"
            :prefix="cur.prefix"
            :decimals="cur.decimals"
            :locale="locale"
            class="text-[3.25rem] font-light leading-none tracking-[-0.04em]"
          />
          <div v-if="cur.caption || period" class="text-xs text-muted-foreground">
            <p v-if="cur.caption" class="text-sm">{{ cur.caption }}</p>
            <p v-if="period">{{ period }}</p>
          </div>
          <Badge v-if="cur.delta" :variant="cur.deltaTone ?? 'success'"
            ><TrendingDown v-if="cur.deltaTone === 'destructive'" /><TrendingUp v-else />{{ cur.delta }}</Badge
          >
        </slot>
      </div>
      <slot name="range">
        <Button v-if="rangeLabel" variant="secondary" size="sm" @click="emit('range')"><Calendar /> {{ rangeLabel }} <ChevronDown /></Button>
      </slot>
    </div>
    <div class="px-6">
      <div class="flex h-64 items-end gap-2" role="img" :aria-label="`${cur.label || title} by month`">
        <div v-for="(m, i) in labels" :key="m" class="relative h-full flex-1 cursor-pointer" @mouseenter="active = i">
          <div
            class="absolute inset-x-0 top-0 h-[88%] rounded-[var(--radius-lg)] opacity-70"
            style="background-image: repeating-linear-gradient(45deg, transparent 0 3px, var(--muted) 3px 5px)"
          />
          <div class="absolute inset-x-0 bottom-0 flex flex-col gap-1" :style="{ height: `${h(cur.values[i])}%` }">
            <template v-if="i === active">
              <div class="flex-[0.9] rounded-[var(--radius-lg)] bg-gradient-to-b from-brand to-chart-3" />
              <div class="flex-[1.2] rounded-[var(--radius-lg)] bg-gradient-to-b from-foreground/80 to-foreground" />
            </template>
            <div v-else class="relative flex-1 rounded-[var(--radius-lg)] bg-gradient-to-b from-chart-3 to-chart-3/30">
              <i class="absolute inset-x-[30%] top-2 h-0.5 rounded-full bg-card" />
            </div>
          </div>
        </div>
      </div>
      <div class="mt-3 flex gap-2 text-sm text-muted-foreground">
        <span v-for="(m, i) in labels" :key="m" class="flex-1 text-center" :class="i === active && 'font-semibold text-foreground'">{{ m }}</span>
      </div>
    </div>
  </Card>
</template>
