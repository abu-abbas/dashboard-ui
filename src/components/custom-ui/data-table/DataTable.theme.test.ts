import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

/*
 * Cek kaskade CSS sungguhan (bukan mount Vue): CSS Element Plus + token kita + blok <style> DataTable,
 * lalu baca warna hasil hitungan browser (jsdom bawaan vitest) untuk tiap skin dan mode.
 */
const require = createRequire(import.meta.url)
const read = (path: string): string => readFileSync(path, 'utf8')
const local = (path: string): string => fileURLToPath(new URL(path, import.meta.url))
const chalk = (file: string): string => read(require.resolve(`element-plus/theme-chalk/${file}`))
const vueStyle = read(local('./DataTable.vue')).match(/<style>([\s\S]*?)<\/style>/)![1]!
// Baris @import (Tailwind) tidak bisa dibaca jsdom; jembatan Element Plus dimuat terpisah.
const tokens = read(local('../../../assets/index.css')).replace(/^@import .*$/gm, '')
const bridge = read(local('../../../assets/element-plus.css'))
// Urutan seperti di build: token dan jembatan dulu, CSS Element Plus sesudahnya (paling berisiko).
const css = [tokens, bridge, vueStyle, chalk('base.css'), chalk('el-table.css'), chalk('el-scrollbar.css')].join('\n')

const MARKUP = `
  <div class="data-table"><div class="el-table">
    <table><thead><tr><th class="el-table__cell" id="th"><div class="cell">Header</div></th></tr></thead>
    <tbody><tr id="tr"><td class="el-table__cell" id="td"><div class="cell">Eddie Lake</div></td></tr></tbody></table>
  </div></div>
  <span id="fg" style="color: var(--foreground)"></span>
  <span id="muted" style="color: var(--muted-foreground)"></span>
  <span id="border" style="color: var(--border)"></span>
  <span id="card" style="color: var(--card)"></span>
  <span id="el-bg" style="color: var(--el-bg-color)"></span>
  <span id="el-blank" style="color: var(--el-fill-color-blank)"></span>
  <span id="el-text" style="color: var(--el-text-color-regular)"></span>`

function render(skin: 'warm' | 'cool', dark: boolean) {
  const html = document.documentElement
  html.dataset.skin = skin
  html.classList.toggle('dark', dark)
  document.head.innerHTML = `<style>${css}</style>`
  document.body.innerHTML = MARKUP
  const style = (id: string) => getComputedStyle(document.getElementById(id)!)
  return { style, color: (id: string) => style(id).color, root: getComputedStyle(html) }
}

describe.each([
  ['warm', false],
  ['warm', true],
  ['cool', false],
  ['cool', true],
] as const)('skema warna Element Plus ikut token (skin %s, dark %s)', (skin, dark) => {
  const setup = () => render(skin, dark)

  it('teks sel memakai --foreground dan header --muted-foreground', () => {
    const { color } = setup()
    expect(color('td')).toBe(color('fg'))
    expect(color('th')).toBe(color('muted'))
  })

  it('baris dan header transparan supaya permukaan Card terlihat', () => {
    const { style } = setup()
    expect(style('tr').backgroundColor).toBe('rgba(0, 0, 0, 0)')
    expect(style('th').backgroundColor).toBe('rgba(0, 0, 0, 0)')
  })

  it('garis sel memakai --border', () => {
    const { style, color } = setup()
    expect(style('td').borderBottomColor).toBe(color('border'))
  })

  it('palet dasar --el-* di :root mengikuti token, bukan putih bawaan Element Plus', () => {
    const { color, root } = setup()
    expect(color('el-bg')).toBe(color('card'))
    expect(color('el-blank')).toBe(color('card'))
    expect(color('el-text')).toBe(color('fg'))
    expect(root.getPropertyValue('color-scheme').trim()).toBe(dark ? 'dark' : 'light')
  })
})
