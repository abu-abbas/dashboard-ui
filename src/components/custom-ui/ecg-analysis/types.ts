/** Label yang ditempel di atas trace ECG. x dan y dalam persen dari area trace. */
export interface EcgAnnotation {
  label: string
  /** Teks tambahan yang lebih redup, mis. "+0.2 mV". */
  detail?: string
  x: number
  /** Posisi dari atas (top) dalam persen; pakai `bottom` untuk menempel dari bawah. */
  y?: number
  bottom?: number
  /** `card` (terang) atau `panel` (gelap, untuk temuan penting). */
  variant?: 'card' | 'panel'
  tone?: 'success' | 'warning' | 'brand' | 'destructive' | 'foreground'
}

export interface EcgLead {
  value: string
  label: string
}
