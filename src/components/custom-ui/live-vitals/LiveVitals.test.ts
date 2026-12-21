import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import LiveVitals from './LiveVitals.vue'

const items = [
  { label: 'Blood pressure', value: '118/76', unit: 'mmHg' },
  { label: 'Temperature', value: 36.8, symbol: '°', unit: 'C' },
  { label: 'Resp. rate', value: 16, unit: '/min' },
]

describe('LiveVitals', () => {
  it('menampilkan detak jantung dan tile vital dari props', () => {
    const wrapper = mount(LiveVitals, { props: { value: 72, note: 'normal 60–100', tag: 'Cardiology', items } })
    expect(wrapper.text()).toContain('72')
    expect(wrapper.text()).toContain('bpm · normal 60–100')
    for (const label of ['Blood pressure', 'Temperature', 'Resp. rate', 'Cardiology']) expect(wrapper.text()).toContain(label)
    expect(wrapper.text()).toContain('118/76')
    expect(wrapper.text()).toContain('36.8°C')
  })

  it('menggambar trace ECG sesuai jumlah beat', () => {
    const wrapper = mount(LiveVitals, { props: { value: 60, beats: 2 } })
    expect(wrapper.find('svg[role="img"] path').attributes('d')).toMatch(/^M /)
  })

  it('slot item dan badges', () => {
    const wrapper = mount(LiveVitals, {
      props: { value: 72, items, tag: 'Cardiology' },
      slots: { badges: '<span>Ruang 3</span>', item: '<template #item="{ item }"><b>{{ item.label }}!</b></template>' },
    })
    expect(wrapper.text()).toContain('Ruang 3')
    expect(wrapper.text()).not.toContain('Cardiology')
    expect(wrapper.html()).toContain('<b>Temperature!</b>')
  })
})
