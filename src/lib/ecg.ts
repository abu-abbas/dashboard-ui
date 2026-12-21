/** Beat template: [t (0..1 of one beat), amplitude (-1 = full R spike up)]. */
const BEAT: [number, number][] = [
  [0, 0],
  [0.1, 0],
  [0.14, -0.12],
  [0.18, 0],
  [0.26, 0],
  [0.29, 0.1],
  [0.32, -1],
  [0.36, 0.28],
  [0.4, 0],
  [0.52, 0],
  [0.6, -0.22],
  [0.68, 0],
  [1, 0],
]

/** SVG path of `beats` ECG complexes across `width`, baseline `base`, R-peak height `amp`. */
export function ecgPath(beats: number, width: number, base: number, amp: number): string {
  const bw = width / beats
  const pts: string[] = []
  for (let b = 0; b < beats; b++) {
    for (const [t, a] of BEAT) pts.push(`${(b * bw + t * bw).toFixed(1)} ${(base + a * amp).toFixed(1)}`)
  }
  return 'M ' + pts.join(' L ')
}

/** Posisi R-peak di dalam satu detak (0..1). */
export const ECG_R_PEAK = 0.32

/** Tinggi trace `ecgPath` di titik x, untuk menaruh kursor sweep tepat di atas garis. */
export function ecgY(x: number, beats: number, width: number, base: number, amp: number): number {
  const bw = width / beats
  const t = (((x % bw) + bw) % bw) / bw
  for (let i = 1; i < BEAT.length; i++) {
    const [t1, a1] = BEAT[i]!
    if (t <= t1) {
      const [t0, a0] = BEAT[i - 1]!
      return base + (a0 + ((t - t0) / (t1 - t0 || 1)) * (a1 - a0)) * amp
    }
  }
  return base
}
