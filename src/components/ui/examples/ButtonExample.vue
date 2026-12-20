<script lang="ts">
export const meta = {
  title: 'Button',
  description: 'Soft-square by default; pill is optional via data-shape="pill".',
  tokens: ['primary', 'primary-foreground', 'radius-md', 'radius-pill', 'shadow-brand'],
}
</script>

<script setup lang="ts">
import { ArrowRight } from 'lucide-vue-next'
import Button from '@/components/ui/Button.vue'
</script>

<template>
  <div class="flex flex-wrap items-center justify-center gap-3">
    <Button>Generate report <ArrowRight /></Button>
    <Button variant="secondary">Secondary</Button>
    <Button variant="outline">Outline</Button>
    <Button variant="ghost">Ghost</Button>
    <Button variant="destructive">Delete</Button>
    <Button variant="link">Link</Button>
    <Button size="sm">Small</Button>
    <Button size="lg">Large</Button>
    <Button size="icon" aria-label="Next"><ArrowRight /></Button>
    <Button disabled>Disabled</Button>
  </div>
</template>
