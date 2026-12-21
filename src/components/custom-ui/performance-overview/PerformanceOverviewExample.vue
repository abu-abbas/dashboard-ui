<script lang="ts">
export const meta = {
  title: 'Performance overview',
  group: 'Widgets',
  description:
    'Bar vertikal berarsir dengan label nilai. Bar, nilai maksimum, satuan, warna dan format angka lewat props; ikon, judul, aksi dan isi tiap bar lewat slot.',
  tokens: ['chart-4', 'chart-5', 'brand', 'radius-xl'],
}
</script>

<script setup lang="ts">
import PerformanceOverview from './PerformanceOverview.vue'
import type { PerformanceBar } from './types'

const bars: PerformanceBar[] = [
  { label: 'Stability', value: 80 },
  { label: 'Agility', value: 75 },
  { label: 'Durability', value: 85 },
  { label: 'Speed', value: 70 },
]
</script>

<template>
  <div class="w-full">
    <PerformanceOverview :bars="bars" class="w-full max-w-md" />
  </div>
</template>
