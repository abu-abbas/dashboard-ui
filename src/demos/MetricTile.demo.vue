<script lang="ts">
export const meta = {
  title: 'Metric tile',
  group: 'Widgets',
  description: 'Icon chip, outlined arrow chip, label and value.',
  tokens: ['muted','radius-md','radius-xl'],
}
</script>

<script setup lang="ts">
import { Thermometer } from 'lucide-vue-next'
import MetricTile from '@/components/dashboard/MetricTile.vue'
</script>

<template>
  <div class="w-full">
    <MetricTile label="Temperature" value="22°C" :icon="Thermometer" class="w-64" />
  </div>
</template>
