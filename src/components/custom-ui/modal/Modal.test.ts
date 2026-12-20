import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import Modal from './Modal.vue'

const mountModal = (props: Record<string, unknown> = {}) =>
  mount(Modal, { props: { open: true, title: 'Judul', ...props }, slots: { default: 'Isi', footer: '<button>OK</button>' }, attachTo: document.body })

afterEach(() => (document.body.innerHTML = ''))

describe('Modal', () => {
  it('tidak merender apa pun saat tertutup', () => {
    mountModal({ open: false })
    expect(document.body.querySelector('[role="dialog"]')).toBeNull()
  })

  it('menampilkan judul, isi, footer, dan overlay blur', () => {
    mountModal({ description: 'Deskripsi' })
    const dialog = document.body.querySelector('[role="dialog"]')!
    expect(dialog.textContent).toContain('Judul')
    expect(dialog.textContent).toContain('Deskripsi')
    expect(dialog.textContent).toContain('Isi')
    expect(dialog.querySelector('footer')?.textContent).toContain('OK')
    expect(document.body.querySelector('[data-slot="modal-overlay"]')!.className).toContain('backdrop-blur')
  })

  it('menutup lewat tombol tutup', () => {
    const wrapper = mountModal()
    ;(document.body.querySelector('[aria-label="Tutup"]') as HTMLElement).click()
    expect(wrapper.emitted('update:open')![0]).toEqual([false])
  })

  it('menutup saat overlay diklik', () => {
    const wrapper = mountModal()
    ;(document.body.querySelector('[data-slot="modal-overlay"]') as HTMLElement).click()
    expect(wrapper.emitted('update:open')![0]).toEqual([false])
  })

  it('tidak menutup saat overlay diklik jika closeOnOverlay=false', () => {
    const wrapper = mountModal({ closeOnOverlay: false })
    ;(document.body.querySelector('[data-slot="modal-overlay"]') as HTMLElement).click()
    expect(wrapper.emitted('update:open')).toBeUndefined()
  })
})
