import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import BedOccupancyCard from './BedOccupancyCard.vue'

describe('BedOccupancyCard', () => {
  it('menampilkan persentase dan jumlah tempat tidur', () => {
    const wrapper = mount(BedOccupancyCard)
    expect(wrapper.text()).toContain('82%')
    expect(wrapper.text()).toContain('164 / 200 beds')
  })

  it('mengisi 20 dari 24 segmen sesuai okupansi', () => {
    const wrapper = mount(BedOccupancyCard)
    const segments = wrapper.findAll('[role="img"] i')
    expect(segments).toHaveLength(24)
    expect(segments.filter((s) => s.attributes('style')?.includes('color-mix'))).toHaveLength(20)
  })

  it('menghormati props used dan total', () => {
    const wrapper = mount(BedOccupancyCard, { props: { used: 50, total: 100 } })
    expect(wrapper.text()).toContain('50%')
  })
})
