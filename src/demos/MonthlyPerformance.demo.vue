<script lang="ts">
export const meta = {
  title: 'Monthly performance',
  group: 'Widgets',
  description: 'Hatched bars with a two-tone active month. Tabs switch the metric.',
  tokens: ['chart-3','brand','foreground','muted'],
}
</script>

<script setup lang="ts">
import MonthlyPerformance from '@/components/dashboard/MonthlyPerformance.vue'
</script>

<template>
  <div class="w-full">
    <MonthlyPerformance />
  </div>
</template>
