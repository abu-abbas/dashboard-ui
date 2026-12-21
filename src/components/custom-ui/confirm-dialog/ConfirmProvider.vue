<script setup lang="ts">
import ConfirmDialog from './ConfirmDialog.vue'
import { confirmState, settleConfirm } from './use-confirm'

defineOptions({ name: 'ConfirmProvider' })
</script>

<template>
  <ConfirmDialog
    :open="confirmState.open"
    :title="confirmState.title"
    :description="confirmState.description"
    :confirm-text="confirmState.confirmText"
    :cancel-text="confirmState.cancelText"
    :tone="confirmState.tone"
    :action="confirmState.action"
    :loading-text="confirmState.loadingText"
    :error-text="confirmState.errorText"
    @confirm="settleConfirm(true)"
    @cancel="settleConfirm(false)"
  />
</template>
