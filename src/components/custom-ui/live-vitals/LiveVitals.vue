<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, useId, watch } from 'vue'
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
    /** Hentikan gerak trace. Trace juga diam bila `live` false atau pengguna memilih reduced motion. */
    paused?: boolean
    /** Kecepatan trace dalam detak per menit. Default: `value` bila berupa angka, selain itu 72. */
    bpm?: number
  }>(),
  {
    title: 'Live Vitals',
    unit: 'bpm',
    note: undefined,
    live: true,
    liveLabel: 'Live',
    tag: undefined,
    beats: 4,
    items: () => [],
    paused: false,
    bpm: undefined,
  },
)
defineSlots<{
  title?: () => unknown
  badges?: () => unknown
  value?: () => unknown
  chart?: () => unknown
  item?: (p: { item: MetricItem; index: number }) => unknown
}>()
const uid = useId()
const beatCount = computed(() => Math.max(1, Math.round(props.beats)))
// Dua salinan trace (lebar 2000) supaya geseran 0..1000 menyambung tanpa celah.
const path = computed(() => ecgPath(beatCount.value * 2, 2000, 50, 44))
const rate = computed(() => {
  const b = props.bpm ?? (typeof props.value === 'number' ? props.value : Number.parseFloat(String(props.value)))
  return Number.isFinite(b) && b > 0 ? b : 72
})

const reducedMotion = ref(false)
const running = computed(() => props.live && !props.paused && !reducedMotion.value)
const traceRef = ref<SVGGElement>()
let raf = 0
let last = 0
let offset = 0

// Satu detak selebar 1000/beats unit, dan lewat sekali tiap 60/bpm detik.
function frame(t: number) {
  if (last) offset = (offset + ((t - last) / 1000) * (1000 / beatCount.value) * (rate.value / 60)) % 1000
  last = t
  traceRef.value?.setAttribute('transform', `translate(${(-offset).toFixed(2)} 0)`)
  raf = requestAnimationFrame(frame)
}
function start() {
  if (raf || typeof requestAnimationFrame !== 'function') return
  last = 0
  raf = requestAnimationFrame(frame)
}
function stop() {
  if (raf) cancelAnimationFrame(raf)
  raf = 0
}

let unwatchMotion: (() => void) | undefined
onMounted(() => {
  const mq = typeof window.matchMedia === 'function' ? window.matchMedia('(prefers-reduced-motion: reduce)') : undefined
  if (mq) {
    reducedMotion.value = mq.matches
    const onChange = (e: MediaQueryListEvent) => (reducedMotion.value = e.matches)
    mq.addEventListener?.('change', onChange)
    unwatchMotion = () => mq.removeEventListener?.('change', onChange)
  }
  if (running.value) start()
})
watch(running, (r) => (r ? start() : stop()))
onBeforeUnmount(() => {
  stop()
  unwatchMotion?.()
})
</script>

<template>
  <Card>
    <div class="flex items-center justify-between px-6">
      <h3 class="text-base font-semibold">
        <slot name="title">{{ title }}</slot>
      </h3>
      <div class="flex gap-2">
        <slot name="badges">
          <Badge v-if="live" variant="accent"><i class="size-2 rounded-full bg-brand" :class="running && 'animate-pulse'" />{{ liveLabel }}</Badge>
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
        <svg
          viewBox="0 0 1000 100"
          preserveAspectRatio="none"
          class="mt-2 h-24 w-full"
          role="img"
          aria-label="Live heart rate trace"
          :data-state="running ? 'running' : 'paused'"
        >
          <defs>
            <linearGradient :id="`${uid}-fade`" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0" stop-color="#fff" stop-opacity="0" />
              <stop offset="0.5" stop-color="#fff" />
              <stop offset="1" stop-color="#fff" stop-opacity="0" />
            </linearGradient>
            <mask :id="`${uid}-mask`" maskUnits="userSpaceOnUse" x="0" y="0" width="1000" height="100">
              <rect width="1000" height="100" :fill="`url(#${uid}-fade)`" />
            </mask>
          </defs>
          <g :mask="`url(#${uid}-mask)`">
            <g ref="traceRef">
              <path :d="path" fill="none" stroke="var(--chart-1)" stroke-width="2.5" stroke-linejoin="round" vector-effect="non-scaling-stroke" />
            </g>
          </g>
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
