import { flushPromises, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { defineComponent, h, nextTick } from 'vue'
import ConfirmDialog from './ConfirmDialog.vue'
import Example from './ConfirmDialogExample.vue'
import ConfirmProvider from './ConfirmProvider.vue'
import { confirm } from './use-confirm'

afterEach(() => (document.body.innerHTML = ''))
const btn = (text: string): HTMLElement => [...document.body.querySelectorAll('button')].find((b) => b.textContent?.trim() === text)!

describe('ConfirmDialog', () => {
  it('memancarkan confirm dan menutup', () => {
    const wrapper = mount(ConfirmDialog, { props: { open: true, title: 'Hapus?', confirmText: 'Hapus', tone: 'destructive' }, attachTo: document.body })
    btn('Hapus').click()
    expect(wrapper.emitted('confirm')).toHaveLength(1)
    expect(wrapper.emitted('update:open')![0]).toEqual([false])
  })

  it('memancarkan cancel', () => {
    const wrapper = mount(ConfirmDialog, { props: { open: true, title: 'Hapus?' }, attachTo: document.body })
    btn('Batal').click()
    expect(wrapper.emitted('cancel')).toHaveLength(1)
  })
})

describe('confirm()', () => {
  it('resolve true saat dikonfirmasi', async () => {
    mount(ConfirmProvider, { attachTo: document.body })
    const p = confirm({ title: 'Lanjut?', confirmText: 'Lanjut' })
    await nextTick()
    btn('Lanjut').click()
    await expect(p).resolves.toBe(true)
  })

  it('resolve false saat dibatalkan', async () => {
    mount(ConfirmProvider, { attachTo: document.body })
    const p = confirm({ title: 'Lanjut?' })
    await nextTick()
    btn('Batal').click()
    await expect(p).resolves.toBe(false)
  })
})

describe('ConfirmDialog layout & aksesibilitas', () => {
  it('ikon dan judul satu baris; deskripsi di bawah judul, bukan di baris ikon sendiri', async () => {
    mount(ConfirmDialog, {
      props: { open: true, title: 'Hapus data?', description: 'Data yang dihapus tidak bisa dikembalikan.', tone: 'destructive' },
      attachTo: document.body,
    })
    await nextTick()
    const header = document.body.querySelector('[data-slot="confirm-header"]')!
    expect(header.querySelector('h2')?.textContent).toBe('Hapus data?')
    expect(header.textContent).toContain('Data yang dihapus tidak bisa dikembalikan.')
    expect(header.querySelector('svg')).not.toBeNull()
    const dialog = document.body.querySelector('[role="alertdialog"]')!
    const descId = dialog.getAttribute('aria-describedby')!
    expect(document.getElementById(descId)?.textContent).toBe('Data yang dihapus tidak bisa dikembalikan.')
  })

  it('tanpa deskripsi tidak menyisakan paragraf kosong', async () => {
    mount(ConfirmDialog, { props: { open: true, title: 'Simpan perubahan?' }, attachTo: document.body })
    await nextTick()
    const header = document.body.querySelector('[data-slot="confirm-header"]')!
    expect(header.classList).toContain('items-center')
    expect(header.querySelector('p')).toBeNull()
    expect(document.body.querySelector('[role="alertdialog"]')!.hasAttribute('aria-describedby')).toBe(false)
  })

  it('fokus awal di tombol konfirmasi, jadi Enter langsung mengonfirmasi', async () => {
    mount(ConfirmProvider, { attachTo: document.body })
    const p = confirm({ title: 'Simpan perubahan?', confirmText: 'Simpan' })
    await nextTick()
    await nextTick()
    await nextTick()
    expect(document.activeElement?.textContent?.trim()).toBe('Simpan')
    ;(document.activeElement as HTMLElement).click()
    await expect(p).resolves.toBe(true)
  })
})

describe('ConfirmDialogExample', () => {
  it('Hapus yang dikonfirmasi benar-benar menghapus baris', async () => {
    const Host = defineComponent({ render: () => h('div', [h(Example), h(ConfirmProvider)]) })
    const w = mount(Host, { attachTo: document.body })
    expect(w.text()).toContain('Rekap pasien.xlsx')
    w.get('[aria-label="Hapus Rekap pasien.xlsx"]').element.dispatchEvent(new MouseEvent('click', { bubbles: true }))
    await nextTick()
    btn('Hapus').click()
    await flushPromises()
    expect(w.findAll('li').map((li) => li.text())).not.toContain('Rekap pasien.xlsx')
    expect(w.text()).toContain('Rekap pasien.xlsx dihapus')
  })
})

describe('confirm() dengan aksi async', () => {
  it('menampilkan loader, mengunci tombol, lalu menutup setelah selesai', async () => {
    mount(ConfirmProvider, { attachTo: document.body })
    let done!: () => void
    const p = confirm({ title: 'Arsipkan?', confirmText: 'Arsipkan', loadingText: 'Mengarsipkan…', action: () => new Promise<void>((r) => (done = r)) })
    await nextTick()
    btn('Arsipkan').click()
    await nextTick()
    const loading = btn('Mengarsipkan…')
    expect(loading.hasAttribute('disabled')).toBe(true)
    expect(loading.getAttribute('aria-busy')).toBe('true')
    expect(loading.querySelector('[data-slot="spinner"]')).not.toBeNull()
    expect(btn('Batal').hasAttribute('disabled')).toBe(true)
    done()
    await expect(p).resolves.toBe(true)
  })

  it('gagal: dialog tetap terbuka dengan pesan, percobaan berikutnya bisa berhasil', async () => {
    mount(ConfirmProvider, { attachTo: document.body })
    let n = 0
    const p = confirm({
      title: 'Sinkronkan?',
      confirmText: 'Sinkronkan',
      action: () => {
        if (++n === 1) throw new Error('Server tidak menjawab')
      },
    })
    await nextTick()
    btn('Sinkronkan').click()
    await flushPromises()
    expect(document.body.querySelector('[role="alert"]')?.textContent).toBe('Server tidak menjawab')
    expect(document.body.querySelector('[role="alertdialog"]')).not.toBeNull()
    btn('Sinkronkan').click()
    await expect(p).resolves.toBe(true)
  })
})
