<script setup lang="ts">
import { RotateCcw } from 'lucide-vue-next'
import Sheet from '@/components/ui/Sheet.vue'
import Button from '@/components/ui/Button.vue'
import Checkbox from '@/components/ui/Checkbox.vue'
import SegmentedTabs from '@/components/ui/SegmentedTabs.vue'
import TweakPreview from './TweakPreview.vue'
import { panelOpen, resetTweaks, tweaks, type FontSize, type Shape, type Skin } from '@/composables/useTweaks'

type BoolKey = 'headerFixed' | 'navFullHeight' | 'navFixed' | 'navCollapsed' | 'navMinified' | 'navDark' | 'colorblind' | 'highContrast'
interface Group {
  title: string
  items: { key: BoolKey; label: string }[]
}

const groups: Group[] = [
  {
    title: 'Primary settings',
    items: [
      { key: 'headerFixed', label: 'Header position fixed' },
      { key: 'navFullHeight', label: 'Navigation full height' },
    ],
  },
  {
    title: 'Addon settings',
    items: [
      { key: 'navFixed', label: 'Navigation position fixed' },
      { key: 'navCollapsed', label: 'Navigation collapsed' },
    ],
  },
  {
    title: 'Misc settings',
    items: [
      { key: 'navMinified', label: 'Navigation minified' },
      { key: 'navDark', label: 'Dark navigation' },
    ],
  },
  {
    title: 'Aria settings',
    items: [
      { key: 'colorblind', label: 'Colorblind mode' },
      { key: 'highContrast', label: 'High contrast mode' },
    ],
  },
]

interface Theme {
  id: string
  label: string
  skin: Skin
  dark: boolean
  bg: string
  fg: string
  accent: string
}
const themes: Theme[] = [
  { id: 'ms-light', label: 'Medisense', skin: 'warm', dark: false, bg: '#f4f4f4', fg: '#ffffff', accent: '#f36b3d' },
  { id: 'ms-dark', label: 'Medisense Dark', skin: 'warm', dark: true, bg: '#0e0e0e', fg: '#191919', accent: '#ff7a4d' },
  { id: 'fx-light', label: 'FleetX', skin: 'cool', dark: false, bg: '#eeeeee', fg: '#fbfbfb', accent: '#f04c33' },
  { id: 'fx-dark', label: 'FleetX Dark', skin: 'cool', dark: true, bg: '#0f0f0f', fg: '#1a1a1a', accent: '#ff6a4d' },
]
const isActive = (t: Theme): boolean => tweaks.skin === t.skin && tweaks.dark === t.dark
function pick(t: Theme): void {
  tweaks.skin = t.skin
  tweaks.dark = t.dark
}

const shapes: { value: Shape; label: string }[] = [
  { value: 'square', label: 'Soft square' },
  { value: 'pill', label: 'Pill' },
]
const sizes: { value: FontSize; label: string }[] = [
  { value: 'sm', label: 'Small' },
  { value: 'md', label: 'Default' },
  { value: 'lg', label: 'Large' },
]
</script>

<template>
  <Sheet v-model:open="panelOpen" title="App Builder">
    <div class="space-y-6 p-5">
      <div class="flex items-center justify-between">
        <span class="text-xs font-semibold uppercase tracking-[0.06em] text-muted-foreground">Preview</span>
      </div>
      <TweakPreview />

      <section v-for="g in groups" :key="g.title" class="space-y-3">
        <h3 class="text-xs font-semibold uppercase tracking-[0.06em] text-muted-foreground">{{ g.title }}</h3>
        <label v-for="i in g.items" :key="i.key" class="flex cursor-pointer items-center gap-3 text-sm font-medium">
          <Checkbox v-model="tweaks[i.key]" :label="i.label" />
          <span>{{ i.label }}</span>
        </label>
      </section>

      <section class="space-y-3">
        <h3 class="text-xs font-semibold uppercase tracking-[0.06em] text-muted-foreground">Button and badge shape</h3>
        <SegmentedTabs v-model="tweaks.shape" :options="shapes" />
      </section>

      <section class="space-y-3">
        <h3 class="text-xs font-semibold uppercase tracking-[0.06em] text-muted-foreground">Font size</h3>
        <SegmentedTabs v-model="tweaks.fontSize" :options="sizes" />
      </section>

      <section class="space-y-3">
        <h3 class="text-xs font-semibold uppercase tracking-[0.06em] text-muted-foreground">Themes</h3>
        <div class="grid grid-cols-2 gap-3">
          <button
            v-for="t in themes"
            :key="t.id"
            type="button"
            class="group rounded-[var(--radius-lg)] p-1.5 text-left transition-shadow"
            :class="isActive(t) ? 'inset-ring-2 inset-ring-primary' : 'inset-ring-1 inset-ring-border hover:shadow-[var(--shadow-sm)]'"
            :aria-pressed="isActive(t)"
            @click="pick(t)"
          >
            <span class="relative block h-14 overflow-hidden rounded-[var(--radius-md)]" :style="{ background: t.bg }">
              <span class="absolute left-2 top-2 h-3 w-8 rounded-[4px]" :style="{ background: t.accent }" />
              <span class="absolute bottom-2 left-2 right-2 top-7 rounded-[6px]" :style="{ background: t.fg }" />
            </span>
            <span class="mt-1.5 block px-1 text-xs font-semibold">{{ t.label }}</span>
          </button>
        </div>
      </section>

      <Button variant="outline" class="w-full" @click="resetTweaks"><RotateCcw /> Reset to default</Button>
    </div>
  </Sheet>
</template>
