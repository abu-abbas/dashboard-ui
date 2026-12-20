<script lang="ts">
export const meta = {
  title: 'Empty state',
  group: 'UI',
  description: 'Tampilan saat data kosong. Cukup `title`; deskripsi lewat prop, tombol aksi lewat slot `action`.',
  tokens: ['card', 'accent', 'border', 'muted-foreground', 'radius-xl'],
}
</script>

<script setup lang="ts">
import { Plus } from 'lucide-vue-next'
import Button from '@/components/ui/Button.vue'
import { EmptyState } from './index'
</script>

<template>
  <EmptyState class="w-full max-w-md" title="Belum ada data" description="Tambahkan data pertama Anda untuk mulai.">
    <template #action
      ><Button><Plus />Tambah data</Button></template
    >
  </EmptyState>
</template>
