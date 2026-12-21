<script lang="ts">
export const meta = {
  title: 'Flatcar information',
  group: 'Widgets',
  description:
    'Baris key/value dengan ikon di bawah ilustrasi. ID, baris (angka + satuan), warna kontainer dan locale lewat props; ikon, judul, aksi, ID, ilustrasi, tiap baris dan footer lewat slot.',
  tokens: ['muted', 'radius-lg', 'font-mono'],
}
</script>

<script setup lang="ts">
import { Activity, Box, Tag, Truck, Weight } from 'lucide-vue-next'
import FlatcarInfo from './FlatcarInfo.vue'
import type { InfoRow } from './types'

const rows: InfoRow[] = [
  { icon: Tag, label: 'Type', value: '80ft Intermodal Flatcar' },
  { icon: Weight, label: 'Tare Weight', value: 22800, unit: 'kg' },
  { icon: Activity, label: 'Status', value: 'Available for Loading' },
  { icon: Truck, label: 'Max Payload', value: 68000, unit: 'kg' },
  { icon: Box, label: 'Capacity', value: '2 × 40ft / 4 × 53ft Container' },
]
</script>

<template>
  <div class="w-full">
    <FlatcarInfo flatcar-id="#BNSF270668" :rows="rows" class="w-full max-w-sm" />
  </div>
</template>
