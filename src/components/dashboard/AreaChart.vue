<script setup lang="ts">
import { computed, ref } from 'vue'
import Card from '@/components/ui/Card.vue'
import CardAction from '@/components/ui/CardAction.vue'
import CardContent from '@/components/ui/CardContent.vue'
import CardDescription from '@/components/ui/CardDescription.vue'
import CardHeader from '@/components/ui/CardHeader.vue'
import CardTitle from '@/components/ui/CardTitle.vue'
import SegmentedTabs from '@/components/ui/SegmentedTabs.vue'

type Range = '90' | '30' | '7'
interface Point {
  date: Date
  desktop: number
  mobile: number
}

const W = 1000
const H = 240
const range = ref<Range>('90')
const hover = ref<number | null>(null)

// deterministic demo data: 90 days ending 2026-06-30
const all: Point[] = Array.from({ length: 90 }, (_, i) => {
  const date = new Date(Date.UTC(2026, 3, 2 + i))
  return {
    date,
    desktop: Math.round(260 + 90 * Math.sin(i / 9) + 40 * Math.sin(i / 4.2 + 1) + i * 1.6),
    mobile: Math.round(170 + 60 * Math.cos(i / 8) + 25 * Math.sin(i / 5 + 2) + i * 1),
  }
})
const data = computed(() => all.slice(-Number(range.value)))
const max = computed(() => Math.max(...data.value.map((p) => Math.max(p.desktop, p.mobile))) * 1.1)
const x = (i: number): number => (data.value.length === 1 ? 0 : (i / (data.value.length - 1)) * W)
const y = (v: number): number => H - (v / max.value) * H

function line(key: 'desktop' | 'mobile'): string {
  const pts = data.value
  let d = `M ${x(0)} ${y(pts[0]![key])}`
  for (let i = 1; i < pts.length; i++) {
    const mx = (x(i - 1) + x(i)) / 2
    d += ` C ${mx} ${y(pts[i - 1]![key])}, ${mx} ${y(pts[i]![key])}, ${x(i)} ${y(pts[i]![key])}`
  }
  return d
}
const area = (key: 'desktop' | 'mobile'): string => `${line(key)} L ${W} ${H} L 0 ${H} Z`

const fmt = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' })
const ticks = computed(() => {
  const n = 6
  return Array.from({ length: n }, (_, k) => data.value[Math.round((k / (n - 1)) * (data.value.length - 1))]!)
})

function onMove(e: MouseEvent): void {
  const r = (e.currentTarget as HTMLElement).getBoundingClientRect()
  if (r.width === 0) return
  const ratio = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width))
  hover.value = Math.round(ratio * (data.value.length - 1))
}
const hp = computed(() => (hover.value === null ? null : data.value[hover.value]!))
const options: { value: Range; label: string }[] = [
  { value: '90', label: 'Last 3 months' },
  { value: '30', label: 'Last 30 days' },
  { value: '7', label: 'Last 7 days' },
]
</script>

<template>
  <Card>
    <CardHeader>
      <CardTitle>Total Visitors</CardTitle>
      <CardDescription>Total for the selected period</CardDescription>
      <CardAction><SegmentedTabs v-model="range" :options="options" /></CardAction>
    </CardHeader>
    <CardContent>
      <div
        class="relative"
        role="img"
        :aria-label="`Area chart of desktop and mobile visitors, ${options.find((o) => o.value === range)?.label}`"
        @mousemove="onMove"
        @mouseleave="hover = null"
      >
        <svg :viewBox="`0 0 ${W} ${H}`" preserveAspectRatio="none" class="block h-60 w-full">
          <defs>
            <linearGradient id="g-desktop" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stop-color="var(--chart-1)" stop-opacity="0.35" />
              <stop offset="1" stop-color="var(--chart-1)" stop-opacity="0.02" />
            </linearGradient>
            <linearGradient id="g-mobile" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stop-color="var(--chart-4)" stop-opacity="0.45" />
              <stop offset="1" stop-color="var(--chart-4)" stop-opacity="0.04" />
            </linearGradient>
          </defs>
          <line
            v-for="g in 4"
            :key="g"
            x1="0"
            :x2="W"
            :y1="(H / 4) * g - 1"
            :y2="(H / 4) * g - 1"
            stroke="var(--border)"
            stroke-dasharray="4 6"
            vector-effect="non-scaling-stroke"
          />
          <path :d="area('mobile')" fill="url(#g-mobile)" />
          <path :d="line('mobile')" fill="none" stroke="var(--chart-4)" stroke-width="2" vector-effect="non-scaling-stroke" />
          <path :d="area('desktop')" fill="url(#g-desktop)" />
          <path :d="line('desktop')" fill="none" stroke="var(--chart-1)" stroke-width="2" vector-effect="non-scaling-stroke" />
        </svg>
        <div v-if="hp && hover !== null" class="pointer-events-none absolute inset-y-0 w-px bg-foreground/30" :style="{ left: `${(x(hover) / W) * 100}%` }" />
        <div
          v-if="hp && hover !== null"
          class="pointer-events-none absolute top-2 z-10 min-w-36 rounded-[var(--radius-md)] bg-popover p-3 text-xs shadow-[var(--shadow-float)] inset-ring-1 inset-ring-border"
          :style="{ left: `${(x(hover) / W) * 100}%`, transform: hover > data.length / 2 ? 'translateX(calc(-100% - 12px))' : 'translateX(12px)' }"
        >
          <p class="mb-1.5 font-semibold">{{ fmt.format(hp.date) }}</p>
          <p class="flex items-center justify-between gap-4">
            <span class="flex items-center gap-1.5"><i class="size-2 rounded-full bg-chart-1" />Desktop</span><b class="tabular-nums">{{ hp.desktop }}</b>
          </p>
          <p class="flex items-center justify-between gap-4">
            <span class="flex items-center gap-1.5"><i class="size-2 rounded-full bg-chart-4" />Mobile</span><b class="tabular-nums">{{ hp.mobile }}</b>
          </p>
        </div>
      </div>
      <div class="mt-2 flex justify-between text-xs font-medium text-muted-foreground">
        <span v-for="t in ticks" :key="t.date.getTime()">{{ fmt.format(t.date) }}</span>
      </div>
      <div class="mt-4 flex gap-5 text-xs font-medium">
        <span class="flex items-center gap-1.5"><i class="size-2.5 rounded-full bg-chart-1" />Desktop</span>
        <span class="flex items-center gap-1.5"><i class="size-2.5 rounded-full bg-chart-4" />Mobile</span>
      </div>
    </CardContent>
  </Card>
</template>
