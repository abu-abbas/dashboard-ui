<script setup lang="ts">
import Badge from '@/components/ui/Badge.vue'
import Card from '@/components/ui/Card.vue'
import { ecgPath } from '@/lib/ecg'

const path = ecgPath(4, 1000, 50, 44)
const vitals = [
  { label: 'Blood pressure', value: '118/76', unit: 'mmHg' },
  { label: 'SpO₂', value: '98', unit: '%' },
  { label: 'Temperature', value: '36.8', unit: '°C' },
  { label: 'Resp. rate', value: '16', unit: '/min' },
]
</script>

<template>
  <Card>
    <div class="flex items-center justify-between px-6">
      <h3 class="text-base font-semibold">Live Vitals</h3>
      <div class="flex gap-2">
        <Badge variant="accent"><i class="size-2 rounded-full bg-primary" />Live</Badge
        ><Badge variant="secondary" class="text-muted-foreground">Cardiology</Badge>
      </div>
    </div>
    <div class="px-6">
      <p class="flex items-baseline gap-3">
        <span class="text-[5rem] font-light leading-none tracking-[-0.04em] tabular-nums">72</span
        ><span class="text-sm text-muted-foreground">bpm · normal 60–100</span>
      </p>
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
    </div>
    <div class="@container px-6">
      <div class="grid grid-cols-2 gap-3 @2xl:grid-cols-4">
        <div v-for="v in vitals" :key="v.label" class="rounded-[var(--radius-lg)] bg-muted/70 p-4">
          <p class="text-sm text-muted-foreground">{{ v.label }}</p>
          <p class="mt-3 flex items-baseline gap-1.5">
            <span class="text-2xl tracking-[-0.02em] tabular-nums">{{ v.value }}</span><span class="text-xs text-muted-foreground">{{ v.unit }}</span>
          </p>
        </div>
      </div>
    </div>
  </Card>
</template>
