/** Satu metrik yang bisa dipilih lewat tab di MonthlyPerformance. */
export interface PerformanceSeries {
  /** Kunci tab (v-model:metric). */
  key: string
  /** Label tab. */
  label: string
  /** Nilai per label (bulan), 0..100 untuk tinggi bar relatif terhadap `max`. */
  values: number[]
  /** Angka besar di atas chart. */
  headline: number | string
  unit?: string
  symbol?: string
  prefix?: string
  decimals?: number
  /** Teks di samping angka, mis. "patient recovery rate". */
  caption?: string
  /** Badge perubahan, mis. "2.4% vs Oct". */
  delta?: string
  deltaTone?: 'success' | 'warning' | 'destructive' | 'secondary'
}
