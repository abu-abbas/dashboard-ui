<script setup lang="ts">
import { ref } from 'vue'
import { MoreVertical } from 'lucide-vue-next'
import Badge from '@/components/ui/Badge.vue'
import Button from '@/components/ui/Button.vue'
import Card from '@/components/ui/Card.vue'
import SegmentedTabs from '@/components/ui/SegmentedTabs.vue'
import { ecgPath } from '@/lib/ecg'

type Lead = 'I' | 'II' | 'V1' | 'V5'
const lead = ref<Lead>('II')
const leads: { value: Lead; label: string }[] = [
  { value: 'I', label: 'Lead I' },
  { value: 'II', label: 'Lead II' },
  { value: 'V1', label: 'V1' },
  { value: 'V5', label: 'V5' },
]
const path = ecgPath(7, 1000, 120, 78)
const scan = ref(0.8)
function onMove(e: MouseEvent): void {
  const r = (e.currentTarget as HTMLElement).getBoundingClientRect()
  if (r.width === 0) return
  scan.value = Math.min(0.97, Math.max(0.05, (e.clientX - r.left) / r.width))
}

const metrics = [
  { label: 'PR interval', value: '162', unit: 'ms', status: 'Normal', tone: 'bg-success' },
  { label: 'QRS duration', value: '94', unit: 'ms', status: 'Normal', tone: 'bg-success' },
  { label: 'QT / QTc', value: '398', unit: 'ms', status: 'Borderline', tone: 'bg-warning' },
  { label: 'ST segment', value: '+0.2', unit: 'mV', status: 'Review', tone: 'bg-primary' },
  { label: 'Heart axis', value: '+45', unit: '°', status: 'Normal', tone: 'bg-success' },
]
const grid = 'color-mix(in srgb, var(--primary) 9%, transparent)'
</script>

<template>
  <Card>
    <div class="flex flex-wrap items-center justify-between gap-3 px-6">
      <div class="flex flex-wrap items-center gap-3">
        <h3 class="text-base font-semibold">ECG Analysis</h3>
        <Badge variant="secondary" class="text-muted-foreground">Rahim Ahmed · ECG #4821</Badge>
      </div>
      <div class="flex items-center gap-2">
        <SegmentedTabs v-model="lead" :options="leads" solid />
        <Button variant="ghost" size="icon-sm" aria-label="More"><MoreVertical /></Button>
      </div>
    </div>
    <div class="flex flex-wrap items-end justify-between gap-3 px-6">
      <p class="flex items-baseline gap-3">
        <span class="text-[3.5rem] font-light leading-none tracking-[-0.04em] tabular-nums">72</span
        ><span class="text-xs text-muted-foreground">Recorded today, 10:24 AM</span>
      </p>
      <div class="flex gap-2">
        <Badge variant="accent"><i class="size-2 rounded-full bg-primary" />AI scan live</Badge
        ><Badge variant="secondary" class="text-muted-foreground">25 mm/s · 10 mm/mV</Badge>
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
        :aria-label="`ECG trace, lead ${lead}`"
        @mousemove="onMove"
      >
        <svg viewBox="0 0 1000 240" preserveAspectRatio="none" class="absolute inset-0 size-full">
          <defs>
            <clipPath id="ecg-before"><rect x="0" y="0" :width="scan * 1000" height="240" /></clipPath>
            <clipPath id="ecg-after"><rect :x="scan * 1000" y="0" :width="1000 - scan * 1000" height="240" /></clipPath>
          </defs>
          <rect x="560" y="0" width="30" height="240" fill="var(--primary)" opacity="0.12" />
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
        <div class="pointer-events-none absolute inset-y-0 w-0.5 bg-primary" :style="{ left: `${scan * 100}%` }">
          <i class="absolute top-1/2 size-4 -translate-x-[7px] -translate-y-1/2 rounded-full bg-card inset-ring-2 inset-ring-primary" />
        </div>
        <span
          class="pointer-events-none absolute left-[24%] top-[14%] flex items-center gap-1.5 rounded-[var(--radius-pill)] bg-card px-3 py-1 text-xs font-medium shadow-[var(--shadow-sm)]"
          ><i class="size-2 rounded-full bg-foreground" />QRS 94 ms</span
        >
        <span
          class="pointer-events-none absolute bottom-[10%] left-[7%] flex items-center gap-1.5 rounded-[var(--radius-pill)] bg-card px-3 py-1 text-xs font-medium shadow-[var(--shadow-sm)]"
          ><i class="size-2 rounded-full bg-success" />P wave · normal</span
        >
        <span
          class="pointer-events-none absolute left-[48%] top-[6%] flex items-center gap-1.5 rounded-[var(--radius-pill)] bg-panel px-3 py-1.5 text-xs font-medium text-panel-foreground"
          ><i class="size-2 rounded-full bg-primary" />ST elevation <span class="text-panel-muted">+0.2 mV</span></span
        >
        <span
          class="pointer-events-none absolute bottom-[8%] rounded-[var(--radius-pill)] bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground"
          :style="{ left: `${Math.min(scan * 100 + 1, 82)}%` }"
          >AI scanning…</span
        >
      </div>
    </div>
    <div class="@container px-6">
      <div class="grid grid-cols-2 gap-3 @xl:grid-cols-3 @4xl:grid-cols-5">
        <div v-for="m in metrics" :key="m.label" class="rounded-[var(--radius-lg)] bg-muted/70 p-4">
          <div class="flex items-start justify-between gap-2">
            <p class="text-sm text-muted-foreground">{{ m.label }}</p>
            <span class="flex items-center gap-1.5 text-xs text-muted-foreground"><i class="size-2 rounded-full" :class="m.tone" />{{ m.status }}</span>
          </div>
          <p class="mt-3 flex items-baseline gap-1.5">
            <span class="text-2xl tracking-[-0.02em] tabular-nums">{{ m.value }}</span><span class="text-xs text-muted-foreground">{{ m.unit }}</span>
          </p>
        </div>
      </div>
    </div>
  </Card>
</template>
