<script lang="ts">
export const meta = {
  title: 'Stat with sparkline',
  group: 'Widgets',
  description: 'Label, big number, note and a smoothed sparkline.',
  tokens: ['chart-1', 'radius-xl', 'shadow-card'],
}
</script>

<script setup lang="ts">
import { Users } from 'lucide-vue-next'
import StatSparkCard from './StatSparkCard.vue'
</script>

<template>
  <div class="w-full">
    <StatSparkCard
      id="demo"
      label="Total patients"
      value="1,248"
      note="vs 1,197 last month"
      :icon="Users"
      :points="[30, 36, 34, 26, 28, 38, 36, 44, 52, 58]"
      class="w-full max-w-md"
    />
  </div>
</template>
