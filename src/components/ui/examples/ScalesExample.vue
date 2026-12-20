<script lang="ts">
export const meta = {
  title: 'Radius and shadow',
  description: 'The radius and shadow scales side by side.',
  tokens: [
    'radius-xs',
    'radius-sm',
    'radius-md',
    'radius',
    'radius-lg',
    'radius-xl',
    'radius-2xl',
    'radius-pill',
    'shadow-xs',
    'shadow-card',
    'shadow-float',
    'shadow-xl',
  ],
}
</script>

<script setup lang="ts">
const radii = ['xs', 'sm', 'md', 'lg', 'xl', '2xl', 'pill']
const shadows = ['xs', 'sm', 'card', 'md', 'float', 'xl', 'inner', 'focus']
</script>

<template>
  <div class="w-full space-y-6">
    <div class="grid grid-cols-4 gap-4 sm:grid-cols-7">
      <div
        v-for="r in radii"
        :key="r"
        class="grid h-16 place-items-center bg-card text-xs font-semibold inset-ring-1 inset-ring-border"
        :style="{ borderRadius: `var(--radius-${r})` }"
      >
        {{ r }}
      </div>
    </div>
    <div class="grid grid-cols-4 gap-4">
      <div
        v-for="s in shadows"
        :key="s"
        class="grid h-16 place-items-center rounded-[var(--radius-lg)] bg-card text-xs font-semibold"
        :style="{ boxShadow: `var(--shadow-${s})` }"
      >
        {{ s }}
      </div>
    </div>
  </div>
</template>
