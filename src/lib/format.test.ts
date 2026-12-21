import { describe, expect, it } from 'vitest'
import { formatCompact, formatValue } from './format'

// Intl memakai spasi tak-putus (U+00A0) di "2,5 rb"; samakan ke spasi biasa.
const plain = (s: string) => s.replace(/\s/g, ' ')

describe('formatCompact', () => {
  it('menyingkat sesuai locale en-US (default)', () => {
    expect(formatCompact(950)).toBe('950')
    expect(formatCompact(2500)).toBe('2.5K')
    expect(formatCompact(1_200_000)).toBe('1.2M')
  })

  it('menyingkat sesuai locale id-ID', () => {
    expect(plain(formatCompact(2500, { locale: 'id-ID' }))).toBe('2,5 rb')
    expect(plain(formatCompact(1_200_000, { locale: 'id-ID' }))).toBe('1,2 jt')
  })

  it('mendukung jumlah desimal dan bentuk panjang', () => {
    expect(formatCompact(1234, { decimals: 2 })).toBe('1.23K')
    expect(formatCompact(1234, { decimals: 0 })).toBe('1K')
    expect(formatCompact(2500, { display: 'long' })).toBe('2.5 thousand')
  })

  it('aman untuk nilai tak terhingga', () => {
    expect(formatCompact(Number.NaN)).toBe('–')
  })
})

describe('formatValue', () => {
  it('perilaku lama tidak berubah tanpa compact', () => {
    expect(formatValue(482000, { locale: 'id-ID' })).toBe('482.000')
    expect(formatValue(22.5, { decimals: 1 })).toBe('22.5')
    expect(formatValue('118/76')).toBe('118/76')
    expect(formatValue(null)).toBe('–')
  })

  it('memakai formatCompact saat compact aktif, tetap bisa signed', () => {
    expect(formatValue(2500, { compact: true })).toBe('2.5K')
    expect(plain(formatValue(482000, { compact: true, locale: 'id-ID' }))).toBe('482 rb')
    expect(formatValue(1500, { compact: true, signed: true })).toBe('+1.5K')
    expect(formatValue(2500, { compact: 'long' })).toBe('2.5 thousand')
  })
})
