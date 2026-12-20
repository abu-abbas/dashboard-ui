<script lang="ts">
export const meta = {
  title: 'Bed occupancy',
  group: 'Widgets',
  description: 'Segmented progress with a tone ramp from peach to orange.',
  tokens: ['chart-1','chart-3','muted'],
}
</script>

<script setup lang="ts">
import BedOccupancyCard from '@/components/dashboard/BedOccupancyCard.vue'
</script>

<template>
  <div class="w-full">
    <BedOccupancyCard class="w-full max-w-sm" />
  </div>
</template>
