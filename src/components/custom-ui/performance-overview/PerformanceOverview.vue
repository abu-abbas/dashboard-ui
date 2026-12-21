<script setup lang="ts">
import { computed } from 'vue'
import type { Component } from 'vue'
import { BarChart3, MoreVertical } from 'lucide-vue-next'
import Card from '@/components/ui/Card.vue'
import { formatValue } from '@/lib/format'
import type { PerformanceBar } from './types'

defineOptions({ name: 'PerformanceOverview' })

const props = withDefaults(
  defineProps<{
    title?: string
    icon?: Component
    bars?: PerformanceBar[]
    /** Nilai yang dianggap 100% tinggi bar. */
    max?: number
    /** Satuan di label nilai, default '%'. */
    unit?: string
    decimals?: number
    locale?: string
  }>(),
  { title: 'Performance Overview', icon: () => BarChart3, bars: () => [], max: 100, unit: '%', decimals: undefined, locale: undefined },
)
const emit = defineEmits<{ more: [] }>()
defineSlots<{
  icon?: () => unknown
  title?: () => unknown
  actions?: () => unknown
  bar?: (p: { bar: PerformanceBar; index: number; text: string }) => unknown
}>()

const palette = [
  { bg: 'var(--chart-4)', fg: 'var(--foreground)' },
  { bg: 'color-mix(in srgb, var(--info) 32%, var(--card))', fg: 'var(--foreground)' },
  { bg: 'var(--brand)', fg: 'var(--panel)' },
  { bg: 'var(--chart-5)', fg: 'var(--foreground)' },
]
const items = computed(() =>
  props.bars.map((b, i) => {
    const p = palette[i % palette.length]!
    const text = `${formatValue(b.value, props)}${props.unit}`
    return { bar: b, text, height: Math.min(100, Math.max(0, (b.value / (props.max || 1)) * 100)), bg: b.color ?? p.bg, fg: b.textColor ?? p.fg }
  }),
)
const label = computed(() => `${props.title}: ${items.value.map((i) => `${i.bar.label.toLowerCase()} ${i.text}`).join(', ')}`)
</script>

<template>
  <Card class="gap-5 p-5">
    <div class="flex items-center gap-3">
      <span class="grid size-12 place-items-center rounded-[var(--radius-md)] bg-muted">
        <slot name="icon"><component :is="icon" class="size-5" /></slot>
      </span>
      <h3 class="flex-1 text-lg font-semibold tracking-tight">
        <slot name="title">{{ title }}</slot>
      </h3>
      <slot name="actions">
        <button type="button" aria-label="More" class="grid size-12 place-items-center rounded-[var(--radius-md)] bg-muted" @click="emit('more')">
          <MoreVertical class="size-5" />
        </button>
      </slot>
    </div>
    <div class="flex h-60 gap-3" role="img" :aria-label="label">
      <div
        v-for="(it, i) in items"
        :key="it.bar.label"
        class="relative flex-1 overflow-hidden rounded-[var(--radius-xl)]"
        style="background-image: repeating-linear-gradient(45deg, transparent 0 5px, var(--muted) 5px 8px)"
      >
        <div
          class="absolute inset-x-0 bottom-0 flex flex-col justify-between rounded-[var(--radius-xl)] p-3"
          :style="{ height: `${it.height}%`, background: it.bg, color: it.fg }"
        >
          <slot name="bar" :bar="it.bar" :index="i" :text="it.text">
            <span class="truncate text-xs font-medium">{{ it.bar.label }}</span>
            <span class="rounded-[var(--radius-lg)] bg-white/30 py-2 text-center text-xl font-medium tabular-nums inset-ring-1 inset-ring-white/40">{{
              it.text
            }}</span>
          </slot>
        </div>
      </div>
    </div>
  </Card>
</template>
