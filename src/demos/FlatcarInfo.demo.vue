<script lang="ts">
export const meta = {
  title: 'Flatcar information',
  group: 'Widgets',
  description: 'Key and value rows with icons under an illustration.',
  tokens: ['muted','radius-lg','font-mono'],
}
</script>

<script setup lang="ts">
import FlatcarInfo from '@/components/dashboard/FlatcarInfo.vue'
</script>

<template>
  <div class="w-full">
    <FlatcarInfo class="w-full max-w-sm" />
  </div>
</template>
