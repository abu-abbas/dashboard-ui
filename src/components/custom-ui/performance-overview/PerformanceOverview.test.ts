import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import PerformanceOverview from './PerformanceOverview.vue'

const bars = [
  { label: 'Stability', value: 80 },
  { label: 'Agility', value: 75 },
  { label: 'Durability', value: 85 },
  { label: 'Speed', value: 70 },
]

describe('PerformanceOverview', () => {
  it('merender bar dengan nilai dari props', () => {
    const wrapper = mount(PerformanceOverview, { props: { bars } })
    for (const text of ['Stability', 'Agility', 'Durability', 'Speed', '80%', '75%', '85%', '70%']) expect(wrapper.text()).toContain(text)
  })

  it('menyediakan deskripsi aksesibel', () => {
    const wrapper = mount(PerformanceOverview, { props: { bars } })
    expect(wrapper.find('[role="img"]').attributes('aria-label')).toContain('durability 85%')
  })

  it('max dan unit mengubah tinggi dan label', () => {
    const wrapper = mount(PerformanceOverview, { props: { bars: [{ label: 'Load', value: 40 }], max: 80, unit: ' t' } })
    expect(wrapper.text()).toContain('40 t')
    expect(wrapper.find('[style*="height: 50%"]').exists()).toBe(true)
  })
})
