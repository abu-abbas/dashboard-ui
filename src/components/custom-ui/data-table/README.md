# DataTable

Tabel komposabel di atas **Element Plus Table**. Palet dasar `--el-*` dipetakan ke token design system (`card`, `border`, `muted`, `primary`, …) di `src/assets/element-plus.css`, dan variabel `--el-table-*` di `DataTable.vue` (pada `.data-table .el-table`), jadi ikut berubah saat skin, dark mode, dan shape diganti. `DataTable.theme.test.ts` mengecek warna hasil kaskade untuk skin Warm/Cool, terang dan gelap.

Prinsip custom-ui: pemakaian singkat dengan gaya default konsisten. Cukup `items` + `fields`; ubah tampilan lewat props atau slot.

```vue
<DataTable v-model="selected" :items="rows" :fields="fields" row-key="id" selectable>
  <template #toolbar>...</template>
  <template #cell(status)="{ row, value }">...</template>
  <template #header(target)="{ field }">...</template>
</DataTable>
```

## Props
| Prop | Tipe | Default | Keterangan |
|---|---|---|---|
| `items` | `T[]` | wajib | Data baris |
| `fields` | `DataTableField<T>[]` | wajib | `key`, `label`, `hidden`, `sortable`, `align`, `width`, `formatter` |
| `rowKey` | `string` | wajib | Field unik baris |
| `selectable` | `boolean` | `false` | Kolom checkbox |
| `pageSize` / `pageSizes` | `number` / `number[]` | `5` / `[5,10,20]` | Pagination |
| `emptyText` | `string` | `Tidak ada data.` | |

`v-model` = daftar `rowKey` terpilih. Event: `sort`.

## Slot
`toolbar`, `empty`, `cell(<key>)` (`row`, `value`, `field`), `header(<key>)` (`field`, `sort`).

## Struktur
`DataTable.vue` (utama), `DataTableColumn.vue` (satu kolom), `data-table.types.ts`, `data-table.utils.ts` (sort, path, pagination), `DataTableExample.vue`, tests, `index.ts`.
