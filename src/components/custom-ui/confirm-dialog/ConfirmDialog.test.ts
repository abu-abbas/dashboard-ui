import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import ConfirmDialog from './ConfirmDialog.vue'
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
