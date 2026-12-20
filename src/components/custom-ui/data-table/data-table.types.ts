export type SortDirection = 'asc' | 'desc'
export type TableAlign = 'left' | 'center' | 'right'

export interface DataTableSort {
  key: string
  direction: SortDirection
}

/** Konfigurasi satu kolom. Cell dan header bisa di-override lewat slot `cell(key)` dan `header(key)`. */
export interface DataTableField<T = Record<string, unknown>> {
  key: string
  label: string
  hidden?: boolean
  sortable?: boolean
  align?: TableAlign
  width?: string
  formatter?: (value: unknown, row: T) => string | number
}

export type DataTableRowKey = string | number
