<script setup lang="ts">
import { cn } from '@/lib/utils'
defineProps<{ class?: string }>()
</script>

<template>
  <div
    :class="
      cn(
        '@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-x-3 gap-y-1.5 px-6 has-data-[slot=card-action]:grid-cols-[minmax(0,1fr)_auto]',
        $props.class,
      )
    "
  >
    <slot />
  </div>
</template>
