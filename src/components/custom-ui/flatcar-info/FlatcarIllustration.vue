<script setup lang="ts">
const props = withDefaults(defineProps<{ top?: 'grey' | 'orange' | 'none'; bottom?: 'grey' | 'orange' | 'none' }>(), { top: 'grey', bottom: 'orange' })
const bare = props.top === 'none' && props.bottom === 'none'
const fill = (t: 'grey' | 'orange' | 'none'): string => (t === 'orange' ? 'var(--brand)' : 'color-mix(in srgb, var(--foreground) 14%, var(--card))')
const ribs = Array.from({ length: 28 }, (_, i) => 46 + i * 7.6)
const wheels = [62, 86, 214, 238]
</script>

<template>
  <svg :viewBox="bare ? '0 86 300 38' : '0 0 300 124'" class="h-auto w-full" role="img" aria-label="Flatcar with containers">
    <g v-if="props.top !== 'none'">
      <rect x="40" y="6" width="220" height="42" rx="2" :fill="fill(props.top)" />
      <line v-for="x in ribs" :key="`t${x}`" :x1="x" :x2="x" y1="9" y2="45" stroke="var(--foreground)" stroke-opacity="0.12" />
    </g>
    <g v-if="props.bottom !== 'none'">
      <rect x="40" y="50" width="220" height="42" rx="2" :fill="fill(props.bottom)" />
      <line v-for="x in ribs" :key="`b${x}`" :x1="x" :x2="x" y1="53" y2="89" stroke="var(--foreground)" stroke-opacity="0.14" />
    </g>
    <rect x="22" y="92" width="256" height="9" rx="2" fill="color-mix(in srgb, var(--foreground) 55%, var(--card))" />
    <circle v-for="x in wheels" :key="x" :cx="x" cy="106" r="8" fill="var(--foreground)" fill-opacity="0.85" />
    <line x1="14" x2="286" y1="116" y2="116" stroke="var(--foreground)" stroke-opacity="0.5" stroke-width="2" />
  </svg>
</template>
