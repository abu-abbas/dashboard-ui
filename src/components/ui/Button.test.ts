import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import Button from './Button.vue'

describe('Button', () => {
  it('shows a pointer cursor, and not-allowed when disabled', () => {
    const cls = mount(Button, { slots: { default: 'Simpan' } }).classes()
    expect(cls).toContain('cursor-pointer')
    expect(cls).toContain('disabled:cursor-not-allowed')
    expect(cls).not.toContain('disabled:pointer-events-none')
  })
})
