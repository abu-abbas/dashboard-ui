<script lang="ts">
export const meta = {
  title: 'Metric tile',
  group: 'Widgets',
  description: 'Icon chip, outlined arrow chip, label and value. Angka, simbol (°) dan satuan dipisah lewat props; semua bagian bisa diganti lewat slot.',
  tokens: ['muted', 'radius-md', 'radius-xl'],
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { CalendarDays, Droplet, Thermometer } from 'lucide-vue-next'
import SegmentedTabs from '@/components/ui/SegmentedTabs.vue'
import MetricTile from './MetricTile.vue'

const unit = ref<'C' | 'F'>('C')
const celsius = 22
</script>

<template>
  <div class="w-full space-y-4">
    <SegmentedTabs
      v-model="unit"
      :options="[
        { value: 'C', label: '°C' },
        { value: 'F', label: '°F' },
      ]"
    />
    <div class="grid gap-4 sm:grid-cols-3">
      <MetricTile
        label="Temperature"
        :value="unit === 'C' ? celsius : (celsius * 9) / 5 + 32"
        :decimals="unit === 'C' ? 0 : 1"
        symbol="°"
        :unit="unit"
        :icon="Thermometer"
      />
      <MetricTile label="Humidity" :value="48" unit="%" :icon="Droplet" />
      <MetricTile label="Last Inspection" value="May 18, 2024" hide-action>
        <template #icon><CalendarDays class="size-5 text-brand" /></template>
      </MetricTile>
    </div>
  </div>
</template>
