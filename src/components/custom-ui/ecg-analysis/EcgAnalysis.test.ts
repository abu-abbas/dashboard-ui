import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import EcgAnalysis from './EcgAnalysis.vue'

describe('EcgAnalysis', () => {
  it('menampilkan anotasi dan lima metrik', () => {
    const wrapper = mount(EcgAnalysis)
    expect(wrapper.text()).toContain('QRS 94 ms')
    expect(wrapper.text()).toContain('P wave · normal')
    for (const label of ['PR interval', 'QRS duration', 'QT / QTc', 'ST segment', 'Heart axis']) {
      expect(wrapper.text()).toContain(label)
    }
  })

  it('mengganti lead lewat tab', async () => {
    const wrapper = mount(EcgAnalysis)
    const tab = wrapper.findAll('[role="tab"]').find((t) => t.text() === 'V1')!
    await tab.trigger('click')
    expect(tab.attributes('aria-selected')).toBe('true')
    expect(wrapper.find('[role="img"]').attributes('aria-label')).toContain('V1')
  })
})
