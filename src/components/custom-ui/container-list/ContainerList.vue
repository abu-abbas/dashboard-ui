<script setup lang="ts">
import Card from '@/components/ui/Card.vue'
import FlatcarIllustration from '../flatcar-info/FlatcarIllustration.vue'

interface Item {
  id: string
  type: string
  badge: string
  place: string
  status: string
  top: 'grey' | 'orange'
  bottom: 'grey' | 'orange'
}
const items: Item[] = [
  { id: 'YMLU 890123 4', type: '40 Ft High Cube', badge: 'Active', place: 'Northpoint Yard', status: 'In Transit', top: 'grey', bottom: 'orange' },
  { id: 'TRHU 559871 2', type: '40 Ft Standard', badge: 'In Transit', place: 'Westfield Terminal', status: 'On Route', top: 'grey', bottom: 'grey' },
  { id: 'TCLU 123456 7', type: '20 Ft Standard', badge: 'Active', place: 'Central Yard', status: 'In Transit', top: 'orange', bottom: 'grey' },
]
</script>

<template>
  <div class="grid gap-4 md:grid-cols-3">
    <Card v-for="i in items" :key="i.id" class="gap-3 bg-muted/60 p-4">
      <div class="flex items-start justify-between gap-2">
        <div>
          <p class="whitespace-nowrap text-base font-semibold tracking-tight">{{ i.id }}</p>
          <p class="text-sm text-muted-foreground">{{ i.type }}</p>
        </div>
        <span class="whitespace-nowrap rounded-[var(--radius-lg)] bg-card px-3 py-1.5 text-xs font-medium shadow-[var(--shadow-xs)]">{{ i.badge }}</span>
      </div>
      <div class="rounded-[var(--radius-xl)] bg-card p-4">
        <FlatcarIllustration :top="i.top" :bottom="i.bottom" />
        <div class="mt-2 flex justify-between gap-2 text-xs">
          <span class="font-medium">{{ i.place }}</span><span class="whitespace-nowrap text-muted-foreground">{{ i.status }}</span>
        </div>
      </div>
    </Card>
  </div>
</template>
