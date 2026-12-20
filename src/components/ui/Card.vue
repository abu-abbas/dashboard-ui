<script setup lang="ts">
import { cn } from '@/lib/utils'
defineProps<{ class?: string }>()
</script>

<template>
  <div
    :class="
      cn(
        'flex flex-col gap-5 rounded-[var(--radius-xl)] bg-card py-6 text-card-foreground shadow-[var(--shadow-card)] inset-ring-1 inset-ring-border/60',
        $props.class,
      )
    "
  >
    <slot />
  </div>
</template>
