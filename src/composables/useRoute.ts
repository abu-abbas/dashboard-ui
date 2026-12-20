import { computed, ref } from 'vue'

const hash = ref(window.location.hash || '#/')
window.addEventListener('hashchange', () => {
  hash.value = window.location.hash || '#/'
  window.scrollTo({ top: 0 })
})

/** Current path without the leading '#', e.g. '/components/badge'. */
export const path = computed(() => hash.value.replace(/^#/, '') || '/')

export function navigate(to: string): void {
  window.location.hash = to
}
