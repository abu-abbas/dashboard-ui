<script lang="ts">
export const meta = {
  title: 'Modal',
  group: 'UI',
  description: 'Dialog dengan overlay blur. Cukup `v-model:open` dan `title`; isi lewat slot default, aksi lewat slot `footer`.',
  tokens: ['card', 'radius-xl', 'shadow-xl', 'muted-foreground'],
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import Button from '@/components/ui/Button.vue'
import { Modal } from './index'

const open = ref(false)
</script>

<template>
  <div>
    <Button @click="open = true">Buka modal</Button>
    <Modal v-model:open="open" title="Edit profil" description="Perubahan tersimpan setelah Anda menekan Simpan.">
      Isi modal bebas lewat slot. Klik overlay atau tekan Esc untuk menutup.
      <template #footer>
        <Button variant="outline" @click="open = false">Batal</Button>
        <Button @click="open = false">Simpan</Button>
      </template>
    </Modal>
  </div>
</template>
