<script setup lang="ts">
import { nextTick, onBeforeUnmount, ref, watch } from 'vue'
import { X } from 'lucide-vue-next'
import ScrollArea from '@/components/ui/ScrollArea.vue'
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
    /** `alertdialog` untuk konfirmasi yang menunggu jawaban. */
    role?: 'dialog' | 'alertdialog'
    /** Id elemen yang menjelaskan isi dialog (aria-describedby). */
    describedBy?: string
  }>(),
  { description: undefined, size: 'md', closeOnOverlay: true, hideClose: false, role: 'dialog', describedBy: undefined },
)
const open = defineModel<boolean>('open', { default: false })
defineSlots<{ default?: () => unknown; footer?: () => unknown; header?: () => unknown }>()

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
    // Fokus ke elemen bertanda data-autofocus (mis. tombol konfirmasi), kalau tidak ada ke panel.
    ;(panel.value?.querySelector<HTMLElement>('[data-autofocus]') ?? panel.value)?.focus()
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
        class="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4 backdrop-blur-sm"
        data-slot="modal-overlay"
        @click.self="props.closeOnOverlay && close()"
      >
        <div
          ref="panel"
          :role="role"
          aria-modal="true"
          :aria-label="title"
          :aria-describedby="describedBy"
          tabindex="-1"
          :class="
            cn(
              'flex max-h-[calc(100svh-2rem)] w-full flex-col gap-4 rounded-[var(--radius-xl)] bg-card p-6 text-card-foreground shadow-[var(--shadow-xl)] inset-ring-1 inset-ring-border/60 outline-none',
              sizes[size],
            )
          "
        >
          <header class="flex shrink-0 items-start justify-between gap-4">
            <slot v-if="$slots.header" name="header" />
            <div v-else class="space-y-1">
              <h2 class="text-lg font-semibold tracking-tight">{{ title }}</h2>
              <p v-if="description" class="text-sm text-muted-foreground">{{ description }}</p>
            </div>
            <button
              v-if="!hideClose"
              type="button"
              aria-label="Tutup"
              class="grid size-8 shrink-0 place-items-center rounded-[var(--radius-sm)] text-muted-foreground hover:bg-muted hover:text-foreground"
              @click="close"
            >
              <X class="size-4" />
            </button>
          </header>
          <ScrollArea v-if="$slots.default" class="-mx-6 min-h-0 flex-1" viewport-class="px-6 text-sm"><slot /></ScrollArea>
          <footer v-if="$slots.footer" class="flex shrink-0 flex-wrap justify-end gap-2"><slot name="footer" /></footer>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
