<script setup lang="ts">
import { onBeforeUnmount, onMounted } from 'vue'
import { X } from 'lucide-vue-next'
import ScrollArea from './ScrollArea.vue'

const props = defineProps<{ open: boolean; title: string }>()
const emit = defineEmits<{ 'update:open': [value: boolean] }>()

function onKey(e: KeyboardEvent): void {
  if (e.key === 'Escape' && props.open) emit('update:open', false)
}
onMounted(() => window.addEventListener('keydown', onKey))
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
      <div v-if="open" class="fixed inset-0 z-40 bg-black/40" @click="emit('update:open', false)" />
    </Transition>
    <Transition
      enter-active-class="transition-transform duration-250 ease-out"
      enter-from-class="translate-x-full"
      leave-active-class="transition-transform duration-200 ease-in"
      leave-to-class="translate-x-full"
    >
      <aside
        v-if="open"
        role="dialog"
        aria-modal="true"
        :aria-label="title"
        class="fixed inset-y-0 right-0 z-50 flex w-full max-w-[22rem] flex-col bg-card text-card-foreground shadow-[var(--shadow-xl)]"
      >
        <header class="flex h-14 shrink-0 items-center justify-between border-b px-5">
          <h2 class="text-base font-semibold tracking-tight">{{ title }}</h2>
          <button
            type="button"
            aria-label="Close"
            class="grid size-8 place-items-center rounded-[var(--radius-sm)] text-muted-foreground hover:bg-muted hover:text-foreground"
            @click="emit('update:open', false)"
          >
            <X class="size-4" />
          </button>
        </header>
        <ScrollArea class="min-h-0 flex-1"><slot /></ScrollArea>
      </aside>
    </Transition>
  </Teleport>
</template>
