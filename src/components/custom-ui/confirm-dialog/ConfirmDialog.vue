<script setup lang="ts">
import { useId } from 'vue'
import { AlertTriangle, CircleHelp } from 'lucide-vue-next'
import Button from '@/components/ui/Button.vue'
import Modal from '../modal/Modal.vue'
import type { ConfirmTone } from './use-confirm'

defineOptions({ name: 'ConfirmDialog' })

const props = withDefaults(defineProps<{ title: string; description?: string; confirmText?: string; cancelText?: string; tone?: ConfirmTone }>(), {
  description: undefined,
  confirmText: 'Ya',
  cancelText: 'Batal',
  tone: 'default',
})
const open = defineModel<boolean>('open', { default: false })
const emit = defineEmits<{ confirm: []; cancel: [] }>()
const descId = useId()

const cancel = (): void => {
  open.value = false
  emit('cancel')
}
const ok = (): void => {
  open.value = false
  emit('confirm')
}
</script>

<template>
  <Modal
    :open="open"
    :title="title"
    size="sm"
    role="alertdialog"
    :described-by="props.description ? descId : undefined"
    hide-close
    :close-on-overlay="false"
    @update:open="(v) => !v && cancel()"
  >
    <template #header>
      <div class="flex gap-4" :class="props.description ? 'items-start' : 'items-center'" data-slot="confirm-header">
        <span
          class="grid size-11 shrink-0 place-items-center rounded-full"
          :class="tone === 'destructive' ? 'bg-destructive/10 text-destructive' : 'bg-accent text-accent-foreground'"
          aria-hidden="true"
        >
          <AlertTriangle v-if="tone === 'destructive'" class="size-5" /><CircleHelp v-else class="size-5" />
        </span>
        <div class="min-w-0 space-y-1" :class="props.description && 'pt-0.5'">
          <h2 class="text-lg font-semibold leading-snug tracking-tight">{{ title }}</h2>
          <p v-if="props.description" :id="descId" class="text-sm text-muted-foreground">{{ props.description }}</p>
        </div>
      </div>
    </template>
    <template v-if="$slots.default" #default
      ><div class="pl-15"><slot /></div
    ></template>
    <template #footer>
      <Button variant="outline" @click="cancel">{{ cancelText }}</Button>
      <Button :variant="tone === 'destructive' ? 'destructive' : 'default'" data-autofocus @click="ok">{{ confirmText }}</Button>
    </template>
  </Modal>
</template>
