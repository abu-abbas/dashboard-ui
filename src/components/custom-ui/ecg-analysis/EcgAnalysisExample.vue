<script lang="ts">
export const meta = {
  title: 'ECG analysis',
  group: 'Widgets',
  description:
    'Trace ECG dengan garis scan, anotasi dan metrik. Lead (v-model:lead), angka, badge, anotasi, sorotan dan metrik lewat props; judul, aksi, nilai, badge, overlay dan tiap metrik lewat slot.',
  tokens: ['chart-1', 'accent', 'panel', 'radius-lg'],
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import type { MetricItem } from '@/lib/widget-types'
import EcgAnalysis from './EcgAnalysis.vue'
import type { EcgAnnotation } from './types'

const lead = ref('II')
const annotations: EcgAnnotation[] = [
  { label: 'QRS 94 ms', x: 24, y: 14, tone: 'foreground' },
  { label: 'P wave · normal', x: 7, bottom: 10, tone: 'success' },
  { label: 'ST elevation', detail: '+0.2 mV', x: 48, y: 6, variant: 'panel', tone: 'brand' },
]
const metrics: MetricItem[] = [
  { label: 'PR interval', value: 162, unit: 'ms', status: 'Normal', tone: 'success' },
  { label: 'QRS duration', value: 94, unit: 'ms', status: 'Normal', tone: 'success' },
  { label: 'QT / QTc', value: 398, unit: 'ms', status: 'Borderline', tone: 'warning' },
  { label: 'ST segment', value: 0.2, signed: true, unit: 'mV', status: 'Review', tone: 'brand' },
  { label: 'Heart axis', value: 45, signed: true, symbol: '°', status: 'Normal', tone: 'success' },
]
</script>

<template>
  <div class="w-full">
    <EcgAnalysis
      v-model:lead="lead"
      subtitle="Rahim Ahmed · ECG #4821"
      :value="72"
      note="Recorded today, 10:24 AM"
      live-label="AI scan live"
      :badges="['25 mm/s · 10 mm/mV']"
      :annotations="annotations"
      :highlight="[56, 3]"
      scan-label="AI scanning…"
      :metrics="metrics"
    />
  </div>
</template>
