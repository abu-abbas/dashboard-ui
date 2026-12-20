<script lang="ts">
export const meta = {
  title: 'Route map',
  group: 'Widgets',
  description: 'Terrain illustration with stops and working zoom buttons.',
  tokens: ['info-soft','primary','radius-xl'],
}
</script>

<script setup lang="ts">
import RouteMap from '@/components/dashboard/RouteMap.vue'
</script>

<template>
  <div class="w-full">
    <RouteMap class="w-full max-w-md" />
  </div>
</template>
