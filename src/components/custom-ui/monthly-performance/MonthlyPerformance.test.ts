import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import MonthlyPerformance from './MonthlyPerformance.vue'

describe('MonthlyPerformance', () => {
  it('menampilkan metrik recovery secara default', () => {
    const wrapper = mount(MonthlyPerformance)
    expect(wrapper.text()).toContain('87.4%')
    expect(wrapper.text()).toContain('patient recovery rate')
  })

  it('mengganti data saat tab Revenue dipilih', async () => {
    const wrapper = mount(MonthlyPerformance)
    await wrapper
      .findAll('[role="tab"]')
      .find((t) => t.text() === 'Revenue')!
      .trigger('click')
    expect(wrapper.text()).toContain('$482k')
  })

  it('menampilkan 12 bulan', () => {
    const wrapper = mount(MonthlyPerformance)
    expect(wrapper.text()).toContain('Jan')
    expect(wrapper.text()).toContain('Dec')
  })
})
