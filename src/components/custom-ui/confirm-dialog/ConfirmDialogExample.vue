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
import { Trash2 } from 'lucide-vue-next'
import Badge from '@/components/ui/Badge.vue'
import Button from '@/components/ui/Button.vue'
import { confirm } from './index'

const files = ref(['Laporan Oktober.pdf', 'Laporan November.pdf', 'Rekap pasien.xlsx'])
const status = ref<{ text: string; variant: 'success' | 'secondary' } | null>(null)

async function hapus(name: string): Promise<void> {
  const ok = await confirm({ title: `Hapus ${name}?`, description: 'Data yang dihapus tidak bisa dikembalikan.', confirmText: 'Hapus', tone: 'destructive' })
  if (ok) files.value = files.value.filter((f) => f !== name)
  status.value = ok ? { text: `${name} dihapus`, variant: 'success' } : { text: 'Penghapusan dibatalkan', variant: 'secondary' }
}
async function simpan(): Promise<void> {
  const ok = await confirm({ title: 'Simpan perubahan?', confirmText: 'Simpan' })
  status.value = ok ? { text: 'Perubahan tersimpan', variant: 'success' } : { text: 'Tidak disimpan', variant: 'secondary' }
}
function reset(): void {
  files.value = ['Laporan Oktober.pdf', 'Laporan November.pdf', 'Rekap pasien.xlsx']
  status.value = null
}
</script>

<template>
  <div class="w-full max-w-sm space-y-3">
    <ul class="divide-y rounded-[var(--radius-lg)] inset-ring-1 inset-ring-border">
      <li v-for="f in files" :key="f" class="flex items-center justify-between gap-3 px-4 py-2.5 text-sm">
        <span class="truncate">{{ f }}</span>
        <Button variant="ghost" size="icon-sm" :aria-label="`Hapus ${f}`" @click="hapus(f)"><Trash2 /></Button>
      </li>
      <li v-if="!files.length" class="flex items-center justify-between px-4 py-2.5 text-sm text-muted-foreground">
        Semua file sudah dihapus <Button variant="outline" size="sm" @click="reset">Kembalikan contoh</Button>
      </li>
    </ul>
    <div class="flex items-center gap-3">
      <Button @click="simpan">Simpan</Button>
      <Badge v-if="status" :variant="status.variant" role="status">{{ status.text }}</Badge>
    </div>
  </div>
</template>
