<script setup lang="ts">
import { ScrollAreaCorner, ScrollAreaRoot, ScrollAreaViewport, type ScrollAreaRootProps } from 'reka-ui'
import { cn } from '@/lib/utils'
import ScrollBar from './ScrollBar.vue'

defineOptions({ name: 'ScrollArea' })

const props = withDefaults(
  defineProps<
    ScrollAreaRootProps & {
      class?: string
      /** Kelas untuk viewport, mis. padding atau max-height. */
      viewportClass?: string
      /** Arah scrollbar yang ditampilkan. */
      orientation?: 'vertical' | 'horizontal' | 'both'
      /** Sembunyikan scrollbar (konten tetap bisa digulir), mis. di sidebar yang diciutkan. */
      hideScrollbar?: boolean
    }
  >(),
  { class: undefined, viewportClass: undefined, orientation: 'vertical', type: 'hover', hideScrollbar: false },
)
</script>

<template>
  <ScrollAreaRoot
    data-slot="scroll-area"
    :type="props.type"
    :scroll-hide-delay="props.scrollHideDelay"
    :dir="props.dir"
    :class="cn('relative overflow-hidden', props.class)"
  >
    <ScrollAreaViewport
      data-slot="scroll-area-viewport"
      :class="cn('size-full rounded-[inherit] outline-none focus-visible:ring-2 focus-visible:ring-ring', props.viewportClass)"
    >
      <slot />
    </ScrollAreaViewport>
    <ScrollBar v-if="!hideScrollbar && orientation !== 'horizontal'" orientation="vertical" />
    <ScrollBar v-if="!hideScrollbar && orientation !== 'vertical'" orientation="horizontal" />
    <ScrollAreaCorner />
  </ScrollAreaRoot>
</template>
