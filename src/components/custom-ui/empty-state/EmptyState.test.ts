import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import EmptyState from './EmptyState.vue'

describe('EmptyState', () => {
  it('menampilkan judul dan deskripsi', () => {
    const wrapper = mount(EmptyState, { props: { title: 'Kosong', description: 'Belum ada isi' } })
    expect(wrapper.find('h3').text()).toBe('Kosong')
    expect(wrapper.text()).toContain('Belum ada isi')
  })

  it('merender slot action hanya jika diberikan', () => {
    expect(
      mount(EmptyState, { props: { title: 'Kosong' } })
        .find('button')
        .exists(),
    ).toBe(false)
    const wrapper = mount(EmptyState, { props: { title: 'Kosong' }, slots: { action: '<button>Tambah</button>' } })
    expect(wrapper.find('button').text()).toBe('Tambah')
  })
})
