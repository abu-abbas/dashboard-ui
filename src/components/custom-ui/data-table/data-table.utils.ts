import type { DataTableSort } from './data-table.types'

/** Ambil nilai nested dengan path `a.b.c`. */
export function getPath(row: unknown, path: string): unknown {
  return path.split('.').reduce<unknown>((acc, key) => (acc && typeof acc === 'object' ? (acc as Record<string, unknown>)[key] : undefined), row)
}

/** Bandingkan dua nilai: angka secara numerik, selain itu sebagai string (locale-aware). `null`/`undefined` selalu di akhir. */
export function compareValues(a: unknown, b: unknown): number {
  const aNil = a === null || a === undefined
  const bNil = b === null || b === undefined
  if (aNil || bNil) return aNil === bNil ? 0 : aNil ? 1 : -1
  if (typeof a === 'number' && typeof b === 'number') return a - b
  return String(a).localeCompare(String(b), undefined, { numeric: true })
}

/** Urutkan salinan `items`; `sort === null` mengembalikan urutan asli. */
export function sortItems<T>(items: readonly T[], sort: DataTableSort | null): T[] {
  if (!sort) return [...items]
  const dir = sort.direction === 'asc' ? 1 : -1
  return [...items].sort((a, b) => compareValues(getPath(a, sort.key), getPath(b, sort.key)) * dir)
}

/** Siklus sort satu kolom: none -> asc -> desc -> none. */
export function nextSort(current: DataTableSort | null, key: string): DataTableSort | null {
  if (!current || current.key !== key) return { key, direction: 'asc' }
  return current.direction === 'asc' ? { key, direction: 'desc' } : null
}

export function pageCount(total: number, size: number): number {
  return Math.max(1, Math.ceil(total / Math.max(1, size)))
}

export function clampPage(page: number, count: number): number {
  return Math.min(Math.max(page, 0), count - 1)
}

export function pageSlice<T>(items: readonly T[], page: number, size: number): T[] {
  return items.slice(page * size, (page + 1) * size)
}
