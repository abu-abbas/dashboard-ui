/** Satu nilai bersatuan di tile widget (vital, metrik ECG, baris info). */
export interface MetricItem {
  label: string
  value: number | string
  unit?: string
  /** Simbol sebelum satuan, mis. '°'. */
  symbol?: string
  prefix?: string
  decimals?: number
  signed?: boolean
  /** Teks status kecil, mis. 'Normal'. */
  status?: string
  /** Warna titik status. */
  tone?: StatusTone
}

export type StatusTone = 'success' | 'warning' | 'brand' | 'destructive' | 'info' | 'muted'

export const toneDot: Record<StatusTone, string> = {
  success: 'bg-success',
  warning: 'bg-warning',
  brand: 'bg-brand',
  destructive: 'bg-destructive',
  info: 'bg-info',
  muted: 'bg-muted-foreground',
}
