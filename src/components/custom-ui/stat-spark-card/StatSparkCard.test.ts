import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { Users } from 'lucide-vue-next'
import StatSparkCard from './StatSparkCard.vue'

describe('StatSparkCard', () => {
  const props = { id: 't', label: 'Total patients', value: '1,248', note: 'vs 1,197 last month', icon: Users, points: [3, 5, 4, 8] }

  it('merender label, nilai, dan catatan', () => {
    const wrapper = mount(StatSparkCard, { props })
    expect(wrapper.text()).toContain('Total patients')
    expect(wrapper.text()).toContain('1,248')
    expect(wrapper.text()).toContain('vs 1,197 last month')
  })

  it('menggambar sparkline dengan titik akhir', () => {
    const wrapper = mount(StatSparkCard, { props })
    expect(wrapper.findAll('svg.overflow-visible path')).toHaveLength(2)
    expect(wrapper.find('svg.overflow-visible circle').exists()).toBe(true)
  })
})

describe('StatSparkCard props', () => {
  it('memformat angka dengan prefix, locale dan satuan', () => {
    const wrapper = mount(StatSparkCard, { props: { label: 'Revenue', value: 482000, prefix: 'Rp', locale: 'id-ID', unit: 'IDR', points: [1, 2] } })
    expect(wrapper.get('[data-slot="metric-value"]').text()).toBe('Rp482.000IDR')
  })

  it('menyingkat angka besar dengan compact', () => {
    const wrapper = mount(StatSparkCard, { props: { label: 'Revenue', value: 482000, prefix: 'Rp', locale: 'id-ID', compact: true, points: [1, 2] } })
    expect(wrapper.get('[data-slot="metric-value"]').text().replace(/\s/g, ' ')).toBe('Rp482 rb')
  })

  it('tetap aman tanpa titik dan bisa memakai slot note', () => {
    const wrapper = mount(StatSparkCard, { props: { label: 'X', value: 1 }, slots: { note: '<i>catatan</i>' } })
    expect(wrapper.html()).toContain('<i>catatan</i>')
    expect(wrapper.html()).not.toContain('NaN')
  })
})
