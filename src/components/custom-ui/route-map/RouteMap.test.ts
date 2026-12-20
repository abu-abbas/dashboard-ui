import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import RouteMap from './RouteMap.vue'

describe('RouteMap', () => {
  it('menonaktifkan zoom out pada zoom minimum', () => {
    const wrapper = mount(RouteMap)
    expect(wrapper.find('[aria-label="Zoom out"]').attributes('disabled')).toBeDefined()
  })

  it('memperbesar peta saat zoom in diklik', async () => {
    const wrapper = mount(RouteMap)
    await wrapper.find('[aria-label="Zoom in"]').trigger('click')
    expect(wrapper.find('[role="img"] svg').attributes('style')).toContain('scale(1.25)')
    expect(wrapper.find('[aria-label="Zoom out"]').attributes('disabled')).toBeUndefined()
  })
})
