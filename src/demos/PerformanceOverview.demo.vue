<script lang="ts">
export const meta = {
  title: 'Performance overview',
  group: 'Widgets',
  description: 'Hatched columns with pastel fills and a value pill.',
  tokens: ['chart-4','chart-5','brand','muted'],
}
</script>

<script setup lang="ts">
import PerformanceOverview from '@/components/dashboard/PerformanceOverview.vue'
</script>

<template>
  <div class="w-full">
    <PerformanceOverview class="w-full max-w-md" />
  </div>
</template>
