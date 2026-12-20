<script setup lang="ts" generic="T extends Record<string, unknown>">
import { ElTableColumn } from 'element-plus'
import type { DataTableField } from './data-table.types'
import { getPath } from './data-table.utils'

defineOptions({ name: 'DataTableColumn' })

/** Subkomponen satu kolom. Slot `cell(<key>)` dan `header(<key>)` diteruskan dari DataTable. */
defineProps<{
  field: DataTableField<T>
  slots: Record<string, ((props: Record<string, unknown>) => unknown) | undefined>
}>()

const display = (row: T, f: DataTableField<T>): unknown => {
  const value = getPath(row, f.key)
  return f.formatter ? f.formatter(value, row) : value
}
</script>

<template>
  <ElTableColumn
    :prop="field.key"
    :label="field.label"
    :align="field.align ?? 'left'"
    :width="field.width"
    :sortable="field.sortable === false ? false : 'custom'"
    :min-width="field.width ? undefined : 120"
  >
    <template v-if="slots[`header(${field.key})`]" #header>
      <component :is="() => slots[`header(${field.key})`]!({ field })" />
    </template>
    <!-- Element Plus juga merender slot default tanpa `row` (hidden-columns) untuk registrasi; abaikan. -->
    <template #default="{ row }">
      <template v-if="row">
        <component :is="() => slots[`cell(${field.key})`]!({ row, value: getPath(row, field.key), field })" v-if="slots[`cell(${field.key})`]" />
        <template v-else>{{ display(row as T, field) }}</template>
      </template>
    </template>
  </ElTableColumn>
</template>
