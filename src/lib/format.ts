/** Opsi tampilan angka yang dipakai bersama oleh widget. */
export interface ValueFormat {
  /** Jumlah desimal tetap. Kosong: apa adanya (atau maksimal 1 desimal kalau compact). */
  decimals?: number
  /** Locale untuk pemisah ribuan, mis. 'id-ID' atau 'en-US'. Default 'en-US'. */
  locale?: string
  /** Tampilkan tanda + untuk angka positif (mis. sumbu jantung "+45"). */
  signed?: boolean
  /** Singkat angka besar: 2500 jadi "2.5K" (en-US) atau "2,5 rb" (id-ID). `'long'` jadi "2.5 thousand" / "2,5 ribu". */
  compact?: boolean | 'short' | 'long'
}

export interface CompactFormat {
  locale?: string
  /** Desimal maksimal, default 1. */
  decimals?: number
  /** 'short' (default): 2.5K / 2,5 rb. 'long': 2.5 thousand / 2,5 ribu. */
  display?: 'short' | 'long'
}

/**
 * Singkat angka besar sesuai locale lewat Intl.NumberFormat (notation 'compact').
 * Bisa dipakai di mana saja, bukan cuma di widget: formatCompact(2500) → "2.5K", formatCompact(2500, { locale: 'id-ID' }) → "2,5 rb".
 */
export function formatCompact(value: number, opts: CompactFormat = {}): string {
  if (!Number.isFinite(value)) return '–'
  return new Intl.NumberFormat(opts.locale ?? 'en-US', {
    notation: 'compact',
    compactDisplay: opts.display ?? 'short',
    maximumFractionDigits: opts.decimals ?? 1,
  }).format(value)
}

/** Angka diformat dengan locale; string dikembalikan apa adanya (mis. "118/76" atau "May 18, 2024"). */
export function formatValue(value: number | string | null | undefined, opts: ValueFormat = {}): string {
  if (value === null || value === undefined || value === '') return '–'
  if (typeof value === 'string') return value
  if (!Number.isFinite(value)) return '–'
  const s = opts.compact
    ? formatCompact(value, { locale: opts.locale, decimals: opts.decimals, display: opts.compact === 'long' ? 'long' : 'short' })
    : value.toLocaleString(opts.locale ?? 'en-US', {
        minimumFractionDigits: opts.decimals,
        maximumFractionDigits: opts.decimals ?? 20,
      })
  return opts.signed && value > 0 ? `+${s}` : s
}
