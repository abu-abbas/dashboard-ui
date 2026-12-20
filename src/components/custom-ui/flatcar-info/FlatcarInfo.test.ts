import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import FlatcarInfo from './FlatcarInfo.vue'

describe('FlatcarInfo', () => {
  it('menampilkan ID flatcar dan lima baris spesifikasi', () => {
    const wrapper = mount(FlatcarInfo)
    expect(wrapper.text()).toContain('#BNSF270668')
    expect(wrapper.findAll('li')).toHaveLength(5)
    expect(wrapper.text()).toContain('Available for Loading')
  })
})
