<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, useId, watch } from 'vue'
import Badge from '@/components/ui/Badge.vue'
import Card from '@/components/ui/Card.vue'
import MetricValue from '@/components/ui/MetricValue.vue'
import { Heart } from 'lucide-vue-next'
import { ECG_R_PEAK, ecgPath, ecgY } from '@/lib/ecg'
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
const emit = defineEmits<{
  /** Tiap kali kursor sweep melewati puncak detak (R-peak). */
  beat: []
}>()

const uid = useId()
const W = 1000
const BASE = 50
const AMP = 44
/** Lebar celah di depan kursor yang menghapus garis lama. */
const GAP = 48
const beatCount = computed(() => Math.max(1, Math.round(props.beats)))
const path = computed(() => ecgPath(beatCount.value, W, BASE, AMP))
const rate = computed(() => {
  const b = props.bpm ?? (typeof props.value === 'number' ? props.value : Number.parseFloat(String(props.value)))
  return Number.isFinite(b) && b > 0 ? b : 72
})

const reducedMotion = ref(false)
const running = computed(() => props.live && !props.paused && !reducedMotion.value)
const newClip = ref<SVGRectElement>()
const oldClip = ref<SVGRectElement>()
const head = ref<HTMLElement>()
const heart = ref<HTMLElement>()
let raf = 0
let last = 0
let cursor = 0

function pulse(el: HTMLElement | undefined, frames: Parameters<HTMLElement['animate']>[0], duration: number) {
  if (el && typeof el.animate === 'function') el.animate(frames, { duration, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' })
}

// Sweep seperti monitor pasien: kursor menggambar dari kiri ke kanan, celah di depannya menghapus garis lama.
// Satu detak selebar W/beats unit dan lewat sekali tiap 60/bpm detik.
function draw() {
  newClip.value?.setAttribute('width', cursor.toFixed(2))
  const oldX = Math.min(W, cursor + GAP)
  oldClip.value?.setAttribute('x', oldX.toFixed(2))
  oldClip.value?.setAttribute('width', (W - oldX).toFixed(2))
  if (head.value) {
    head.value.style.left = `${(cursor / W) * 100}%`
    head.value.style.top = `${ecgY(cursor, beatCount.value, W, BASE, AMP)}%`
  }
}
function frame(t: number) {
  if (last) {
    const bw = W / beatCount.value
    const prev = cursor
    cursor += ((t - last) / 1000) * bw * (rate.value / 60)
    // Detak terjadi saat kursor melewati R-peak salah satu kompleks.
    if (Math.floor((cursor - ECG_R_PEAK * bw) / bw) > Math.floor((prev - ECG_R_PEAK * bw) / bw)) {
      emit('beat')
      pulse(heart.value, [{ transform: 'scale(1)' }, { transform: 'scale(1.35)', offset: 0.25 }, { transform: 'scale(1)' }], 420)
      pulse(head.value, [{ transform: 'scale(2.2)' }, { transform: 'scale(1)' }], 480)
    }
    if (cursor >= W) cursor -= W
  }
  last = t
  draw()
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
          <span class="flex items-center gap-1.5 text-sm text-muted-foreground">
            <span v-if="live" ref="heart" class="inline-flex text-brand" data-slot="heart"><Heart class="size-4 fill-current" /></span>
            {{ [unit, note].filter(Boolean).join(' · ') }}
          </span>
        </slot>
      </p>
      <slot name="chart">
        <div class="relative mt-2 h-24 w-full">
          <svg
            viewBox="0 0 1000 100"
            preserveAspectRatio="none"
            class="size-full"
            role="img"
            aria-label="Live heart rate trace"
            :data-state="running ? 'running' : 'paused'"
          >
            <defs>
              <clipPath :id="`${uid}-new`"><rect ref="newClip" x="0" y="0" width="1000" height="100" /></clipPath>
              <clipPath :id="`${uid}-old`"><rect ref="oldClip" x="1000" y="0" width="0" height="100" /></clipPath>
            </defs>
            <!-- Sisa sweep sebelumnya, lebih pudar; sweep baru di atasnya sampai kursor. -->
            <path
              :d="path"
              :clip-path="`url(#${uid}-old)`"
              data-part="old"
              fill="none"
              stroke="var(--chart-1)"
              stroke-opacity="0.35"
              stroke-width="2.5"
              stroke-linejoin="round"
              vector-effect="non-scaling-stroke"
            />
            <path
              :d="path"
              :clip-path="`url(#${uid}-new)`"
              data-part="new"
              fill="none"
              stroke="var(--chart-1)"
              stroke-width="2.5"
              stroke-linejoin="round"
              vector-effect="non-scaling-stroke"
            />
          </svg>
          <span
            v-show="running"
            ref="head"
            class="pointer-events-none absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--chart-1)] shadow-[0_0_0_4px_color-mix(in_oklab,var(--chart-1)_22%,transparent),0_0_14px_var(--chart-1)]"
            style="left: 0; top: 50%"
            aria-hidden="true"
            data-slot="sweep-head"
          />
        </div>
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
