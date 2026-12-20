import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { Thermometer } from 'lucide-vue-next'
import MetricTile from './MetricTile.vue'

describe('MetricTile', () => {
  it('merender label dan nilai', () => {
    const wrapper = mount(MetricTile, { props: { label: 'Temperature', value: '22°C', icon: Thermometer } })
    expect(wrapper.text()).toContain('Temperature')
    expect(wrapper.text()).toContain('22°C')
  })

  it('menyediakan tombol dengan aria-label', () => {
    const wrapper = mount(MetricTile, { props: { label: 'Humidity', value: '48%', icon: Thermometer } })
    expect(wrapper.find('button').attributes('aria-label')).toBe('Open Humidity')
  })
})
