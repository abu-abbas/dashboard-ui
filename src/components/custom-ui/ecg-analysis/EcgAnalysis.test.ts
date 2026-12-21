import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import EcgAnalysis from './EcgAnalysis.vue'

const props = {
  value: 72,
  annotations: [
    { label: 'QRS 94 ms', x: 24, y: 14 },
    { label: 'P wave · normal', x: 7, bottom: 10, tone: 'success' as const },
  ],
  metrics: [
    { label: 'PR interval', value: 162, unit: 'ms', status: 'Normal', tone: 'success' as const },
    { label: 'ST segment', value: 0.2, signed: true, unit: 'mV' },
    { label: 'Heart axis', value: 45, signed: true, symbol: '°' },
  ],
}

describe('EcgAnalysis', () => {
  it('menampilkan anotasi dan metrik dari props', () => {
    const wrapper = mount(EcgAnalysis, { props })
    expect(wrapper.text()).toContain('QRS 94 ms')
    expect(wrapper.text()).toContain('P wave · normal')
    for (const label of ['PR interval', 'ST segment', 'Heart axis']) expect(wrapper.text()).toContain(label)
    expect(wrapper.text()).toContain('+0.2mV')
    expect(wrapper.text()).toContain('+45°')
  })

  it('mengganti lead lewat tab dan memancarkan update:lead', async () => {
    const wrapper = mount(EcgAnalysis, { props })
    const tab = wrapper.findAll('[role="tab"]').find((t) => t.text() === 'V1')!
    await tab.trigger('click')
    expect(wrapper.emitted('update:lead')![0]).toEqual(['V1'])
    expect(tab.attributes('aria-selected')).toBe('true')
    expect(wrapper.find('[role="img"]').attributes('aria-label')).toContain('V1')
  })

  it('slot metric menggantikan isi tile', () => {
    const wrapper = mount(EcgAnalysis, { props, slots: { metric: '<template #metric="{ metric }"><i>{{ metric.label }}</i></template>' } })
    expect(wrapper.html()).toContain('<i>PR interval</i>')
  })
})
