<script lang="ts">
export const meta = {
  title: 'Range chart',
  group: 'Widgets',
  description: 'Hover a group for its tooltip; the active group turns ink and orange.',
  tokens: ['primary','foreground','muted-foreground','panel'],
}
</script>

<script setup lang="ts">
import AdmissionsChart from '@/components/dashboard/AdmissionsChart.vue'
</script>

<template>
  <div class="w-full">
    <AdmissionsChart />
  </div>
</template>
