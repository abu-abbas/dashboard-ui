<script lang="ts">
export const meta = {
  title: 'Live vitals',
  group: 'Widgets',
  description: 'Heart-rate trace that fades at both ends, plus four vital tiles.',
  tokens: ['chart-1','muted','radius-lg'],
}
</script>

<script setup lang="ts">
import LiveVitals from '@/components/dashboard/LiveVitals.vue'
</script>

<template>
  <div class="w-full">
    <LiveVitals />
  </div>
</template>
