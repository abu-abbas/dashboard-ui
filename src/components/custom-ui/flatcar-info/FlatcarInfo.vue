<script setup lang="ts">
import type { Component } from 'vue'
import { MoreVertical, Network } from 'lucide-vue-next'
import Card from '@/components/ui/Card.vue'
import MetricValue from '@/components/ui/MetricValue.vue'
import FlatcarIllustration from './FlatcarIllustration.vue'
import type { ContainerTone, InfoRow } from './types'

defineOptions({ name: 'FlatcarInfo' })

withDefaults(
  defineProps<{
    title?: string
    icon?: Component
    /** Label di atas ID, mis. "Flatcar ID". */
    idLabel?: string
    /** ID yang ditampilkan dengan huruf mono, mis. "#BNSF270668". */
    flatcarId?: string
    rows?: InfoRow[]
    /** Kontainer atas dan bawah di ilustrasi; 'none' keduanya = gerbong kosong. */
    top?: ContainerTone
    bottom?: ContainerTone
    locale?: string
  }>(),
  {
    title: 'Flatcar Information',
    icon: () => Network,
    idLabel: 'Flatcar ID',
    flatcarId: undefined,
    rows: () => [],
    top: 'none',
    bottom: 'none',
    locale: undefined,
  },
)
const emit = defineEmits<{ more: [] }>()
defineSlots<{
  icon?: () => unknown
  title?: () => unknown
  actions?: () => unknown
  id?: () => unknown
  illustration?: () => unknown
  row?: (p: { row: InfoRow; index: number }) => unknown
  footer?: () => unknown
}>()
</script>

<template>
  <Card class="gap-4 p-5">
    <div class="flex items-center gap-3">
      <span class="grid size-12 place-items-center rounded-[var(--radius-md)] bg-muted">
        <slot name="icon"><component :is="icon" class="size-5" /></slot>
      </span>
      <h3 class="flex-1 text-lg font-semibold tracking-tight">
        <slot name="title">{{ title }}</slot>
      </h3>
      <slot name="actions">
        <button type="button" aria-label="More" class="grid size-10 place-items-center rounded-[var(--radius-md)] bg-muted" @click="emit('more')">
          <MoreVertical class="size-4" />
        </button>
      </slot>
    </div>
    <div v-if="flatcarId || $slots.id">
      <slot name="id">
        <p class="text-sm text-muted-foreground">{{ idLabel }}</p>
        <p class="mt-1 font-mono text-2xl font-semibold tracking-tight">{{ flatcarId }}</p>
      </slot>
    </div>
    <slot name="illustration"><FlatcarIllustration :top="top" :bottom="bottom" class="-my-2" /></slot>
    <ul v-if="rows.length" class="space-y-2">
      <li v-for="(r, i) in rows" :key="r.label" class="flex items-center justify-between gap-3 rounded-[var(--radius-lg)] bg-muted/70 px-4 py-3.5 text-sm">
        <slot name="row" :row="r" :index="i">
          <span class="flex items-center gap-2.5 text-muted-foreground"><component :is="r.icon" v-if="r.icon" class="size-4" />{{ r.label }}</span>
          <MetricValue
            :value="r.value"
            :unit="r.unit ? ` ${r.unit}` : undefined"
            :symbol="r.symbol"
            :decimals="r.decimals"
            :locale="locale"
            class="text-right font-medium"
          />
        </slot>
      </li>
    </ul>
    <slot name="footer" />
  </Card>
</template>
