<script setup lang="ts">
defineProps<{ modelValue: boolean; label?: string }>()
defineEmits<{ 'update:modelValue': [value: boolean] }>()
</script>

<template>
  <button
    type="button"
    role="switch"
    :aria-checked="modelValue"
    :aria-label="label"
    class="relative inline-flex h-6 w-11 shrink-0 items-center rounded-full bg-muted shadow-[var(--shadow-inner)] inset-ring-1 inset-ring-border transition-colors data-[on=true]:bg-primary"
    :data-on="modelValue"
    @click="$emit('update:modelValue', !modelValue)"
  >
    <span
      class="pointer-events-none block size-[18px] translate-x-[3px] rounded-full bg-card shadow-[var(--shadow-sm)] transition-transform"
      :class="modelValue && 'translate-x-[23px]'"
    />
  </button>
</template>
