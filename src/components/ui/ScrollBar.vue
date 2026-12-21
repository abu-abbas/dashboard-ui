<script setup lang="ts">
import { ScrollAreaScrollbar, ScrollAreaThumb } from 'reka-ui'
import { cn } from '@/lib/utils'

defineOptions({ name: 'ScrollBar' })

const props = withDefaults(defineProps<{ orientation?: 'vertical' | 'horizontal'; class?: string }>(), {
  orientation: 'vertical',
  class: undefined,
})
</script>

<template>
  <ScrollAreaScrollbar
    data-slot="scroll-area-scrollbar"
    :orientation="props.orientation"
    :class="
      cn(
        'flex touch-none p-px transition-colors select-none',
        props.orientation === 'vertical' && 'h-full w-2.5 border-l border-l-transparent',
        props.orientation === 'horizontal' && 'h-2.5 flex-col border-t border-t-transparent',
        props.class,
      )
    "
  >
    <ScrollAreaThumb data-slot="scroll-area-thumb" class="relative flex-1 rounded-full bg-muted-foreground/35 hover:bg-muted-foreground/55" />
  </ScrollAreaScrollbar>
</template>
