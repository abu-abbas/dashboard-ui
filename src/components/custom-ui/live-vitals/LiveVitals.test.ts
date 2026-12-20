import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import LiveVitals from './LiveVitals.vue'

describe('LiveVitals', () => {
  it('menampilkan detak jantung dan empat tile vital', () => {
    const wrapper = mount(LiveVitals)
    expect(wrapper.text()).toContain('72')
    for (const label of ['Blood pressure', 'Temperature', 'Resp. rate']) expect(wrapper.text()).toContain(label)
    expect(wrapper.text()).toContain('118/76')
  })

  it('menggambar trace ECG', () => {
    const wrapper = mount(LiveVitals)
    expect(wrapper.find('svg[role="img"] path').attributes('d')).toMatch(/^M /)
  })
})
