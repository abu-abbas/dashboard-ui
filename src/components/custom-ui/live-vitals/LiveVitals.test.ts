import { mount } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import LiveVitals from './LiveVitals.vue'
import LiveVitalsExample from './LiveVitalsExample.vue'

const items = [
  { label: 'Blood pressure', value: '118/76', unit: 'mmHg' },
  { label: 'Temperature', value: 36.8, symbol: '°', unit: 'C' },
  { label: 'Resp. rate', value: 16, unit: '/min' },
]

describe('LiveVitals', () => {
  it('menampilkan detak jantung dan tile vital dari props', () => {
    const wrapper = mount(LiveVitals, { props: { value: 72, note: 'normal 60–100', tag: 'Cardiology', items } })
    expect(wrapper.text()).toContain('72')
    expect(wrapper.text()).toContain('bpm · normal 60–100')
    for (const label of ['Blood pressure', 'Temperature', 'Resp. rate', 'Cardiology']) expect(wrapper.text()).toContain(label)
    expect(wrapper.text()).toContain('118/76')
    expect(wrapper.text()).toContain('36.8°C')
  })

  it('menggambar trace ECG sesuai jumlah beat', () => {
    const wrapper = mount(LiveVitals, { props: { value: 60, beats: 2 } })
    expect(wrapper.find('svg[role="img"] path').attributes('d')).toMatch(/^M /)
  })

  it('slot item dan badges', () => {
    const wrapper = mount(LiveVitals, {
      props: { value: 72, items, tag: 'Cardiology' },
      slots: { badges: '<span>Ruang 3</span>', item: '<template #item="{ item }"><b>{{ item.label }}!</b></template>' },
    })
    expect(wrapper.text()).toContain('Ruang 3')
    expect(wrapper.text()).not.toContain('Cardiology')
    expect(wrapper.html()).toContain('<b>Temperature!</b>')
  })
})

describe('LiveVitals animasi', () => {
  let frames: FrameRequestCallback[] = []
  beforeEach(() => {
    frames = []
    vi.stubGlobal(
      'requestAnimationFrame',
      vi.fn((cb: FrameRequestCallback) => frames.push(cb)),
    )
    vi.stubGlobal('cancelAnimationFrame', vi.fn())
  })
  afterEach(() => vi.unstubAllGlobals())
  const runFrame = (t: number) => frames.shift()?.(t)

  const rect = (w: ReturnType<typeof mount>, part: 'new' | 'old') => w.get(`svg[role="img"] clipPath:${part === 'new' ? 'first-of-type' : 'last-of-type'} rect`)

  it('menggambar sweep dari kiri sesuai bpm, dengan celah di depan kursor, dan berhenti saat unmount', () => {
    const wrapper = mount(LiveVitals, { props: { value: 72, beats: 4 } })
    expect(wrapper.get('svg[role="img"]').attributes('data-state')).toBe('running')
    runFrame(1000)
    runFrame(2000)
    // 1 detik pada 72 bpm = 1,2 detak; satu detak selebar 1000/4 = 250 unit, jadi kursor di 300.
    expect(rect(wrapper, 'new').attributes('width')).toBe('300.00')
    expect(rect(wrapper, 'old').attributes('x')).toBe('348.00')
    expect(rect(wrapper, 'old').attributes('width')).toBe('652.00')
    expect((wrapper.get('[data-slot="sweep-head"]').element as HTMLElement).style.left).toBe('30%')
    wrapper.unmount()
    expect(cancelAnimationFrame).toHaveBeenCalled()
  })

  it('mulai lagi dari kiri setelah sampai ujung kanan', () => {
    const wrapper = mount(LiveVitals, { props: { value: 60, beats: 4 } })
    runFrame(1000)
    runFrame(5500) // 4,5 detak pada 60 bpm = 1125 unit, jadi kursor kembali ke 125.
    expect(rect(wrapper, 'new').attributes('width')).toBe('125.00')
  })

  it('memancarkan beat tiap kursor melewati puncak detak, sinkron dengan bpm', () => {
    const wrapper = mount(LiveVitals, { props: { value: 60, beats: 4 } })
    runFrame(1000)
    for (let t = 1100; t <= 4000; t += 100) runFrame(t) // 3 detik pada 60 bpm
    expect(wrapper.emitted('beat')).toHaveLength(3)
  })

  it('prop bpm mengatur kecepatan bila value berupa teks', () => {
    const wrapper = mount(LiveVitals, { props: { value: '--', bpm: 60, beats: 4 } })
    runFrame(1000)
    runFrame(1500)
    expect(rect(wrapper, 'new').attributes('width')).toBe('125.00')
  })

  it('tidak bergerak saat paused dan jalan lagi saat dilanjutkan', async () => {
    const wrapper = mount(LiveVitals, { props: { value: 72, paused: true } })
    expect(requestAnimationFrame).not.toHaveBeenCalled()
    expect(wrapper.get('svg[role="img"]').attributes('data-state')).toBe('paused')
    await wrapper.setProps({ paused: false })
    expect(requestAnimationFrame).toHaveBeenCalledTimes(1)
    await wrapper.setProps({ paused: true })
    expect(cancelAnimationFrame).toHaveBeenCalled()
  })

  it('diam bila pengguna memilih reduced motion', async () => {
    vi.stubGlobal(
      'matchMedia',
      vi.fn(() => ({ matches: true, addEventListener: vi.fn(), removeEventListener: vi.fn() })),
    )
    const wrapper = mount(LiveVitals, { props: { value: 72 } })
    await wrapper.vm.$nextTick()
    expect(requestAnimationFrame).not.toHaveBeenCalled()
    expect(wrapper.get('svg[role="img"]').attributes('data-state')).toBe('paused')
  })
})

describe('LiveVitalsExample', () => {
  afterEach(() => {
    vi.useRealTimers()
    vi.restoreAllMocks()
  })

  it('mengubah angka simulasi tiap interval, bisa dijeda, dan membersihkan timer', async () => {
    vi.useFakeTimers()
    vi.spyOn(Math, 'random').mockReturnValue(1)
    const clear = vi.spyOn(globalThis, 'clearInterval')
    const wrapper = mount(LiveVitalsExample)
    expect(wrapper.get('[data-slot="metric-value"]').text()).toBe('72')
    await vi.advanceTimersByTimeAsync(1500)
    expect(wrapper.get('[data-slot="metric-value"]').text()).toBe('74')
    await wrapper.get('button').trigger('click')
    await vi.advanceTimersByTimeAsync(3000)
    expect(wrapper.get('[data-slot="metric-value"]').text()).toBe('74')
    expect(wrapper.get('svg[role="img"]').attributes('data-state')).toBe('paused')
    wrapper.unmount()
    expect(clear).toHaveBeenCalled()
  })
})
