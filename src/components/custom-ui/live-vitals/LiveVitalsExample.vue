<script lang="ts">
export const meta = {
  title: 'Live vitals',
  group: 'Widgets',
  description:
    'Heart-rate trace that fades at both ends, plus vital tiles. Nilai, satuan, badge dan item lewat props; judul, badge, nilai, chart dan tiap item lewat slot.',
  tokens: ['chart-1', 'muted', 'radius-lg'],
}
</script>

<script setup lang="ts">
import type { MetricItem } from '@/lib/widget-types'
import LiveVitals from './LiveVitals.vue'

const vitals: MetricItem[] = [
  { label: 'Blood pressure', value: '118/76', unit: 'mmHg' },
  { label: 'SpO₂', value: 98, unit: '%' },
  { label: 'Temperature', value: 36.8, symbol: '°', unit: 'C' },
  { label: 'Resp. rate', value: 16, unit: '/min' },
]
</script>

<template>
  <div class="w-full">
    <LiveVitals :value="72" unit="bpm" note="normal 60–100" tag="Cardiology" :items="vitals" />
  </div>
</template>
