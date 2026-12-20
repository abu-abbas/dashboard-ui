<script lang="ts">
export const meta = {
  title: 'Badge',
  description: 'Displays a badge or a component that looks like a badge.',
  tokens: ['radius-sm', 'radius-pill', 'success-soft', 'warning-soft', 'info-soft', 'accent'],
}
</script>

<script setup lang="ts">
import { BadgeCheck } from 'lucide-vue-next'
import Badge from '@/components/ui/Badge.vue'
</script>

<template>
  <div class="flex flex-col items-center gap-3">
    <div class="flex flex-wrap justify-center gap-2">
      <Badge>Badge</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="destructive">Destructive</Badge>
      <Badge variant="outline">Outline</Badge>
    </div>
    <div class="flex flex-wrap justify-center gap-2">
      <Badge variant="accent">Analyzing</Badge>
      <Badge variant="success"><BadgeCheck /> Verified</Badge>
      <Badge variant="warning">Borderline</Badge>
      <Badge variant="info">Ready</Badge>
    </div>
  </div>
</template>
