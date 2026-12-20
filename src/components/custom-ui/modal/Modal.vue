<script setup lang="ts">
import { nextTick, onBeforeUnmount, ref, watch } from 'vue'
import { X } from 'lucide-vue-next'
import { cn } from '@/lib/utils'

defineOptions({ name: 'Modal' })

const props = withDefaults(
  defineProps<{
    title: string
    description?: string
    size?: 'sm' | 'md' | 'lg'
    /** Tutup saat overlay diklik. */
    closeOnOverlay?: boolean
    hideClose?: boolean
  }>(),
  { description: undefined, size: 'md', closeOnOverlay: true, hideClose: false },
)
const open = defineModel<boolean>('open', { default: false })
defineSlots<{ default?: () => unknown; footer?: () => unknown }>()

const panel = ref<HTMLElement | null>(null)
const sizes = { sm: 'max-w-sm', md: 'max-w-lg', lg: 'max-w-3xl' } as const
const close = (): void => {
  open.value = false
}
const onKey = (e: KeyboardEvent): void => {
  if (e.key === 'Escape') close()
}
watch(open, async (on) => {
  if (on) {
    window.addEventListener('keydown', onKey)
    await nextTick()
    panel.value?.focus()
  } else window.removeEventListener('keydown', onKey)
})
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
</script>

<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition duration-200"
      enter-from-class="opacity-0"
      leave-active-class="transition duration-150"
      leave-to-class="opacity-0"
    >
      <div
        v-if="open"
        class="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-black/40 p-4 backdrop-blur-sm"
        data-slot="modal-overlay"
        @click.self="props.closeOnOverlay && close()"
      >
        <div
          ref="panel"
          role="dialog"
          aria-modal="true"
          :aria-label="title"
          tabindex="-1"
          :class="
            cn(
              'flex w-full flex-col gap-4 rounded-[var(--radius-xl)] bg-card p-6 text-card-foreground shadow-[var(--shadow-xl)] inset-ring-1 inset-ring-border/60 outline-none',
              sizes[size],
            )
          "
        >
          <header class="flex items-start justify-between gap-4">
            <div class="space-y-1">
              <h2 class="text-lg font-semibold tracking-tight">{{ title }}</h2>
              <p v-if="description" class="text-sm text-muted-foreground">{{ description }}</p>
            </div>
            <button
              v-if="!hideClose"
              type="button"
              aria-label="Tutup"
              class="grid size-8 shrink-0 place-items-center rounded-[var(--radius-sm)] text-muted-foreground hover:bg-accent hover:text-accent-foreground"
              @click="close"
            >
              <X class="size-4" />
            </button>
          </header>
          <div v-if="$slots.default" class="text-sm"><slot /></div>
          <footer v-if="$slots.footer" class="flex flex-wrap justify-end gap-2"><slot name="footer" /></footer>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
