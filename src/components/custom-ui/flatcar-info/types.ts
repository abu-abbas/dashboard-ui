import type { Component } from 'vue'

/** Satu baris spesifikasi di FlatcarInfo. */
export interface InfoRow {
  label: string
  value: number | string
  unit?: string
  symbol?: string
  decimals?: number
  icon?: Component
}

export type ContainerTone = 'grey' | 'orange' | 'none'
