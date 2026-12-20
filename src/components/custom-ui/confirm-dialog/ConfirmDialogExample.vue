<script lang="ts">
export const meta = {
  title: 'Confirm dialog',
  group: 'UI',
  description:
    'Pengganti SweetAlert. Pasang `<ConfirmProvider />` sekali di App, lalu `await confirm({ title })` di mana saja. Atau pakai `<ConfirmDialog v-model:open>` langsung.',
  tokens: ['destructive', 'accent', 'card', 'radius-xl'],
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import Button from '@/components/ui/Button.vue'
import { confirm } from './index'

const result = ref('Belum ada keputusan')
async function hapus(): Promise<void> {
  const ok = await confirm({ title: 'Hapus data?', description: 'Data yang dihapus tidak bisa dikembalikan.', confirmText: 'Hapus', tone: 'destructive' })
  result.value = ok ? 'Dikonfirmasi' : 'Dibatalkan'
}
async function simpan(): Promise<void> {
  result.value = (await confirm({ title: 'Simpan perubahan?', confirmText: 'Simpan' })) ? 'Dikonfirmasi' : 'Dibatalkan'
}
</script>

<template>
  <div class="flex flex-wrap items-center gap-3">
    <Button variant="destructive" @click="hapus">Hapus</Button>
    <Button variant="outline" @click="simpan">Simpan</Button>
    <span class="text-sm text-muted-foreground">{{ result }}</span>
  </div>
</template>
