<script setup lang="ts">
import { AlertTriangle, CircleHelp } from 'lucide-vue-next'
import Button from '@/components/ui/Button.vue'
import Modal from '../modal/Modal.vue'
import type { ConfirmTone } from './use-confirm'

defineOptions({ name: 'ConfirmDialog' })

withDefaults(defineProps<{ title: string; description?: string; confirmText?: string; cancelText?: string; tone?: ConfirmTone }>(), {
  description: undefined,
  confirmText: 'Ya',
  cancelText: 'Batal',
  tone: 'default',
})
const open = defineModel<boolean>('open', { default: false })
const emit = defineEmits<{ confirm: []; cancel: [] }>()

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
  <Modal :open="open" :title="title" size="sm" hide-close :close-on-overlay="false" @update:open="(v) => !v && cancel()">
    <div class="flex gap-3">
      <span
        class="grid size-10 shrink-0 place-items-center rounded-full"
        :class="tone === 'destructive' ? 'bg-destructive/10 text-destructive' : 'bg-accent text-accent-foreground'"
      >
        <AlertTriangle v-if="tone === 'destructive'" class="size-5" /><CircleHelp v-else class="size-5" />
      </span>
      <p class="text-muted-foreground">{{ description }}<slot /></p>
    </div>
    <template #footer>
      <Button variant="outline" @click="cancel">{{ cancelText }}</Button>
      <Button :variant="tone === 'destructive' ? 'destructive' : 'default'" @click="ok">{{ confirmText }}</Button>
    </template>
  </Modal>
</template>
