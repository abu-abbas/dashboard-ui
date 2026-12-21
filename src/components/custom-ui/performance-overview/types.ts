export interface PerformanceBar {
  label: string
  value: number
  /** Warna isi bar (CSS), default bergiliran chart-4, info lembut, brand, chart-5. */
  color?: string
  /** Warna teks di atas bar. */
  textColor?: string
}
