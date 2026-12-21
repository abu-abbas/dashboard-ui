<script lang="ts">
export const meta = {
  title: 'Stat with sparkline',
  group: 'Widgets',
  description:
    'Label, big number, note and a smoothed sparkline. Angka, satuan, catatan, titik dan warna lewat props; ikon, nilai, catatan dan chart bisa diganti lewat slot.',
  tokens: ['chart-1', 'radius-xl', 'shadow-card'],
}
</script>

<script setup lang="ts">
import { Users, Wallet } from 'lucide-vue-next'
import StatSparkCard from './StatSparkCard.vue'
</script>

<template>
  <div class="grid w-full gap-4 md:grid-cols-2">
    <StatSparkCard
      label="Total patients"
      :value="1248"
      unit="patients"
      note="vs 1,197 last month"
      :icon="Users"
      :points="[30, 36, 34, 26, 28, 38, 36, 44, 52, 58]"
    />
    <StatSparkCard
      label="Revenue"
      :value="482000"
      prefix="Rp"
      locale="id-ID"
      compact
      :icon="Wallet"
      color="var(--chart-2)"
      :points="[12, 18, 15, 22, 20, 26, 31]"
    >
      <template #note><span class="text-success">+6.1%</span> vs Oktober</template>
    </StatSparkCard>
  </div>
</template>
