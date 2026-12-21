import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import CardHeader from '@/components/ui/CardHeader.vue'
import SectionCards from './SectionCards.vue'

describe('SectionCards', () => {
  it('badge tren sebaris dengan label, angka besar di baris sendiri', () => {
    const wrapper = mount(SectionCards)
    const actions = wrapper.findAll('[data-slot="card-action"]')
    expect(actions).toHaveLength(4)
    for (const a of actions) {
      expect(a.classes()).toContain('row-span-1')
      expect(a.classes()).not.toContain('row-span-2')
    }
    expect(wrapper.text()).toContain('+12.5%')
  })
})

describe('CardHeader', () => {
  it('kolom label boleh menyusut supaya action tetap di dalam padding', () => {
    const wrapper = mount(CardHeader)
    expect(wrapper.classes()).toContain('has-data-[slot=card-action]:grid-cols-[minmax(0,1fr)_auto]')
  })
})
