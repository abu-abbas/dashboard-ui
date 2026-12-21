<script setup lang="ts">
import { ref } from 'vue'
import { CalendarDays, CircleCheck, Container, Droplet, Loader, Thermometer, Users } from 'lucide-vue-next'
import Badge from '@/components/ui/Badge.vue'
import SegmentedTabs from '@/components/ui/SegmentedTabs.vue'
import { AdmissionsChart } from '@/components/custom-ui/admissions-chart'
import AreaChart from '@/components/dashboard/AreaChart.vue'
import { BedOccupancyCard } from '@/components/custom-ui/bed-occupancy-card'
import { ContainerList } from '@/components/custom-ui/container-list'
import { DataTable, type DataTableField } from '@/components/custom-ui/data-table'
import { EcgAnalysis } from '@/components/custom-ui/ecg-analysis'
import { FlatcarInfo } from '@/components/custom-ui/flatcar-info'
import { LiveVitals } from '@/components/custom-ui/live-vitals'
import { MonthlyPerformance } from '@/components/custom-ui/monthly-performance'
import { MetricTile } from '@/components/custom-ui/metric-tile'
import { PerformanceOverview } from '@/components/custom-ui/performance-overview'
import { RouteMap } from '@/components/custom-ui/route-map'
import SectionCards from '@/components/dashboard/SectionCards.vue'
import { StatSparkCard } from '@/components/custom-ui/stat-spark-card'
import * as sample from '@/data/dashboard-sample'

interface Row extends Record<string, unknown> {
  id: number
  header: string
  type: string
  status: 'Done' | 'In Process'
  target: number
  limit: number
  reviewer: string
}
const rows: Row[] = [
  { id: 1, header: 'Cover page', type: 'Cover page', status: 'In Process', target: 18, limit: 5, reviewer: 'Eddie Lake' },
  { id: 2, header: 'Table of contents', type: 'Table of contents', status: 'Done', target: 29, limit: 24, reviewer: 'Eddie Lake' },
  { id: 3, header: 'Executive summary', type: 'Narrative', status: 'Done', target: 10, limit: 13, reviewer: 'Eddie Lake' },
  { id: 4, header: 'Technical approach', type: 'Narrative', status: 'Done', target: 27, limit: 23, reviewer: 'Jamik Tashpulatov' },
  { id: 5, header: 'Design', type: 'Narrative', status: 'In Process', target: 2, limit: 16, reviewer: 'Jamik Tashpulatov' },
  { id: 6, header: 'Capabilities', type: 'Narrative', status: 'In Process', target: 20, limit: 8, reviewer: 'Jamik Tashpulatov' },
  { id: 7, header: 'Integration with existing systems', type: 'Narrative', status: 'In Process', target: 19, limit: 21, reviewer: 'Jamik Tashpulatov' },
  { id: 8, header: 'Innovation and Advantages', type: 'Narrative', status: 'Done', target: 25, limit: 26, reviewer: 'Assign reviewer' },
  { id: 9, header: "Overview of EMR's Innovative Solutions", type: 'Technical content', status: 'Done', target: 7, limit: 23, reviewer: 'Assign reviewer' },
  { id: 10, header: 'Advanced Algorithms and Machine Learning', type: 'Narrative', status: 'Done', target: 30, limit: 28, reviewer: 'Assign reviewer' },
]
const fields: DataTableField<Row>[] = [
  { key: 'header', label: 'Header', width: '260' },
  { key: 'type', label: 'Section type' },
  { key: 'status', label: 'Status' },
  { key: 'target', label: 'Target', align: 'right' },
  { key: 'limit', label: 'Limit', align: 'right' },
  { key: 'reviewer', label: 'Reviewer' },
]
type Tab = 'outline' | 'past' | 'people' | 'docs'
const tab = ref<Tab>('outline')
const tabs: { value: Tab; label: string }[] = [
  { value: 'outline', label: 'Outline' },
  { value: 'past', label: 'Past Performance' },
  { value: 'people', label: 'Key Personnel' },
  { value: 'docs', label: 'Focus Documents' },
]
const selected = ref<(string | number)[]>([])
</script>

<template>
  <div class="space-y-5 p-4 lg:p-6">
    <SectionCards />
    <div class="grid gap-5 lg:grid-cols-3">
      <div class="space-y-5">
        <StatSparkCard
          id="patients"
          label="Total patients"
          :value="1248"
          note="vs 1,197 last month"
          :icon="Users"
          :points="[30, 36, 34, 26, 28, 38, 36, 44, 52, 58]"
        />
        <BedOccupancyCard />
      </div>
      <LiveVitals class="lg:col-span-2" :value="72" note="normal 60–100" tag="Cardiology" :items="sample.vitals" />
    </div>
    <AdmissionsChart
      :labels="sample.admissionLabels"
      :series="sample.admissionSeries"
      :total="4566"
      total-caption="admissions in November"
      :target="100"
      :active="4"
      :flagged="{ 0: 1, 3: 0, 10: 1 }"
    />
    <EcgAnalysis
      subtitle="Rahim Ahmed · ECG #4821"
      :value="72"
      note="Recorded today, 10:24 AM"
      live-label="AI scan live"
      :badges="['25 mm/s · 10 mm/mV']"
      :annotations="sample.ecgAnnotations"
      :highlight="[56, 3]"
      scan-label="AI scanning…"
      :metrics="sample.ecgMetrics"
    />
    <MonthlyPerformance :series="sample.performanceSeries" :active="10" period="November 2026 · all departments" range-label="Jan – Nov 2026" />
    <h2 class="pt-2 text-xl font-semibold tracking-tight">Logistics overview</h2>
    <div class="grid gap-5 lg:grid-cols-3">
      <div class="space-y-5">
        <div class="grid grid-cols-2 gap-4">
          <MetricTile label="Container Health" :value="92" unit="%" :icon="Container" />
          <MetricTile label="Temperature" :value="22" symbol="°" unit="C" :icon="Thermometer" />
          <MetricTile label="Humidity" :value="48" unit="%" :icon="Droplet" />
          <MetricTile label="Last Inspection" value="May 18, 2024" :icon="CalendarDays" />
        </div>
        <FlatcarInfo flatcar-id="#BNSF270668" :rows="sample.flatcarRows" />
      </div>
      <div class="space-y-5 lg:col-span-2">
        <div class="grid gap-5 md:grid-cols-2"><PerformanceOverview :bars="sample.performanceBars" /><RouteMap :stops="sample.routeStops" /></div>
        <ContainerList />
      </div>
    </div>
    <AreaChart />
    <DataTable v-model="selected" :items="rows" :fields="fields" row-key="id" selectable>
      <template #toolbar><SegmentedTabs v-model="tab" :options="tabs" /></template>
      <template #cell(header)="{ value }"
        ><span class="font-semibold">{{ value }}</span></template
      >
      <template #cell(type)="{ value }"
        ><Badge variant="outline" class="text-muted-foreground">{{ value }}</Badge></template
      >
      <template #cell(status)="{ row }">
        <Badge variant="outline" class="text-muted-foreground"
          ><CircleCheck v-if="row.status === 'Done'" class="text-success" /><Loader v-else />{{ row.status }}</Badge
        >
      </template>
    </DataTable>
  </div>
</template>
