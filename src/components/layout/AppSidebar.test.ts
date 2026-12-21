import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import AppSidebar from './AppSidebar.vue'
import { navigate } from '@/composables/useRoute'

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
