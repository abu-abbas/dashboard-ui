import { reactive, ref, watch } from 'vue'

export type Skin = 'warm' | 'cool'
export type Shape = 'square' | 'pill'
export type FontSize = 'sm' | 'md' | 'lg'

export interface Tweaks {
  skin: Skin
  dark: boolean
  shape: Shape
  fontSize: FontSize
  headerFixed: boolean
  navFullHeight: boolean
  navFixed: boolean
  navCollapsed: boolean
  navMinified: boolean
  navDark: boolean
  colorblind: boolean
  highContrast: boolean
}

export const defaultTweaks: Tweaks = {
  skin: 'warm',
  dark: false,
  shape: 'square',
  fontSize: 'md',
  headerFixed: true,
  navFullHeight: true,
  navFixed: true,
  navCollapsed: false,
  navMinified: false,
  navDark: false,
  colorblind: false,
  highContrast: false,
}

const STORAGE_KEY = 'dashboard-ui:tweaks'
const FONT_PX: Record<FontSize, string> = { sm: '14px', md: '16px', lg: '17px' }

function load(): Tweaks {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const saved = raw ? { ...defaultTweaks, ...(JSON.parse(raw) as Partial<Tweaks>) } : { ...defaultTweaks }
    if (saved.skin !== 'warm' && saved.skin !== 'cool') saved.skin = 'warm'
    return saved
  } catch {
    return { ...defaultTweaks }
  }
}

export const tweaks = reactive<Tweaks>(load())
export const panelOpen = ref(false)

function apply(t: Tweaks): void {
  const root = document.documentElement
  root.dataset.skin = t.skin
  root.dataset.shape = t.shape
  root.dataset.contrast = t.highContrast ? 'high' : 'normal'
  root.dataset.colorblind = String(t.colorblind)
  root.classList.toggle('dark', t.dark)
  root.style.fontSize = FONT_PX[t.fontSize]
}

watch(
  tweaks,
  (t) => {
    apply(t)
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(t))
    } catch {
      /* storage unavailable */
    }
  },
  { deep: true, immediate: true },
)

export function resetTweaks(): void {
  Object.assign(tweaks, defaultTweaks)
}

export function useTweaks() {
  return { tweaks, panelOpen, resetTweaks }
}
