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
