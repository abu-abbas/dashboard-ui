import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import PerformanceOverview from './PerformanceOverview.vue'

describe('PerformanceOverview', () => {
  it('merender empat bar dengan nilai', () => {
    const wrapper = mount(PerformanceOverview)
    for (const text of ['Stability', 'Agility', 'Durability', 'Speed', '80%', '75%', '85%', '70%']) {
      expect(wrapper.text()).toContain(text)
    }
  })

  it('menyediakan deskripsi aksesibel', () => {
    const wrapper = mount(PerformanceOverview)
    expect(wrapper.find('[role="img"]').attributes('aria-label')).toContain('durability 85%')
  })
})
