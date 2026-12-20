<script lang="ts">
export const meta = {
  title: 'ECG analysis',
  group: 'Widgets',
  description: 'Move the mouse over the trace to move the AI scan line.',
  tokens: ['chart-1','accent','panel','success','warning'],
}
</script>

<script setup lang="ts">
import EcgAnalysis from '@/components/dashboard/EcgAnalysis.vue'
</script>

<template>
  <div class="w-full">
    <EcgAnalysis />
  </div>
</template>
