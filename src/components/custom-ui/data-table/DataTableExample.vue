<script lang="ts">
export const meta = {
  title: 'Data table',
  group: 'Widgets',
  description: 'Tabel komposabel: konfigurasi lewat `fields`, override cell/header lewat slot, sort, pagination, dan selection.',
  tokens: ['card', 'muted', 'accent', 'radius-xl', 'success'],
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { CircleCheck, Loader } from 'lucide-vue-next'
import Badge from '@/components/ui/Badge.vue'
import { DataTable, type DataTableField } from './index'

interface Row extends Record<string, unknown> {
  id: number
  header: string
  type: string
  status: 'Done' | 'In Process'
  target: number
  reviewer: string
}

const items: Row[] = [
  { id: 1, header: 'Cover page', type: 'Cover page', status: 'In Process', target: 18, reviewer: 'Eddie Lake' },
  { id: 2, header: 'Table of contents', type: 'Table of contents', status: 'Done', target: 29, reviewer: 'Eddie Lake' },
  { id: 3, header: 'Executive summary', type: 'Narrative', status: 'Done', target: 10, reviewer: 'Eddie Lake' },
  { id: 4, header: 'Technical approach', type: 'Narrative', status: 'Done', target: 27, reviewer: 'Jamik Tashpulatov' },
  { id: 5, header: 'Design', type: 'Narrative', status: 'In Process', target: 2, reviewer: 'Jamik Tashpulatov' },
  { id: 6, header: 'Capabilities', type: 'Narrative', status: 'In Process', target: 20, reviewer: 'Jamik Tashpulatov' },
]
const fields: DataTableField<Row>[] = [
  { key: 'header', label: 'Header' },
  { key: 'type', label: 'Section type' },
  { key: 'status', label: 'Status' },
  { key: 'target', label: 'Target', align: 'right' },
  { key: 'reviewer', label: 'Reviewer' },
]
const selected = ref<(string | number)[]>([])
</script>

<template>
  <DataTable v-model="selected" class="w-full" :items="items" :fields="fields" row-key="id" selectable :page-size="5">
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
</template>
