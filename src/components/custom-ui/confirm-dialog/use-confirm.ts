import { reactive } from 'vue'

export type ConfirmTone = 'default' | 'destructive'

/** Aksi yang dijalankan saat konfirmasi; boleh async. Lempar error untuk menahan dialog tetap terbuka. */
export type ConfirmAction = () => unknown | Promise<unknown>

export interface ConfirmOptions {
  title: string
  description?: string
  confirmText?: string
  cancelText?: string
  tone?: ConfirmTone
  /** Aksi async; tombol konfirmasi menampilkan loader sampai selesai. */
  action?: ConfirmAction
  /** Teks tombol selama aksi berjalan. */
  loadingText?: string
  /** Pesan saat aksi gagal. */
  errorText?: string
}

interface ConfirmState extends Required<Omit<ConfirmOptions, 'description' | 'action' | 'loadingText' | 'errorText'>> {
  open: boolean
  description?: string
  action?: ConfirmAction
  loadingText?: string
  errorText?: string
}

const state = reactive<ConfirmState>({
  open: false,
  title: '',
  description: undefined,
  confirmText: 'Ya',
  cancelText: 'Batal',
  tone: 'default',
  action: undefined,
  loadingText: undefined,
  errorText: undefined,
})
let resolver: ((ok: boolean) => void) | null = null

/** State bersama; dipakai `ConfirmProvider`. */
export const confirmState = state

/** Tampilkan dialog konfirmasi. Resolve `true` jika dikonfirmasi, `false` jika dibatalkan. Pengganti `Swal.fire`. */
export function confirm(options: ConfirmOptions): Promise<boolean> {
  resolver?.(false)
  Object.assign(
    state,
    { description: undefined, confirmText: 'Ya', cancelText: 'Batal', tone: 'default', action: undefined, loadingText: undefined, errorText: undefined },
    options,
    { open: true },
  )
  return new Promise<boolean>((resolve) => {
    resolver = resolve
  })
}

export function settleConfirm(ok: boolean): void {
  state.open = false
  resolver?.(ok)
  resolver = null
}

export function useConfirm(): { confirm: typeof confirm } {
  return { confirm }
}
