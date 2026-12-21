<script setup lang="ts" generic="T extends Record<string, unknown>">
import { computed, ref, useSlots, watch } from 'vue'
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-vue-next'
import Button from '@/components/ui/Button.vue'
import Card from '@/components/ui/Card.vue'
import Checkbox from '@/components/ui/Checkbox.vue'
import { ElTable, ElTableColumn } from 'element-plus'
import 'element-plus/theme-chalk/base.css'
import 'element-plus/theme-chalk/el-table.css'
import 'element-plus/theme-chalk/el-table-column.css'
import 'element-plus/theme-chalk/el-scrollbar.css'
import 'element-plus/theme-chalk/el-checkbox.css'
import 'element-plus/theme-chalk/el-popper.css'
import 'element-plus/theme-chalk/el-tooltip.css'
import 'element-plus/theme-chalk/el-icon.css'
import DataTableColumn from './DataTableColumn.vue'
import type { DataTableField, DataTableRowKey, DataTableSort } from './data-table.types'
import { clampPage, pageCount, pageSlice, sortItems } from './data-table.utils'

defineOptions({ name: 'DataTable' })

const props = withDefaults(
  defineProps<{
    items: T[]
    fields: DataTableField<T>[]
    /** Field unik tiap baris; dipakai untuk selection dan `:key`. */
    rowKey: string
    selectable?: boolean
    pageSize?: number
    pageSizes?: number[]
    emptyText?: string
  }>(),
  { selectable: false, pageSize: 5, pageSizes: () => [5, 10, 20], emptyText: 'Tidak ada data.' },
)

/** Daftar `rowKey` baris yang dipilih (v-model). */
const selected = defineModel<DataTableRowKey[]>({ default: () => [] })
const emit = defineEmits<{ sort: [sort: DataTableSort | null] }>()

defineSlots<{
  toolbar?: () => unknown
  empty?: () => unknown
  [name: `cell(${string})`]: (props: { row: T; value: unknown; field: DataTableField<T> }) => unknown
  [name: `header(${string})`]: (props: { field: DataTableField<T>; sort: DataTableSort | null }) => unknown
}>()

const sort = ref<DataTableSort | null>(null)
const size = ref(props.pageSize)
const page = ref(0)

const visibleFields = computed(() => props.fields.filter((f) => !f.hidden))
const sorted = computed(() => sortItems(props.items, sort.value))
const count = computed(() => pageCount(sorted.value.length, size.value))
const rows = computed(() => pageSlice(sorted.value, page.value, size.value))
const keyOf = (row: T): DataTableRowKey => row[props.rowKey] as DataTableRowKey

const allOn = computed(() => rows.value.length > 0 && rows.value.every((r) => selected.value.includes(keyOf(r))))
const someOn = computed(() => rows.value.some((r) => selected.value.includes(keyOf(r))))

watch([() => props.items.length, size], () => (page.value = clampPage(page.value, count.value)))

const slotMap = useSlots() as Record<string, ((props: Record<string, unknown>) => unknown) | undefined>

/** Event `sort-change` dari ElTable (mode custom): none -> asc -> desc. */
function onSortChange(e: { prop: string | null; order: 'ascending' | 'descending' | null }): void {
  sort.value = e.prop && e.order ? { key: e.prop, direction: e.order === 'ascending' ? 'asc' : 'desc' } : null
  page.value = 0
  emit('sort', sort.value)
}
function toggleRow(row: T, on: boolean): void {
  const key = keyOf(row)
  selected.value = on ? [...new Set([...selected.value, key])] : selected.value.filter((k) => k !== key)
}
function toggleAll(on: boolean): void {
  const keys = rows.value.map(keyOf)
  selected.value = on ? [...new Set([...selected.value, ...keys])] : selected.value.filter((k) => !keys.includes(k))
}
</script>

<template>
  <Card class="gap-4">
    <div v-if="$slots.toolbar" class="flex flex-wrap items-center justify-between gap-3 px-6"><slot name="toolbar" /></div>
    <div class="data-table px-6">
      <ElTable
        :data="rows"
        :row-key="rowKey"
        :empty-text="emptyText"
        :row-class-name="({ row }) => (selected.includes(keyOf(row as T)) ? 'is-selected' : '')"
        @sort-change="onSortChange"
      >
        <ElTableColumn v-if="selectable" width="48">
          <template #header><Checkbox :model-value="allOn" :indeterminate="someOn && !allOn" label="Pilih semua" @update:model-value="toggleAll" /></template>
          <template #default="{ row }"
            ><Checkbox
              v-if="row"
              :model-value="selected.includes(keyOf(row as T))"
              :label="`Pilih baris ${keyOf(row as T)}`"
              @update:model-value="toggleRow(row as T, $event)"
          /></template>
        </ElTableColumn>
        <DataTableColumn v-for="f in visibleFields" :key="f.key" :field="f" :slots="slotMap" />
        <template #empty
          ><slot name="empty">{{ emptyText }}</slot></template
        >
      </ElTable>
    </div>
    <div class="flex flex-wrap items-center justify-between gap-3 px-6 text-sm">
      <span class="text-muted-foreground">{{ selectable ? `${selected.length} dari ${items.length} baris dipilih.` : `${items.length} baris.` }}</span>
      <div class="flex items-center gap-4">
        <label class="flex items-center gap-2 font-medium">
          Baris per halaman
          <select v-model.number="size" class="h-8 rounded-[var(--radius-sm)] bg-card px-2 text-sm inset-ring-1 inset-ring-border" @change="page = 0">
            <option v-for="n in pageSizes" :key="n" :value="n">{{ n }}</option>
          </select>
        </label>
        <span class="font-medium">Halaman {{ page + 1 }} dari {{ count }}</span>
        <div class="flex gap-1.5">
          <Button variant="outline" size="icon-sm" aria-label="Halaman pertama" :disabled="page === 0" @click="page = 0"><ChevronsLeft /></Button>
          <Button variant="outline" size="icon-sm" aria-label="Halaman sebelumnya" :disabled="page === 0" @click="page = clampPage(page - 1, count)"
            ><ChevronLeft
          /></Button>
          <Button variant="outline" size="icon-sm" aria-label="Halaman berikutnya" :disabled="page >= count - 1" @click="page = clampPage(page + 1, count)"
            ><ChevronRight
          /></Button>
          <Button variant="outline" size="icon-sm" aria-label="Halaman terakhir" :disabled="page >= count - 1" @click="page = count - 1"
            ><ChevronsRight
          /></Button>
        </div>
      </div>
    </div>
  </Card>
</template>

<style>
/*
 * Palet dasar --el-* sudah dipetakan ke token di src/assets/element-plus.css.
 * Variabel --el-table-* didefinisikan Element Plus langsung di `.el-table`, jadi harus ditimpa di
 * elemen itu juga (bukan di pembungkus): `.data-table .el-table` lebih spesifik dari `.el-table`.
 */
.data-table .el-table {
  --el-table-bg-color: transparent;
  --el-table-tr-bg-color: transparent;
  --el-table-header-bg-color: transparent;
  --el-table-expanded-cell-bg-color: transparent;
  --el-table-header-text-color: var(--muted-foreground);
  --el-table-text-color: var(--foreground);
  --el-table-border-color: var(--border);
  --el-table-border: 1px solid var(--border);
  --el-table-row-hover-bg-color: color-mix(in oklab, var(--muted) 60%, transparent);
  --el-table-current-row-bg-color: color-mix(in oklab, var(--accent) 50%, transparent);
  --el-table-fixed-box-shadow: var(--shadow-sm);
  --el-font-size-base: 14px;
  font-family: inherit;
}
/* Sama: `.el-scrollbar` mendefinisikan variabelnya sendiri di elemennya. */
.data-table .el-scrollbar {
  --el-scrollbar-bg-color: var(--muted-foreground);
  --el-scrollbar-opacity: 0.35;
  --el-scrollbar-hover-bg-color: var(--muted-foreground);
  --el-scrollbar-hover-opacity: 0.55;
}
/* Element Plus menulis putih langsung (tanpa variabel) untuk patch kolom fixed kanan. */
.data-table .el-table .el-table__fixed-right-patch {
  background: var(--card);
}
.data-table .el-table::before {
  display: none;
}
.data-table .el-table th.el-table__cell {
  font-weight: 600;
  font-size: 12px;
  user-select: none;
}
.data-table .el-table th.el-table__cell > .cell {
  padding-inline: 0 12px;
}
.data-table .el-table td.el-table__cell > .cell {
  padding-inline: 0 12px;
}
.data-table .el-table tr.is-selected > td.el-table__cell {
  background: var(--el-table-current-row-bg-color);
}
.data-table .el-table .caret-wrapper .sort-caret.ascending {
  border-bottom-color: var(--muted-foreground);
}
.data-table .el-table .caret-wrapper .sort-caret.descending {
  border-top-color: var(--muted-foreground);
}
.data-table .el-table .ascending .sort-caret.ascending {
  border-bottom-color: var(--primary);
}
.data-table .el-table .descending .sort-caret.descending {
  border-top-color: var(--primary);
}
.data-table .el-table__empty-text {
  color: var(--muted-foreground);
}
</style>
