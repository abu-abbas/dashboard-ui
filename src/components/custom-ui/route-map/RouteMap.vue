<script setup lang="ts">
import { computed } from 'vue'
import type { Component } from 'vue'
import { Map as MapIcon, Minus, Plus } from 'lucide-vue-next'
import Card from '@/components/ui/Card.vue'
import type { RouteStop } from './types'

defineOptions({ name: 'RouteMap' })

const props = withDefaults(
  defineProps<{
    title?: string
    icon?: Component
    stops?: RouteStop[]
    /** Jumlah gerbong di belakang lokomotif. */
    cars?: number
    /** Indeks gerbong yang disorot oranye (mis. kontainer yang dilacak). */
    highlightCar?: number
    minZoom?: number
    maxZoom?: number
    zoomStep?: number
    /** Sembunyikan tombol zoom. */
    hideZoom?: boolean
  }>(),
  {
    title: 'Route map',
    icon: () => MapIcon,
    stops: () => [],
    cars: 4,
    highlightCar: undefined,
    minZoom: 1,
    maxZoom: 2,
    zoomStep: 0.25,
    hideZoom: false,
  },
)
const zoom = defineModel<number>('zoom', { default: 1 })
defineSlots<{ icon?: () => unknown; title?: () => unknown; overlay?: () => unknown; controls?: () => unknown }>()

const style = computed(() => ({ transform: `scale(${zoom.value})`, transformOrigin: '50% 55%', transition: 'transform 200ms' }))
const rings = Array.from({ length: 9 }, (_, i) => i)
const carList = computed(() => Array.from({ length: Math.max(0, props.cars) }, (_, i) => i))
const lit = computed(() => props.highlightCar ?? props.cars - 1)
const ariaLabel = computed(() => {
  const named = props.stops.map((s) => s.label).filter(Boolean)
  return `Terrain map with a train route and ${props.stops.length} stops${named.length ? `: ${named.join(', ')}` : ''}`
})
</script>

<template>
  <Card class="gap-5 p-5">
    <div class="flex items-center gap-3">
      <span class="grid size-12 place-items-center rounded-[var(--radius-md)] bg-muted">
        <slot name="icon"><component :is="icon" class="size-5" /></slot>
      </span>
      <h3 class="text-lg font-semibold tracking-tight">
        <slot name="title">{{ title }}</slot>
      </h3>
    </div>
    <div
      class="relative h-60 overflow-hidden rounded-[var(--radius-xl)] bg-[color-mix(in_srgb,var(--card)_80%,var(--muted))]"
      role="img"
      :aria-label="ariaLabel"
    >
      <svg viewBox="0 0 480 240" preserveAspectRatio="xMidYMid slice" class="size-full" :style="style">
        <path d="M0 150 C 40 130, 90 150, 120 190 C 140 215, 60 240, 0 240 Z" fill="var(--info-soft)" />
        <g v-for="p in stops" :key="p.x" fill="none" stroke="var(--muted-foreground)" stroke-opacity="0.28">
          <ellipse v-for="r in rings" :key="r" :cx="p.x" :cy="p.y" :rx="14 + r * 13" :ry="10 + r * 9" />
        </g>
        <g v-for="p in stops" :key="`m${p.x}`">
          <title v-if="p.label">{{ p.label }}</title>
          <path
            :d="`M ${p.x - 10} ${p.y + 10} L ${p.x - 2} ${p.y - 14} L ${p.x + 12} ${p.y + 10} Z`"
            fill="color-mix(in srgb, var(--foreground) 18%, var(--card))"
          />
          <path :d="`M ${p.x} ${p.y - 34} c -6 0 -10 4 -10 9 c 0 7 10 15 10 15 s 10 -8 10 -15 c 0 -5 -4 -9 -10 -9 z`" fill="var(--primary)" />
          <circle :cx="p.x" :cy="p.y - 25" r="3" fill="var(--card)" />
        </g>
        <line x1="-10" y1="120" x2="500" y2="200" stroke="var(--foreground)" stroke-opacity="0.55" stroke-width="3" />
        <g transform="rotate(8 240 160)">
          <rect
            v-for="c in carList"
            :key="c"
            :x="110 + c * 62"
            y="134"
            width="56"
            height="22"
            rx="2"
            :fill="c === lit ? 'var(--brand)' : 'color-mix(in srgb, var(--foreground) 18%, var(--card))'"
          />
          <rect :x="112 + carList.length * 62" y="130" width="64" height="30" rx="4" fill="color-mix(in srgb, var(--foreground) 35%, var(--card))" />
        </g>
      </svg>
      <slot name="overlay" />
      <slot name="controls">
        <div
          v-if="!hideZoom"
          class="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1 rounded-[var(--radius-lg)] bg-card/80 p-1 shadow-[var(--shadow-sm)] backdrop-blur"
        >
          <button
            type="button"
            aria-label="Zoom out"
            class="grid size-10 place-items-center rounded-[var(--radius-md)] bg-card hover:bg-muted disabled:opacity-45"
            :disabled="zoom <= minZoom"
            @click="zoom = Math.max(minZoom, zoom - zoomStep)"
          >
            <Minus class="size-4" />
          </button>
          <button
            type="button"
            aria-label="Zoom in"
            class="grid size-10 place-items-center rounded-[var(--radius-md)] bg-card hover:bg-muted disabled:opacity-45"
            :disabled="zoom >= maxZoom"
            @click="zoom = Math.min(maxZoom, zoom + zoomStep)"
          >
            <Plus class="size-4" />
          </button>
        </div>
      </slot>
    </div>
  </Card>
</template>
