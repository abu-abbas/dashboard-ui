<script setup lang="ts">
import { Activity, Box, MoreVertical, Network, Tag, Truck, Weight } from 'lucide-vue-next'
import Card from '@/components/ui/Card.vue'
import FlatcarIllustration from './FlatcarIllustration.vue'

const rows = [
  { icon: Tag, label: 'Type', value: '80ft Intermodal Flatcar' },
  { icon: Weight, label: 'Tare Weight', value: '22,800 kg' },
  { icon: Activity, label: 'Status', value: 'Available for Loading' },
  { icon: Truck, label: 'Max Payload', value: '68,000 kg' },
  { icon: Box, label: 'Capacity', value: '2 × 40ft / 4 × 53ft Container' },
]
</script>

<template>
  <Card class="gap-4 p-5">
    <div class="flex items-center gap-3">
      <span class="grid size-12 place-items-center rounded-[var(--radius-md)] bg-muted"><Network class="size-5" /></span>
      <h3 class="flex-1 text-lg font-semibold tracking-tight">Flatcar Information</h3>
      <button type="button" aria-label="More" class="grid size-10 place-items-center rounded-[var(--radius-md)] bg-muted">
        <MoreVertical class="size-4" />
      </button>
    </div>
    <div>
      <p class="text-sm text-muted-foreground">Flatcar ID</p>
      <p class="mt-1 font-mono text-2xl font-semibold tracking-tight">#BNSF270668</p>
    </div>
    <FlatcarIllustration top="none" bottom="none" class="-my-2" />
    <ul class="space-y-2">
      <li v-for="r in rows" :key="r.label" class="flex items-center justify-between gap-3 rounded-[var(--radius-lg)] bg-muted/70 px-4 py-3.5 text-sm">
        <span class="flex items-center gap-2.5 text-muted-foreground"><component :is="r.icon" class="size-4" />{{ r.label }}</span>
        <span class="text-right font-medium">{{ r.value }}</span>
      </li>
    </ul>
  </Card>
</template>
