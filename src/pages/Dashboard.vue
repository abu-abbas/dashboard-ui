<script setup lang="ts">
import AreaChart from '@/components/dashboard/AreaChart.vue'
import DataTable from '@/components/dashboard/DataTable.vue'
import SectionCards from '@/components/dashboard/SectionCards.vue'
</script>

<template>
  <div class="space-y-5 p-4 lg:p-6">
    <SectionCards />
    <AreaChart />
    <DataTable />
  </div>
</template>
