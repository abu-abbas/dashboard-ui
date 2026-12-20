<script setup lang="ts" generic="T extends string">
import { cn } from '@/lib/utils'

withDefaults(defineProps<{ modelValue: T; options: { value: T; label: string }[]; class?: string; solid?: boolean }>(), { class: undefined, solid: false })
defineEmits<{ 'update:modelValue': [value: T] }>()
</script>

<template>
  <div role="tablist" :class="cn('inline-flex items-center gap-0.5 rounded-[var(--radius-button)] bg-muted p-1', $props.class)">
    <button
      v-for="o in options"
      :key="o.value"
      type="button"
      role="tab"
      :aria-selected="modelValue === o.value"
      class="h-8 rounded-[calc(var(--radius-button)-4px)] px-3.5 text-xs font-semibold text-muted-foreground transition-colors hover:text-foreground"
      :class="
        solid
          ? 'aria-selected:bg-panel aria-selected:text-panel-foreground'
          : 'aria-selected:bg-card aria-selected:text-foreground aria-selected:shadow-[var(--shadow-sm)]'
      "
      @click="$emit('update:modelValue', o.value)"
    >
      {{ o.label }}
    </button>
  </div>
</template>
