import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import FlatcarInfo from './FlatcarInfo.vue'

const rows = [
  { label: 'Type', value: '80ft Intermodal Flatcar' },
  { label: 'Tare Weight', value: 22800, unit: 'kg' },
]

describe('FlatcarInfo', () => {
  it('menampilkan ID dan baris dari props, angka diformat dengan satuan', () => {
    const wrapper = mount(FlatcarInfo, { props: { flatcarId: '#BNSF270668', rows } })
    expect(wrapper.text()).toContain('#BNSF270668')
    expect(wrapper.findAll('li')).toHaveLength(2)
    expect(wrapper.text()).toContain('22,800 kg')
  })

  it('locale mengubah pemisah ribuan', () => {
    const wrapper = mount(FlatcarInfo, { props: { rows, locale: 'id-ID' } })
    expect(wrapper.text()).toContain('22.800 kg')
  })

  it('slot row dan footer', () => {
    const wrapper = mount(FlatcarInfo, {
      props: { rows },
      slots: { row: '<template #row="{ row }"><b>{{ row.label }}</b></template>', footer: '<p>catatan</p>' },
    })
    expect(wrapper.html()).toContain('<b>Type</b>')
    expect(wrapper.text()).toContain('catatan')
  })
})
