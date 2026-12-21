<script setup lang="ts">
import { Check, Minus } from 'lucide-vue-next'

withDefaults(defineProps<{ modelValue?: boolean; indeterminate?: boolean; label?: string }>(), { modelValue: false, indeterminate: false, label: undefined })
defineEmits<{ 'update:modelValue': [value: boolean] }>()
</script>

<template>
  <button
    type="button"
    role="checkbox"
    :aria-checked="indeterminate ? 'mixed' : modelValue"
    :aria-label="label"
    class="inline-flex size-5 shrink-0 items-center justify-center rounded-[6px] bg-card text-primary-foreground inset-ring-2 inset-ring-input transition-colors dark:inset-ring-muted-foreground/60 data-[on=true]:bg-primary data-[on=true]:inset-ring-primary"
    :data-on="modelValue || indeterminate"
    @click="$emit('update:modelValue', !modelValue)"
  >
    <Minus v-if="indeterminate" class="size-3.5" />
    <Check v-else-if="modelValue" class="size-3.5" />
  </button>
</template>
