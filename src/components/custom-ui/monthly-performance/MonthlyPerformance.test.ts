import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import MonthlyPerformance from './MonthlyPerformance.vue'

const series = [
  { key: 'recovery', label: 'Recovery', values: [42, 58], headline: 87.4, unit: '%', caption: 'patient recovery rate', delta: '2.4% vs Oct' },
  { key: 'revenue', label: 'Revenue', values: [36, 44], headline: 482, prefix: '$', unit: 'k', caption: 'monthly revenue' },
]

describe('MonthlyPerformance', () => {
  it('menampilkan series pertama secara default', () => {
    const wrapper = mount(MonthlyPerformance, { props: { series } })
    expect(wrapper.text()).toContain('87.4%')
    expect(wrapper.text()).toContain('patient recovery rate')
  })

  it('mengganti data saat tab Revenue dipilih dan memancarkan update:metric', async () => {
    const wrapper = mount(MonthlyPerformance, { props: { series } })
    await wrapper
      .findAll('[role="tab"]')
      .find((t) => t.text() === 'Revenue')!
      .trigger('click')
    expect(wrapper.emitted('update:metric')![0]).toEqual(['revenue'])
    await wrapper.setProps({ metric: 'revenue' })
    expect(wrapper.text()).toContain('$482k')
  })

  it('label bulan dari props dan slot headline', () => {
    const wrapper = mount(MonthlyPerformance, {
      props: { series, labels: ['Q1', 'Q2'] },
      slots: { headline: '<template #headline="{ series }"><b>{{ series.label }}</b></template>' },
    })
    expect(wrapper.text()).toContain('Q1')
    expect(wrapper.html()).toContain('<b>Recovery</b>')
  })
})
