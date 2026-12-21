<script lang="ts">
export const meta = {
  title: 'Range chart',
  group: 'Widgets',
  description:
    'Hover grup untuk tooltip; grup aktif jadi oranye dan tinta. Label, dua seri, total, satuan, max, target, grup tersorot dan rentang lewat props; v-model:range dan v-model:active; judul, total, legenda, aksi dan tooltip lewat slot.',
  tokens: ['brand', 'foreground', 'muted-foreground', 'panel'],
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import AdmissionsChart from './AdmissionsChart.vue'
import type { RangeSeries } from './types'

const range = ref('month')
const active = ref(4)
const labels = ['Nov 1', 'Nov 4', 'Nov 7', 'Nov 10', 'Nov 13', 'Nov 16', 'Nov 19', 'Nov 22', 'Nov 25', 'Nov 28', 'Nov 30']
const series: [RangeSeries, RangeSeries] = [
  { label: 'Admitted', values: [52, 70, 48, 86, 97, 66, 74, 40, 108, 58, 62] },
  { label: 'Discharged', values: [40, 62, 44, 70, 78, 52, 60, 34, 72, 50, 56] },
]
</script>

<template>
  <div class="w-full">
    <AdmissionsChart
      v-model:range="range"
      v-model:active="active"
      :labels="labels"
      :series="series"
      :total="4566"
      total-caption="admissions in November"
      :target="100"
      :flagged="{ 0: 1, 3: 0, 10: 1 }"
    />
  </div>
</template>
