import { reactive } from 'vue'

export type ConfirmTone = 'default' | 'destructive'

export interface ConfirmOptions {
  title: string
  description?: string
  confirmText?: string
  cancelText?: string
  tone?: ConfirmTone
}

interface ConfirmState extends Required<Omit<ConfirmOptions, 'description'>> {
  open: boolean
  description?: string
}

const state = reactive<ConfirmState>({ open: false, title: '', description: undefined, confirmText: 'Ya', cancelText: 'Batal', tone: 'default' })
let resolver: ((ok: boolean) => void) | null = null

/** State bersama; dipakai `ConfirmProvider`. */
export const confirmState = state

/** Tampilkan dialog konfirmasi. Resolve `true` jika dikonfirmasi, `false` jika dibatalkan. Pengganti `Swal.fire`. */
export function confirm(options: ConfirmOptions): Promise<boolean> {
  resolver?.(false)
  Object.assign(state, { description: undefined, confirmText: 'Ya', cancelText: 'Batal', tone: 'default' }, options, { open: true })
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
