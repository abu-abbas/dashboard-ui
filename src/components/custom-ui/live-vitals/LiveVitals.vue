<script setup lang="ts">
import { computed } from 'vue'
import Badge from '@/components/ui/Badge.vue'
import Card from '@/components/ui/Card.vue'
import MetricValue from '@/components/ui/MetricValue.vue'
import { ecgPath } from '@/lib/ecg'
import type { MetricItem } from '@/lib/widget-types'

defineOptions({ name: 'LiveVitals' })

const props = withDefaults(
  defineProps<{
    title?: string
    /** Detak jantung utama. */
    value: number | string
    unit?: string
    /** Teks di samping angka, mis. "normal 60–100". */
    note?: string
    /** Tampilkan badge Live. */
    live?: boolean
    liveLabel?: string
    /** Badge kedua, mis. nama unit. */
    tag?: string
    /** Jumlah detak di trace. */
    beats?: number
    /** Tile vital di bawah trace. */
    items?: MetricItem[]
  }>(),
  { title: 'Live Vitals', unit: 'bpm', note: undefined, live: true, liveLabel: 'Live', tag: undefined, beats: 4, items: () => [] },
)
defineSlots<{
  title?: () => unknown
  badges?: () => unknown
  value?: () => unknown
  chart?: () => unknown
  item?: (p: { item: MetricItem; index: number }) => unknown
}>()
const path = computed(() => ecgPath(Math.max(1, props.beats), 1000, 50, 44))
</script>

<template>
  <Card>
    <div class="flex items-center justify-between px-6">
      <h3 class="text-base font-semibold">
        <slot name="title">{{ title }}</slot>
      </h3>
      <div class="flex gap-2">
        <slot name="badges">
          <Badge v-if="live" variant="accent"><i class="size-2 rounded-full bg-brand" />{{ liveLabel }}</Badge>
          <Badge v-if="tag" variant="secondary" class="text-muted-foreground">{{ tag }}</Badge>
        </slot>
      </div>
    </div>
    <div class="px-6">
      <p class="flex items-baseline gap-3">
        <slot name="value">
          <MetricValue :value="value" class="text-[5rem] font-light leading-none tracking-[-0.04em]" />
          <span class="text-sm text-muted-foreground">{{ [unit, note].filter(Boolean).join(' · ') }}</span>
        </slot>
      </p>
      <slot name="chart">
        <svg viewBox="0 0 1000 100" preserveAspectRatio="none" class="mt-2 h-24 w-full" role="img" aria-label="Live heart rate trace">
          <defs>
            <linearGradient id="vitals-fade" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0" stop-color="var(--chart-1)" stop-opacity="0" />
              <stop offset="0.5" stop-color="var(--chart-1)" />
              <stop offset="1" stop-color="var(--chart-1)" stop-opacity="0" />
            </linearGradient>
          </defs>
          <path :d="path" fill="none" stroke="url(#vitals-fade)" stroke-width="2.5" stroke-linejoin="round" vector-effect="non-scaling-stroke" />
        </svg>
      </slot>
    </div>
    <div v-if="items.length" class="@container px-6">
      <div class="grid grid-cols-2 gap-3 @2xl:grid-cols-4">
        <div v-for="(v, i) in items" :key="v.label" class="rounded-[var(--radius-lg)] bg-muted/70 p-4">
          <slot name="item" :item="v" :index="i">
            <p class="text-sm text-muted-foreground">{{ v.label }}</p>
            <p class="mt-3">
              <MetricValue
                :value="v.value"
                :unit="v.unit"
                :symbol="v.symbol"
                :prefix="v.prefix"
                :decimals="v.decimals"
                :compact="v.compact"
                :signed="v.signed"
                unit-style="muted"
                class="text-2xl tracking-[-0.02em]"
              />
            </p>
          </slot>
        </div>
      </div>
    </div>
  </Card>
</template>
