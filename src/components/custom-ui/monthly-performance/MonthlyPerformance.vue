<script setup lang="ts">
import { computed, ref } from 'vue'
import { Calendar, ChevronDown, MoreVertical, TrendingUp } from 'lucide-vue-next'
import Badge from '@/components/ui/Badge.vue'
import Button from '@/components/ui/Button.vue'
import Card from '@/components/ui/Card.vue'
import SegmentedTabs from '@/components/ui/SegmentedTabs.vue'

type Metric = 'recovery' | 'satisfaction' | 'revenue'
const metric = ref<Metric>('recovery')
const metrics: { value: Metric; label: string }[] = [
  { value: 'recovery', label: 'Recovery' },
  { value: 'satisfaction', label: 'Satisfaction' },
  { value: 'revenue', label: 'Revenue' },
]
const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const data: Record<Metric, { values: number[]; headline: string; label: string; delta: string }> = {
  recovery: { values: [42, 58, 24, 40, 30, 55, 42, 32, 58, 38, 78, 34], headline: '87.4%', label: 'patient recovery rate', delta: '2.4% vs Oct' },
  satisfaction: { values: [60, 52, 48, 66, 58, 62, 70, 64, 68, 72, 82, 60], headline: '4.6 / 5', label: 'average satisfaction', delta: '0.2 vs Oct' },
  revenue: { values: [36, 44, 50, 48, 56, 52, 60, 58, 64, 62, 88, 50], headline: '$482k', label: 'monthly revenue', delta: '6.1% vs Oct' },
}
const active = ref(10)
const cur = computed(() => data[metric.value])
</script>

<template>
  <Card>
    <div class="flex flex-wrap items-center justify-between gap-3 px-6">
      <h3 class="text-base font-semibold">Monthly Performance</h3>
      <div class="flex items-center gap-2">
        <SegmentedTabs v-model="metric" :options="metrics" solid /><Button variant="ghost" size="icon-sm" aria-label="More"><MoreVertical /></Button>
      </div>
    </div>
    <div class="flex flex-wrap items-center justify-between gap-3 px-6">
      <div class="flex flex-wrap items-center gap-4">
        <span class="text-[3.25rem] font-light leading-none tracking-[-0.04em] tabular-nums">{{ cur.headline }}</span>
        <div class="text-xs text-muted-foreground">
          <p class="text-sm">{{ cur.label }}</p>
          <p>November 2026 · all departments</p>
        </div>
        <Badge variant="success"><TrendingUp />{{ cur.delta }}</Badge>
      </div>
      <Button variant="secondary" size="sm"><Calendar /> Jan – Nov 2026 <ChevronDown /></Button>
    </div>
    <div class="px-6">
      <div class="flex h-64 items-end gap-2" role="img" :aria-label="`${metric} by month`">
        <div v-for="(m, i) in months" :key="m" class="relative h-full flex-1 cursor-pointer" @mouseenter="active = i">
          <div
            class="absolute inset-x-0 top-0 h-[88%] rounded-[var(--radius-lg)] opacity-70"
            style="background-image: repeating-linear-gradient(45deg, transparent 0 3px, var(--muted) 3px 5px)"
          />
          <div class="absolute inset-x-0 bottom-0 flex flex-col gap-1" :style="{ height: `${cur.values[i]! * 0.88}%` }">
            <template v-if="i === active">
              <div class="flex-[0.9] rounded-[var(--radius-lg)] bg-gradient-to-b from-brand to-chart-3" />
              <div class="flex-[1.2] rounded-[var(--radius-lg)] bg-gradient-to-b from-foreground/80 to-foreground" />
            </template>
            <div v-else class="relative flex-1 rounded-[var(--radius-lg)] bg-gradient-to-b from-chart-3 to-chart-3/30">
              <i class="absolute inset-x-[30%] top-2 h-0.5 rounded-full bg-card" />
            </div>
          </div>
        </div>
      </div>
      <div class="mt-3 flex gap-2 text-sm text-muted-foreground">
        <span v-for="(m, i) in months" :key="m" class="flex-1 text-center" :class="i === active && 'font-semibold text-foreground'">{{ m }}</span>
      </div>
    </div>
  </Card>
</template>
