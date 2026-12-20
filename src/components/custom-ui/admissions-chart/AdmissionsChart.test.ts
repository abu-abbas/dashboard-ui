import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import AdmissionsChart from './AdmissionsChart.vue'

describe('AdmissionsChart', () => {
  it('menampilkan tooltip grup aktif secara default', () => {
    const wrapper = mount(AdmissionsChart)
    expect(wrapper.text()).toContain('97 admitted')
  })

  it('memindahkan tooltip saat grup lain di-hover', async () => {
    const wrapper = mount(AdmissionsChart)
    const groups = wrapper.findAll('.cursor-pointer')
    expect(groups).toHaveLength(11)
    await groups[1]!.trigger('mouseenter')
    expect(wrapper.text()).toContain('70 admitted')
    expect(wrapper.text()).not.toContain('97 admitted')
  })
})
