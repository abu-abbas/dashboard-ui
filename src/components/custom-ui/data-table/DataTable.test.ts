import { flushPromises, mount } from '@vue/test-utils'
import { h } from 'vue'
import { describe, expect, it } from 'vitest'
import DataTable from './DataTable.vue'
import type { DataTableField } from './data-table.types'

type Row = { id: number; name: string; score: number } & Record<string, unknown>
const items: Row[] = Array.from({ length: 7 }, (_, i) => ({ id: i + 1, name: `Item ${i + 1}`, score: (i * 7) % 5 }))
const fields: DataTableField[] = [
  { key: 'name', label: 'Nama' },
  { key: 'score', label: 'Skor', align: 'right', formatter: (v: unknown) => `${v} pt` },
]
const mountTable = async (extra: Record<string, unknown> = {}, slots: Record<string, unknown> = {}) => {
  const wrapper = mount(DataTable, { props: { items, fields, rowKey: 'id', pageSize: 5, ...extra }, slots: slots as never })
  await flushPromises()
  return wrapper
}

describe('DataTable', () => {
  it('merender header dan baris sesuai pageSize', async () => {
    const wrapper = await mountTable()
    expect(wrapper.findAll('thead th')).toHaveLength(2)
    expect(wrapper.findAll('tbody tr')).toHaveLength(5)
    expect(wrapper.text()).toContain('Halaman 1 dari 2')
  })

  it('memakai formatter untuk tampilan nilai', async () => {
    expect((await mountTable()).text()).toContain('0 pt')
  })

  it('menyembunyikan field hidden', async () => {
    const wrapper = await mountTable({ fields: [...fields, { key: 'id', label: 'ID', hidden: true }] })
    expect(wrapper.findAll('thead th')).toHaveLength(2)
  })

  it('mengurutkan saat header diklik dan memancarkan event sort', async () => {
    const wrapper = await mountTable()
    await wrapper.findAll('thead th')[1]!.trigger('click')
    expect(wrapper.emitted('sort')![0]).toEqual([{ key: 'score', direction: 'asc' }])
    await wrapper.findAll('thead th')[1]!.trigger('click')
    expect(wrapper.emitted('sort')![1]).toEqual([{ key: 'score', direction: 'desc' }])
    await wrapper.findAll('thead th')[1]!.trigger('click')
    expect(wrapper.emitted('sort')![2]).toEqual([null])
  })

  it('berpindah halaman', async () => {
    const wrapper = await mountTable()
    await wrapper.find('[aria-label="Halaman berikutnya"]').trigger('click')
    expect(wrapper.text()).toContain('Halaman 2 dari 2')
    expect(wrapper.findAll('tbody tr')).toHaveLength(2)
  })

  it('mendukung slot cell(key)', async () => {
    const wrapper = await mountTable({}, { 'cell(name)': ({ value }: { value: unknown }) => h('b', { class: 'custom' }, `${value}!`) })
    expect(wrapper.find('tbody b.custom').text()).toBe('Item 1!')
  })

  it('selection memperbarui v-model', async () => {
    const wrapper = await mountTable({ selectable: true, 'onUpdate:modelValue': (v: unknown) => wrapper.setProps({ modelValue: v as number[] }) })
    await wrapper.findAll('tbody [role="checkbox"]')[0]!.trigger('click')
    expect(wrapper.emitted('update:modelValue')![0]).toEqual([[1]])
    await wrapper.find('thead [role="checkbox"]').trigger('click')
    expect((wrapper.emitted('update:modelValue')!.at(-1) as number[][])[0]).toHaveLength(5)
  })

  it('menampilkan empty state', async () => {
    expect((await mountTable({ items: [] })).text()).toContain('Tidak ada data.')
  })
})
