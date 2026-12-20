import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import ContainerList from './ContainerList.vue'

describe('ContainerList', () => {
  it('merender tiga kartu kontainer', () => {
    const wrapper = mount(ContainerList)
    for (const id of ['YMLU 890123 4', 'TRHU 559871 2', 'TCLU 123456 7']) expect(wrapper.text()).toContain(id)
    expect(wrapper.findAll('svg[role="img"]')).toHaveLength(3)
  })
})
