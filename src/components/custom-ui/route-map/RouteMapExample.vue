<script lang="ts">
export const meta = {
  title: 'Route map',
  group: 'Widgets',
  description:
    'Peta kontur dengan rute kereta dan pemberhentian. Stop, jumlah gerbong, gerbong tersorot dan batas zoom lewat props; v-model:zoom; ikon, judul, overlay dan kontrol lewat slot.',
  tokens: ['muted', 'info-soft', 'brand', 'radius-xl'],
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import RouteMap from './RouteMap.vue'
import type { RouteStop } from './types'

const zoom = ref(1)
const stops: RouteStop[] = [
  { x: 90, y: 80, label: 'Northpoint Yard' },
  { x: 250, y: 60, label: 'Westfield Terminal' },
  { x: 395, y: 150, label: 'Harbor Gate' },
]
</script>

<template>
  <div class="w-full">
    <RouteMap v-model:zoom="zoom" :stops="stops" :cars="4" :highlight-car="3" class="w-full max-w-md" />
  </div>
</template>
