<script lang="ts">
export const meta = {
  title: 'Container cards',
  group: 'Widgets',
  description: 'Container id, type, status pill and a flatcar illustration.',
  tokens: ['muted','card','radius-xl'],
}
</script>

<script setup lang="ts">
import ContainerList from '@/components/dashboard/ContainerList.vue'
</script>

<template>
  <div class="w-full">
    <ContainerList />
  </div>
</template>
