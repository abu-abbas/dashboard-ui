<script setup lang="ts">
import type { Component } from 'vue'
import { ArrowUpRight } from 'lucide-vue-next'
import Card from '@/components/ui/Card.vue'
import MetricValue from '@/components/ui/MetricValue.vue'

defineOptions({ name: 'MetricTile' })

withDefaults(
  defineProps<{
    label: string
    /** Angka (diformat) atau teks apa adanya. */
    value: number | string
    /** Satuan, mis. 'C' atau 'F'. */
    unit?: string
    /** Simbol sebelum satuan, mis. '°'. */
    symbol?: string
    prefix?: string
    decimals?: number
    /** Singkat angka besar: 2500 → 2.5K / 2,5 rb. */
    compact?: boolean | 'short' | 'long'
    locale?: string
    icon?: Component
    /** Label tombol panah untuk pembaca layar. Default "Open <label>". */
    actionLabel?: string
    /** Sembunyikan tombol panah. */
    hideAction?: boolean
  }>(),
  {
    unit: undefined,
    symbol: undefined,
    prefix: undefined,
    decimals: undefined,
    compact: false,
    locale: undefined,
    icon: undefined,
    actionLabel: undefined,
    hideAction: false,
  },
)
const emit = defineEmits<{ action: [] }>()
defineSlots<{
  icon?: () => unknown
  action?: () => unknown
  label?: () => unknown
  value?: () => unknown
  default?: () => unknown
}>()
</script>

<template>
  <Card class="gap-5 p-5">
    <div class="flex items-center justify-between">
      <span class="grid size-12 place-items-center rounded-[var(--radius-md)] bg-muted">
        <slot name="icon"><component :is="icon" v-if="icon" class="size-5" /></slot>
      </span>
      <slot name="action">
        <button
          v-if="!hideAction"
          type="button"
          :aria-label="actionLabel ?? `Open ${label}`"
          class="grid size-12 place-items-center rounded-[var(--radius-md)] inset-ring-1 inset-ring-border transition-colors hover:bg-muted"
          @click="emit('action')"
        >
          <ArrowUpRight class="size-5" />
        </button>
      </slot>
    </div>
    <div>
      <p class="text-base">
        <slot name="label">{{ label }}</slot>
      </p>
      <p class="mt-2 text-[1.5rem] font-semibold leading-tight tracking-[-0.02em]">
        <slot name="value"
          ><MetricValue :value="value" :unit="unit" :symbol="symbol" :prefix="prefix" :decimals="decimals" :compact="compact" :locale="locale"
        /></slot>
      </p>
      <slot />
    </div>
  </Card>
</template>
