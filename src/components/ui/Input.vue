<script setup lang="ts">
import { cn } from '@/lib/utils'

defineProps<{ modelValue?: string; placeholder?: string; class?: string; disabled?: boolean }>()
defineEmits<{ 'update:modelValue': [value: string] }>()
</script>

<template>
  <input
    :value="modelValue"
    :placeholder="placeholder"
    :disabled="disabled"
    :class="
      cn(
        'h-11 w-full rounded-[var(--radius-md)] bg-card px-4 text-sm shadow-xs inset-ring-1 inset-ring-input placeholder:text-muted-foreground focus:outline-none focus:inset-ring-2 focus:inset-ring-ring focus:shadow-[var(--shadow-focus)] disabled:opacity-45',
        $props.class,
      )
    "
    @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
  />
</template>
