/** Opsi tampilan angka yang dipakai bersama oleh widget. */
export interface ValueFormat {
  /** Jumlah desimal tetap. Kosong: apa adanya. */
  decimals?: number
  /** Locale untuk pemisah ribuan, mis. 'id-ID' atau 'en-US'. Default 'en-US'. */
  locale?: string
  /** Tampilkan tanda + untuk angka positif (mis. sumbu jantung "+45"). */
  signed?: boolean
}

/** Angka diformat dengan locale; string dikembalikan apa adanya (mis. "118/76" atau "May 18, 2024"). */
export function formatValue(value: number | string | null | undefined, opts: ValueFormat = {}): string {
  if (value === null || value === undefined || value === '') return '–'
  if (typeof value === 'string') return value
  if (!Number.isFinite(value)) return '–'
  const s = value.toLocaleString(opts.locale ?? 'en-US', {
    minimumFractionDigits: opts.decimals,
    maximumFractionDigits: opts.decimals ?? 20,
  })
  return opts.signed && value > 0 ? `+${s}` : s
}
