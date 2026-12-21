<script lang="ts">
export const meta = {
  title: 'Scroll area',
  description: 'Pengganti scroll native: scrollbar tipis yang muncul saat hover atau scroll. Dipakai di sidebar, Sheet, Modal dan blok kode.',
  tokens: ['muted-foreground', 'border', 'radius-lg'],
}
</script>

<script setup lang="ts">
import ScrollArea from '@/components/ui/ScrollArea.vue'

const rows = Array.from({ length: 24 }, (_, i) => `Pasien ${String(i + 1).padStart(2, '0')}`)
</script>

<template>
  <div class="flex flex-wrap gap-6">
    <ScrollArea class="h-56 w-48 rounded-[var(--radius-lg)] inset-ring-1 inset-ring-border">
      <ul class="p-3 text-sm">
        <li v-for="r in rows" :key="r" class="border-b py-2 last:border-0">{{ r }}</li>
      </ul>
    </ScrollArea>
    <ScrollArea orientation="horizontal" class="w-64 rounded-[var(--radius-lg)] inset-ring-1 inset-ring-border">
      <div class="flex gap-3 p-3">
        <span v-for="r in rows.slice(0, 10)" :key="r" class="shrink-0 rounded-[var(--radius-md)] bg-muted px-3 py-6 text-sm">{{ r }}</span>
      </div>
    </ScrollArea>
  </div>
</template>
