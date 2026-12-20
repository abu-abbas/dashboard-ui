<script setup lang="ts">
import { CalendarDays, Container, Droplet, Thermometer, Users } from 'lucide-vue-next'
import AdmissionsChart from '@/components/dashboard/AdmissionsChart.vue'
import AreaChart from '@/components/dashboard/AreaChart.vue'
import BedOccupancyCard from '@/components/dashboard/BedOccupancyCard.vue'
import ContainerList from '@/components/dashboard/ContainerList.vue'
import DataTable from '@/components/dashboard/DataTable.vue'
import EcgAnalysis from '@/components/dashboard/EcgAnalysis.vue'
import FlatcarInfo from '@/components/dashboard/FlatcarInfo.vue'
import LiveVitals from '@/components/dashboard/LiveVitals.vue'
import MonthlyPerformance from '@/components/dashboard/MonthlyPerformance.vue'
import MetricTile from '@/components/dashboard/MetricTile.vue'
import PerformanceOverview from '@/components/dashboard/PerformanceOverview.vue'
import RouteMap from '@/components/dashboard/RouteMap.vue'
import SectionCards from '@/components/dashboard/SectionCards.vue'
import StatSparkCard from '@/components/dashboard/StatSparkCard.vue'
</script>

<template>
  <div class="space-y-5 p-4 lg:p-6">
    <SectionCards />
    <div class="grid gap-5 lg:grid-cols-3">
      <div class="space-y-5">
        <StatSparkCard id="patients" label="Total patients" value="1,248" note="vs 1,197 last month" :icon="Users" :points="[30, 36, 34, 26, 28, 38, 36, 44, 52, 58]" />
        <BedOccupancyCard />
      </div>
      <LiveVitals class="lg:col-span-2" />
    </div>
    <AdmissionsChart />
    <EcgAnalysis />
    <MonthlyPerformance />
    <h2 class="pt-2 text-xl font-semibold tracking-tight">Logistics overview</h2>
    <div class="grid gap-5 lg:grid-cols-3">
      <div class="space-y-5">
        <div class="grid grid-cols-2 gap-4">
          <MetricTile label="Container Health" value="92%" :icon="Container" />
          <MetricTile label="Temperature" value="22°C" :icon="Thermometer" />
          <MetricTile label="Humidity" value="48%" :icon="Droplet" />
          <MetricTile label="Last Inspection" value="May 18, 2024" :icon="CalendarDays" />
        </div>
        <FlatcarInfo />
      </div>
      <div class="space-y-5 lg:col-span-2">
        <div class="grid gap-5 md:grid-cols-2"><PerformanceOverview /><RouteMap /></div>
        <ContainerList />
      </div>
    </div>
    <AreaChart />
    <DataTable />
  </div>
</template>
