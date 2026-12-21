<script setup lang="ts">
import { ref, useId, watch } from 'vue'
import { AlertTriangle, CircleHelp } from 'lucide-vue-next'
import Button from '@/components/ui/Button.vue'
import Modal from '../modal/Modal.vue'
import type { ConfirmAction, ConfirmTone } from './use-confirm'

defineOptions({ name: 'ConfirmDialog' })

const props = withDefaults(
  defineProps<{
    title: string
    description?: string
    confirmText?: string
    cancelText?: string
    tone?: ConfirmTone
    /** Aksi async yang dijalankan saat konfirmasi. Selama berjalan tombol memakai spinner dan dikunci; dialog tertutup setelah selesai, dan tetap terbuka dengan pesan kalau gagal. */
    action?: ConfirmAction
    /** Teks tombol selama aksi berjalan, mis. "Menghapus…". Default confirmText. */
    loadingText?: string
    /** Pesan saat aksi gagal. Default pesan dari error. */
    errorText?: string
    /** Mode terkontrol: tampilkan loading dari luar. */
    loading?: boolean
  }>(),
  {
    description: undefined,
    confirmText: 'Ya',
    cancelText: 'Batal',
    tone: 'default',
    action: undefined,
    loadingText: undefined,
    errorText: undefined,
    loading: false,
  },
)
const open = defineModel<boolean>('open', { default: false })
const emit = defineEmits<{ confirm: []; cancel: []; error: [error: unknown] }>()
const descId = useId()
const busy = ref(false)
const error = ref('')
watch(open, (v) => v && (error.value = ''))

const cancel = (): void => {
  if (busy.value || props.loading) return
  open.value = false
  emit('cancel')
}
const ok = async (): Promise<void> => {
  if (busy.value || props.loading) return
  if (props.action) {
    busy.value = true
    error.value = ''
    try {
      await props.action()
    } catch (e) {
      error.value = props.errorText ?? (e instanceof Error && e.message ? e.message : 'Aksi gagal. Coba lagi.')
      emit('error', e)
      return
    } finally {
      busy.value = false
    }
  }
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
    <template v-if="$slots.default || error" #default>
      <div class="space-y-2 pl-15">
        <slot />
        <p v-if="error" role="alert" class="rounded-[var(--radius-sm)] bg-destructive/10 px-3 py-2 text-sm text-destructive">{{ error }}</p>
      </div>
    </template>
    <template #footer>
      <Button variant="outline" :disabled="busy || loading" @click="cancel">{{ cancelText }}</Button>
      <Button :variant="tone === 'destructive' ? 'destructive' : 'default'" :loading="busy || loading" data-autofocus @click="ok">{{
        busy || loading ? (loadingText ?? confirmText) : confirmText
      }}</Button>
    </template>
  </Modal>
</template>
