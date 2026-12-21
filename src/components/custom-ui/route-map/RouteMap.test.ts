import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import RouteMap from './RouteMap.vue'

const stops = [
  { x: 90, y: 80, label: 'Northpoint Yard' },
  { x: 250, y: 60, label: 'Westfield Terminal' },
]

describe('RouteMap', () => {
  it('menonaktifkan zoom out pada zoom minimum', () => {
    const wrapper = mount(RouteMap, { props: { stops } })
    expect(wrapper.find('[aria-label="Zoom out"]').attributes('disabled')).toBeDefined()
  })

  it('memperbesar peta saat zoom in diklik dan memancarkan update:zoom', async () => {
    const wrapper = mount(RouteMap, { props: { stops } })
    await wrapper.find('[aria-label="Zoom in"]').trigger('click')
    expect(wrapper.find('[role="img"] svg').attributes('style')).toContain('scale(1.25)')
    expect(wrapper.emitted('update:zoom')![0]).toEqual([1.25])
    expect(wrapper.find('[aria-label="Zoom out"]').attributes('disabled')).toBeUndefined()
  })

  it('stop dan gerbong dari props', () => {
    const wrapper = mount(RouteMap, { props: { stops, cars: 2, zoomStep: 0.5 } })
    expect(wrapper.find('[role="img"]').attributes('aria-label')).toContain('2 stops: Northpoint Yard, Westfield Terminal')
    expect(wrapper.findAll('rect[height="22"]')).toHaveLength(2)
  })
})
