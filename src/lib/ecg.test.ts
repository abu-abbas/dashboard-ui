import { describe, expect, it } from 'vitest'
import { ECG_R_PEAK, ecgPath, ecgY } from './ecg'

describe('ecgY', () => {
  it('mengikuti garis ecgPath, termasuk puncak R', () => {
    expect(ecgY(0, 4, 1000, 50, 44)).toBe(50)
    // Puncak R detak kedua: x = 250 + 0,32 * 250.
    expect(ecgY(250 + ECG_R_PEAK * 250, 4, 1000, 50, 44)).toBeCloseTo(6)
    expect(ecgPath(4, 1000, 50, 44)).toContain('330.0 6.0')
  })
})
