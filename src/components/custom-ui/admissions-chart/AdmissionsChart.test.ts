import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import AdmissionsChart from './AdmissionsChart.vue'

const props = {
  labels: ['Nov 1', 'Nov 4', 'Nov 7'],
  series: [
    { label: 'Admitted', values: [52, 70, 97] },
    { label: 'Discharged', values: [40, 62, 78] },
  ],
  active: 2,
}

describe('AdmissionsChart', () => {
  it('menampilkan tooltip grup aktif dan total default dari seri pertama', () => {
    const wrapper = mount(AdmissionsChart, { props })
    expect(wrapper.text()).toContain('97 admitted')
    expect(wrapper.text()).toContain('219')
  })

  it('memancarkan update:active saat grup lain di-hover', async () => {
    const wrapper = mount(AdmissionsChart, { props })
    const groups = wrapper.findAll('.cursor-pointer')
    expect(groups).toHaveLength(3)
    await groups[1]!.trigger('mouseenter')
    expect(wrapper.emitted('update:active')![0]).toEqual([1])
  })

  it('slot tooltip dan target', () => {
    const wrapper = mount(AdmissionsChart, {
      props: { ...props, target: 100 },
      slots: { tooltip: '<template #tooltip="{ value, label }">{{ label }}: {{ value }} pasien</template>' },
    })
    expect(wrapper.text()).toContain('Nov 7: 97 pasien')
    expect(wrapper.find('.border-dashed').exists()).toBe(true)
  })
})
