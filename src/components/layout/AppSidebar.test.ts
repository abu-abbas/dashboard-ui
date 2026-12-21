import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import AppSidebar from './AppSidebar.vue'
import { navigate } from '@/composables/useRoute'
import { tweaks } from '@/composables/useTweaks'
import ScrollArea from '@/components/ui/ScrollArea.vue'

describe('AppSidebar', () => {
  it('hanya item halaman aktif yang memakai latar aktif; hover memakai latar yang lebih tipis', async () => {
    navigate('/components/ecg-analysis')
    await new Promise((r) => setTimeout(r))
    const w = mount(AppSidebar)
    await nextTick()
    const current = w.findAll('[aria-current="page"]')
    expect(current).toHaveLength(1)
    expect(current[0].text()).toBe('ECG analysis')
    const other = w.findAll('button').find((b) => b.text() === 'Performance overview')!
    expect(other.classes()).not.toContain('bg-sidebar-accent')
    expect(other.classes()).toContain('hover:bg-sidebar-accent/50')
  })
})

describe('AppSidebar collapsed', () => {
  afterEach(() => {
    tweaks.navCollapsed = false
  })

  it('tombol ikon persegi di tengah dan scrollbar disembunyikan', async () => {
    tweaks.navCollapsed = true
    const w = mount(AppSidebar)
    await nextTick()
    const dash = w.get('button[title="Dashboard"]')
    expect(dash.classes()).toEqual(expect.arrayContaining(['size-10', 'mx-auto', 'justify-center']))
    expect(dash.classes()).not.toContain('w-full')
    expect(dash.classes()).not.toContain('h-10')
    expect(w.get('button[title="Dashboard UI"]').classes()).not.toContain('h-12')
    expect(w.get('[data-slot="scroll-area-viewport"]').classes()).toContain('px-2')
  })
})

describe('ScrollArea hideScrollbar', () => {
  it('tidak merender scrollbar bila hideScrollbar', async () => {
    const shown = mount(ScrollArea, { props: { type: 'always' }, slots: { default: '<p>isi</p>' } })
    const hidden = mount(ScrollArea, { props: { type: 'always', hideScrollbar: true }, slots: { default: '<p>isi</p>' } })
    await nextTick()
    expect(shown.find('[data-slot="scroll-area-scrollbar"]').exists()).toBe(true)
    expect(hidden.find('[data-slot="scroll-area-scrollbar"]').exists()).toBe(false)
    expect(hidden.text()).toContain('isi')
  })
})
