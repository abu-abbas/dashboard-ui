import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { Thermometer } from 'lucide-vue-next'
import MetricTile from './MetricTile.vue'

describe('MetricTile', () => {
  it('merender label dan nilai teks apa adanya', () => {
    const wrapper = mount(MetricTile, { props: { label: 'Temperature', value: '22°C', icon: Thermometer } })
    expect(wrapper.text()).toContain('Temperature')
    expect(wrapper.text()).toContain('22°C')
  })

  it('menggabungkan angka, simbol derajat dan satuan dari props', () => {
    const wrapper = mount(MetricTile, { props: { label: 'Temperature', value: 71.6, decimals: 1, symbol: '°', unit: 'F' } })
    expect(wrapper.get('[data-slot="metric-value"]').text()).toBe('71.6°F')
    expect(wrapper.get('[data-slot="metric-unit"]').text()).toBe('F')
  })

  it('menyediakan tombol dengan aria-label dan event action', async () => {
    const wrapper = mount(MetricTile, { props: { label: 'Humidity', value: 48, unit: '%', icon: Thermometer } })
    const btn = wrapper.get('button')
    expect(btn.attributes('aria-label')).toBe('Open Humidity')
    await btn.trigger('click')
    expect(wrapper.emitted('action')).toHaveLength(1)
  })

  it('slot value dan hideAction', () => {
    const wrapper = mount(MetricTile, { props: { label: 'X', value: 1, hideAction: true }, slots: { value: '<b>custom</b>' } })
    expect(wrapper.find('button').exists()).toBe(false)
    expect(wrapper.html()).toContain('<b>custom</b>')
  })
})
