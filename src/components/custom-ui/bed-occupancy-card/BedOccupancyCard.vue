<script setup lang="ts">
import { computed } from 'vue'
import { BedDouble } from 'lucide-vue-next'
import Badge from '@/components/ui/Badge.vue'
import Card from '@/components/ui/Card.vue'

const props = withDefaults(defineProps<{ used?: number; total?: number; segments?: number }>(), { used: 164, total: 200, segments: 24 })
const pct = computed(() => Math.round((props.used / props.total) * 100))
const filled = computed(() => Math.round((props.used / props.total) * props.segments))
const tone = (i: number): string => `color-mix(in oklab, var(--chart-1) ${Math.round(((i + 1) / filled.value) * 100)}%, var(--chart-3))`
</script>

<template>
  <Card class="gap-4">
    <div class="flex items-center justify-between px-6">
      <span class="grid size-10 place-items-center rounded-full bg-muted text-muted-foreground"><BedDouble class="size-4" /></span>
      <Badge variant="accent"><i class="size-1.5 rounded-full bg-primary" />High</Badge>
    </div>
    <div class="px-6">
      <p class="text-sm text-muted-foreground">Bed occupancy</p>
      <p class="mt-2 flex items-baseline gap-2">
        <span class="text-[2.75rem] leading-none tracking-[-0.03em] tabular-nums">{{ pct }}%</span
        ><span class="text-xs text-muted-foreground">{{ used }} / {{ total }} beds</span>
      </p>
    </div>
    <div class="flex gap-1 px-6" role="img" :aria-label="`${pct}% of beds occupied`">
      <i
        v-for="i in segments"
        :key="i"
        class="h-5 flex-1 rounded-full"
        :class="i > filled && 'bg-muted'"
        :style="i <= filled ? { background: tone(i - 1) } : undefined"
      />
    </div>
  </Card>
</template>
