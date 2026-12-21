<script setup lang="ts">
import { computed } from 'vue'
import { MoreVertical } from 'lucide-vue-next'
import Badge from '@/components/ui/Badge.vue'
import Button from '@/components/ui/Button.vue'
import Card from '@/components/ui/Card.vue'
import MetricValue from '@/components/ui/MetricValue.vue'
import SegmentedTabs from '@/components/ui/SegmentedTabs.vue'
import { ecgPath } from '@/lib/ecg'
import { toneDot, type MetricItem } from '@/lib/widget-types'
import type { EcgAnnotation, EcgLead } from './types'

defineOptions({ name: 'EcgAnalysis' })

const props = withDefaults(
  defineProps<{
    title?: string
    /** Badge di samping judul, mis. nama pasien dan nomor rekaman. */
    subtitle?: string
    /** Angka utama (detak jantung). */
    value: number | string
    unit?: string
    /** Teks kecil di samping angka, mis. waktu rekaman. */
    note?: string
    leads?: EcgLead[]
    /** Badge status di atas trace. */
    badges?: string[]
    /** Tampilkan badge "AI scan live" dengan titik oranye. */
    liveLabel?: string
    beats?: number
    annotations?: EcgAnnotation[]
    /** Pita sorotan di trace, dalam persen [mulai, lebar]. */
    highlight?: [number, number]
    /** Label pil yang mengikuti garis scan. Kosongkan untuk menyembunyikan. */
    scanLabel?: string
    metrics?: MetricItem[]
  }>(),
  {
    title: 'ECG Analysis',
    subtitle: undefined,
    unit: undefined,
    note: undefined,
    leads: () => [
      { value: 'I', label: 'Lead I' },
      { value: 'II', label: 'Lead II' },
      { value: 'V1', label: 'V1' },
      { value: 'V5', label: 'V5' },
    ],
    badges: () => [],
    liveLabel: undefined,
    beats: 7,
    annotations: () => [],
    highlight: undefined,
    scanLabel: undefined,
    metrics: () => [],
  },
)
const lead = defineModel<string>('lead', { default: 'II' })
/** Posisi garis scan, 0..1. */
const scan = defineModel<number>('scan', { default: 0.8 })
const emit = defineEmits<{ more: [] }>()
defineSlots<{
  title?: () => unknown
  actions?: () => unknown
  value?: () => unknown
  badges?: () => unknown
  overlay?: () => unknown
  metric?: (p: { metric: MetricItem; index: number }) => unknown
}>()

const path = computed(() => ecgPath(Math.max(1, props.beats), 1000, 120, 78))
function onMove(e: MouseEvent): void {
  const r = (e.currentTarget as HTMLElement).getBoundingClientRect()
  if (r.width === 0) return
  scan.value = Math.min(0.97, Math.max(0.05, (e.clientX - r.left) / r.width))
}
const leadLabel = computed(() => props.leads.find((l) => l.value === lead.value)?.label ?? lead.value)
const annDot = { success: 'bg-success', warning: 'bg-warning', brand: 'bg-brand', destructive: 'bg-destructive', foreground: 'bg-foreground' } as const
const grid = 'color-mix(in srgb, var(--primary) 9%, transparent)'
</script>

<template>
  <Card>
    <div class="flex flex-wrap items-center justify-between gap-3 px-6">
      <div class="flex flex-wrap items-center gap-3">
        <h3 class="text-base font-semibold">
          <slot name="title">{{ title }}</slot>
        </h3>
        <Badge v-if="subtitle" variant="secondary" class="text-muted-foreground">{{ subtitle }}</Badge>
      </div>
      <div class="flex items-center gap-2">
        <slot name="actions">
          <SegmentedTabs v-if="leads.length" v-model="lead" :options="leads" solid />
          <Button variant="ghost" size="icon-sm" aria-label="More" @click="emit('more')"><MoreVertical /></Button>
        </slot>
      </div>
    </div>
    <div class="flex flex-wrap items-end justify-between gap-3 px-6">
      <p class="flex items-baseline gap-3">
        <slot name="value">
          <MetricValue :value="value" class="text-[3.5rem] font-light leading-none tracking-[-0.04em]" />
          <span class="text-xs text-muted-foreground">{{ [unit, note].filter(Boolean).join(' · ') }}</span>
        </slot>
      </p>
      <div class="flex flex-wrap gap-2">
        <slot name="badges">
          <Badge v-if="liveLabel" variant="accent"><i class="size-2 rounded-full bg-brand" />{{ liveLabel }}</Badge>
          <Badge v-for="b in badges" :key="b" variant="secondary" class="text-muted-foreground">{{ b }}</Badge>
        </slot>
      </div>
    </div>
    <div class="px-6">
      <div
        class="relative h-64 cursor-crosshair overflow-hidden rounded-[var(--radius-lg)] bg-accent/50"
        :style="{
          backgroundImage: `linear-gradient(${grid} 1px, transparent 1px), linear-gradient(90deg, ${grid} 1px, transparent 1px)`,
          backgroundSize: '24px 24px',
        }"
        role="img"
        :aria-label="`ECG trace, ${leadLabel}`"
        @mousemove="onMove"
      >
        <svg viewBox="0 0 1000 240" preserveAspectRatio="none" class="absolute inset-0 size-full">
          <defs>
            <clipPath id="ecg-before"><rect x="0" y="0" :width="scan * 1000" height="240" /></clipPath>
            <clipPath id="ecg-after"><rect :x="scan * 1000" y="0" :width="1000 - scan * 1000" height="240" /></clipPath>
          </defs>
          <rect v-if="highlight" :x="highlight[0] * 10" y="0" :width="highlight[1] * 10" height="240" fill="var(--primary)" opacity="0.12" />
          <path
            :d="path"
            fill="none"
            stroke="var(--muted-foreground)"
            stroke-opacity="0.4"
            stroke-width="2"
            vector-effect="non-scaling-stroke"
            clip-path="url(#ecg-after)"
          />
          <path
            :d="path"
            fill="none"
            stroke="var(--chart-1)"
            stroke-width="2.5"
            stroke-linejoin="round"
            vector-effect="non-scaling-stroke"
            clip-path="url(#ecg-before)"
          />
        </svg>
        <div class="pointer-events-none absolute inset-y-0 w-0.5 bg-brand" :style="{ left: `${scan * 100}%` }">
          <i class="absolute top-1/2 size-4 -translate-x-[7px] -translate-y-1/2 rounded-full bg-card inset-ring-2 inset-ring-primary" />
        </div>
        <span
          v-for="a in annotations"
          :key="a.label"
          class="pointer-events-none absolute flex items-center gap-1.5 rounded-[var(--radius-pill)] px-3 py-1 text-xs font-medium"
          :class="a.variant === 'panel' ? 'bg-panel py-1.5 text-panel-foreground' : 'bg-card shadow-[var(--shadow-sm)]'"
          :style="{ left: `${a.x}%`, ...(a.bottom !== undefined ? { bottom: `${a.bottom}%` } : { top: `${a.y ?? 0}%` }) }"
          ><i class="size-2 rounded-full" :class="annDot[a.tone ?? 'foreground']" />{{ a.label
          }}<span v-if="a.detail" :class="a.variant === 'panel' ? 'text-panel-muted' : 'text-muted-foreground'">{{ a.detail }}</span></span
        >
        <span
          v-if="scanLabel"
          class="pointer-events-none absolute bottom-[8%] rounded-[var(--radius-pill)] bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground"
          :style="{ left: `${Math.min(scan * 100 + 1, 82)}%` }"
          >{{ scanLabel }}</span
        >
        <slot name="overlay" />
      </div>
    </div>
    <div v-if="metrics.length" class="@container px-6">
      <div class="grid grid-cols-2 gap-3 @xl:grid-cols-3 @4xl:grid-cols-5">
        <div v-for="(m, i) in metrics" :key="m.label" class="rounded-[var(--radius-lg)] bg-muted/70 p-4">
          <slot name="metric" :metric="m" :index="i">
            <div class="flex items-start justify-between gap-2">
              <p class="text-sm text-muted-foreground">{{ m.label }}</p>
              <span v-if="m.status" class="flex items-center gap-1.5 text-xs text-muted-foreground"
                ><i class="size-2 rounded-full" :class="toneDot[m.tone ?? 'muted']" />{{ m.status }}</span
              >
            </div>
            <p class="mt-3">
              <MetricValue
                :value="m.value"
                :unit="m.unit"
                :symbol="m.symbol"
                :prefix="m.prefix"
                :decimals="m.decimals"
                :compact="m.compact"
                :signed="m.signed"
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
