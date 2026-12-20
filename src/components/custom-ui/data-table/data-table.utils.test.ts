import { describe, expect, it } from 'vitest'
import { clampPage, compareValues, getPath, nextSort, pageCount, pageSlice, sortItems } from './data-table.utils'

describe('data-table.utils', () => {
  it('getPath membaca nilai nested dan aman untuk path yang tidak ada', () => {
    expect(getPath({ a: { b: 3 } }, 'a.b')).toBe(3)
    expect(getPath({ a: null }, 'a.b')).toBeUndefined()
    expect(getPath(undefined, 'a')).toBeUndefined()
  })

  it('compareValues mengurutkan angka numerik dan menaruh nilai kosong di akhir', () => {
    expect(compareValues(2, 10)).toBeLessThan(0)
    expect(compareValues('item 2', 'item 10')).toBeLessThan(0)
    expect(compareValues(null, 1)).toBeGreaterThan(0)
    expect(compareValues(undefined, null)).toBe(0)
  })

  it('sortItems tidak memutasi array asli', () => {
    const rows = [{ n: 3 }, { n: 1 }, { n: 2 }]
    expect(sortItems(rows, { key: 'n', direction: 'asc' }).map((r) => r.n)).toEqual([1, 2, 3])
    expect(sortItems(rows, { key: 'n', direction: 'desc' }).map((r) => r.n)).toEqual([3, 2, 1])
    expect(sortItems(rows, null)).toEqual(rows)
    expect(rows.map((r) => r.n)).toEqual([3, 1, 2])
  })

  it('nextSort berputar asc -> desc -> none dan reset saat kolom berganti', () => {
    const asc = nextSort(null, 'a')
    expect(asc).toEqual({ key: 'a', direction: 'asc' })
    expect(nextSort(asc, 'a')).toEqual({ key: 'a', direction: 'desc' })
    expect(nextSort({ key: 'a', direction: 'desc' }, 'a')).toBeNull()
    expect(nextSort(asc, 'b')).toEqual({ key: 'b', direction: 'asc' })
  })

  it('pagination menghitung halaman dan potongan data', () => {
    expect(pageCount(0, 5)).toBe(1)
    expect(pageCount(11, 5)).toBe(3)
    expect(clampPage(9, 3)).toBe(2)
    expect(clampPage(-1, 3)).toBe(0)
    expect(pageSlice([1, 2, 3, 4, 5, 6, 7], 1, 3)).toEqual([4, 5, 6])
  })
})
