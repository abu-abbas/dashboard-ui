<script setup lang="ts">
import { computed, ref } from 'vue'
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, CircleCheck, Loader } from 'lucide-vue-next'
import Badge from '@/components/ui/Badge.vue'
import Button from '@/components/ui/Button.vue'
import Card from '@/components/ui/Card.vue'
import Checkbox from '@/components/ui/Checkbox.vue'
import SegmentedTabs from '@/components/ui/SegmentedTabs.vue'

interface Row { id: number; header: string; type: string; status: 'Done' | 'In Process'; target: number; limit: number; reviewer: string }
const rows: Row[] = [
  { id: 1, header: 'Cover page', type: 'Cover page', status: 'In Process', target: 18, limit: 5, reviewer: 'Eddie Lake' },
  { id: 2, header: 'Table of contents', type: 'Table of contents', status: 'Done', target: 29, limit: 24, reviewer: 'Eddie Lake' },
  { id: 3, header: 'Executive summary', type: 'Narrative', status: 'Done', target: 10, limit: 13, reviewer: 'Eddie Lake' },
  { id: 4, header: 'Technical approach', type: 'Narrative', status: 'Done', target: 27, limit: 23, reviewer: 'Jamik Tashpulatov' },
  { id: 5, header: 'Design', type: 'Narrative', status: 'In Process', target: 2, limit: 16, reviewer: 'Jamik Tashpulatov' },
  { id: 6, header: 'Capabilities', type: 'Narrative', status: 'In Process', target: 20, limit: 8, reviewer: 'Jamik Tashpulatov' },
  { id: 7, header: 'Integration with existing systems', type: 'Narrative', status: 'In Process', target: 19, limit: 21, reviewer: 'Jamik Tashpulatov' },
  { id: 8, header: 'Innovation and Advantages', type: 'Narrative', status: 'Done', target: 25, limit: 26, reviewer: 'Assign reviewer' },
  { id: 9, header: 'Overview of EMR\'s Innovative Solutions', type: 'Technical content', status: 'Done', target: 7, limit: 23, reviewer: 'Assign reviewer' },
  { id: 10, header: 'Advanced Algorithms and Machine Learning', type: 'Narrative', status: 'Done', target: 30, limit: 28, reviewer: 'Assign reviewer' },
]

type Tab = 'outline' | 'past' | 'people' | 'docs'
const tab = ref<Tab>('outline')
const tabs: { value: Tab; label: string }[] = [
  { value: 'outline', label: 'Outline' },
  { value: 'past', label: 'Past Performance' },
  { value: 'people', label: 'Key Personnel' },
  { value: 'docs', label: 'Focus Documents' },
]
const size = ref(5)
const page = ref(0)
const selected = ref<Set<number>>(new Set())

const pageCount = computed(() => Math.ceil(rows.length / size.value))
const visible = computed(() => rows.slice(page.value * size.value, (page.value + 1) * size.value))
const allOn = computed(() => visible.value.every((r) => selected.value.has(r.id)))
const someOn = computed(() => visible.value.some((r) => selected.value.has(r.id)))

function toggle(id: number, on: boolean): void {
  const next = new Set(selected.value)
  if (on) next.add(id)
  else next.delete(id)
  selected.value = next
}
function toggleAll(on: boolean): void {
  const next = new Set(selected.value)
  visible.value.forEach((r) => (on ? next.add(r.id) : next.delete(r.id)))
  selected.value = next
}
function go(p: number): void {
  page.value = Math.min(Math.max(p, 0), pageCount.value - 1)
}
</script>

<template>
  <Card class="gap-4">
    <div class="flex items-center justify-between gap-3 px-6">
      <SegmentedTabs v-model="tab" :options="tabs" />
      <Button variant="outline" size="sm">Add section</Button>
    </div>
    <div class="overflow-x-auto px-6">
      <table class="w-full text-sm">
        <thead>
          <tr class="border-b text-left text-xs font-semibold text-muted-foreground">
            <th class="w-10 py-3"><Checkbox :model-value="allOn" :indeterminate="someOn && !allOn" label="Select all" @update:model-value="toggleAll" /></th>
            <th class="py-3 pr-4">Header</th>
            <th class="py-3 pr-4">Section type</th>
            <th class="py-3 pr-4">Status</th>
            <th class="py-3 pr-4 text-right">Target</th>
            <th class="py-3 pr-4 text-right">Limit</th>
            <th class="py-3">Reviewer</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="r in visible" :key="r.id" class="border-b last:border-0 hover:bg-muted/60" :class="selected.has(r.id) && 'bg-accent/50'">
            <td class="py-3"><Checkbox :model-value="selected.has(r.id)" :label="`Select ${r.header}`" @update:model-value="toggle(r.id, $event)" /></td>
            <td class="max-w-64 truncate py-3 pr-4 font-semibold">{{ r.header }}</td>
            <td class="py-3 pr-4"><Badge variant="outline" class="text-muted-foreground">{{ r.type }}</Badge></td>
            <td class="py-3 pr-4">
              <Badge variant="outline" class="text-muted-foreground"><CircleCheck v-if="r.status === 'Done'" class="text-success" /><Loader v-else />{{ r.status }}</Badge>
            </td>
            <td class="py-3 pr-4 text-right tabular-nums">{{ r.target }}</td>
            <td class="py-3 pr-4 text-right tabular-nums">{{ r.limit }}</td>
            <td class="py-3" :class="r.reviewer === 'Assign reviewer' && 'text-muted-foreground'">{{ r.reviewer }}</td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="flex flex-wrap items-center justify-between gap-3 px-6 text-sm">
      <span class="text-muted-foreground">{{ selected.size }} of {{ rows.length }} row(s) selected.</span>
      <div class="flex items-center gap-4">
        <label class="flex items-center gap-2 font-medium">
          Rows per page
          <select v-model.number="size" class="h-8 rounded-[var(--radius-sm)] bg-card px-2 text-sm inset-ring-1 inset-ring-border" @change="page = 0">
            <option v-for="n in [5, 10]" :key="n" :value="n">{{ n }}</option>
          </select>
        </label>
        <span class="font-medium">Page {{ page + 1 }} of {{ pageCount }}</span>
        <div class="flex gap-1.5">
          <Button variant="outline" size="icon-sm" aria-label="First page" :disabled="page === 0" @click="go(0)"><ChevronsLeft /></Button>
          <Button variant="outline" size="icon-sm" aria-label="Previous page" :disabled="page === 0" @click="go(page - 1)"><ChevronLeft /></Button>
          <Button variant="outline" size="icon-sm" aria-label="Next page" :disabled="page >= pageCount - 1" @click="go(page + 1)"><ChevronRight /></Button>
          <Button variant="outline" size="icon-sm" aria-label="Last page" :disabled="page >= pageCount - 1" @click="go(pageCount - 1)"><ChevronsRight /></Button>
        </div>
      </div>
    </div>
  </Card>
</template>
