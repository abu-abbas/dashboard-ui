<script lang="ts">
export const meta = {
  title: 'Monthly performance',
  group: 'Widgets',
  description:
    'Bar bulanan dengan tab metrik. Label bulan, series (nilai, angka utama, satuan, prefix, delta), periode dan rentang lewat props; v-model:metric dan v-model:active; judul, aksi, headline dan tombol rentang lewat slot.',
  tokens: ['brand', 'chart-3', 'muted', 'radius-lg'],
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import MonthlyPerformance from './MonthlyPerformance.vue'
import type { PerformanceSeries } from './types'

const metric = ref('recovery')
const active = ref(10)
const series: PerformanceSeries[] = [
  {
    key: 'recovery',
    label: 'Recovery',
    values: [42, 58, 24, 40, 30, 55, 42, 32, 58, 38, 78, 34],
    headline: 87.4,
    unit: '%',
    caption: 'patient recovery rate',
    delta: '2.4% vs Oct',
  },
  {
    key: 'satisfaction',
    label: 'Satisfaction',
    values: [60, 52, 48, 66, 58, 62, 70, 64, 68, 72, 82, 60],
    headline: '4.6 / 5',
    caption: 'average satisfaction',
    delta: '0.2 vs Oct',
  },
  {
    key: 'revenue',
    label: 'Revenue',
    values: [36, 44, 50, 48, 56, 52, 60, 58, 64, 62, 88, 50],
    headline: 482,
    prefix: '$',
    unit: 'k',
    caption: 'monthly revenue',
    delta: '6.1% vs Oct',
  },
]
</script>

<template>
  <div class="w-full">
    <MonthlyPerformance
      v-model:metric="metric"
      v-model:active="active"
      :series="series"
      period="November 2026 · all departments"
      range-label="Jan – Nov 2026"
    />
  </div>
</template>
