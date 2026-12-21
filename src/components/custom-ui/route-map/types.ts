/** Titik pemberhentian di peta. x/y dalam koordinat viewBox 480×240. */
export interface RouteStop {
  x: number
  y: number
  /** Nama stasiun, dipakai untuk aria-label dan tooltip. */
  label?: string
}
