<script setup lang="ts">
import { computed, ref } from 'vue'
import { Map as MapIcon, Minus, Plus } from 'lucide-vue-next'
import Card from '@/components/ui/Card.vue'

const zoom = ref(1)
const style = computed(() => ({ transform: `scale(${zoom.value})`, transformOrigin: '50% 55%', transition: 'transform 200ms' }))
const peaks = [
  { x: 90, y: 80 },
  { x: 250, y: 60 },
  { x: 395, y: 150 },
]
const rings = Array.from({ length: 9 }, (_, i) => i)
const cars = [0, 1, 2, 3]
</script>

<template>
  <Card class="gap-5 p-5">
    <div class="flex items-center gap-3">
      <span class="grid size-12 place-items-center rounded-[var(--radius-md)] bg-muted"><MapIcon class="size-5" /></span>
      <h3 class="text-lg font-semibold tracking-tight">Route map</h3>
    </div>
    <div
      class="relative h-60 overflow-hidden rounded-[var(--radius-xl)] bg-[color-mix(in_srgb,var(--card)_80%,var(--muted))]"
      role="img"
      aria-label="Terrain map with a train route and three stops"
    >
      <svg viewBox="0 0 480 240" preserveAspectRatio="xMidYMid slice" class="size-full" :style="style">
        <path d="M0 150 C 40 130, 90 150, 120 190 C 140 215, 60 240, 0 240 Z" fill="var(--info-soft)" />
        <g v-for="p in peaks" :key="p.x" fill="none" stroke="var(--muted-foreground)" stroke-opacity="0.28">
          <ellipse v-for="r in rings" :key="r" :cx="p.x" :cy="p.y" :rx="14 + r * 13" :ry="10 + r * 9" />
        </g>
        <g v-for="p in peaks" :key="`m${p.x}`">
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
            v-for="c in cars"
            :key="c"
            :x="110 + c * 62"
            y="134"
            width="56"
            height="22"
            rx="2"
            :fill="c === 3 ? 'var(--brand)' : 'color-mix(in srgb, var(--foreground) 18%, var(--card))'"
          />
          <rect x="360" y="130" width="64" height="30" rx="4" fill="color-mix(in srgb, var(--foreground) 35%, var(--card))" />
        </g>
      </svg>
      <div class="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1 rounded-[var(--radius-lg)] bg-card/80 p-1 shadow-[var(--shadow-sm)] backdrop-blur">
        <button
          type="button"
          aria-label="Zoom out"
          class="grid size-10 place-items-center rounded-[var(--radius-md)] bg-card hover:bg-accent disabled:opacity-45"
          :disabled="zoom <= 1"
          @click="zoom = Math.max(1, zoom - 0.25)"
        >
          <Minus class="size-4" />
        </button>
        <button
          type="button"
          aria-label="Zoom in"
          class="grid size-10 place-items-center rounded-[var(--radius-md)] bg-card hover:bg-accent disabled:opacity-45"
          :disabled="zoom >= 2"
          @click="zoom = Math.min(2, zoom + 0.25)"
        >
          <Plus class="size-4" />
        </button>
      </div>
    </div>
  </Card>
</template>
