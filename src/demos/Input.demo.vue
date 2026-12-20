<script lang="ts">
export const meta = {
  title: 'Input',
  description: '44px field with an input border; focus adds ring and shadow-focus.',
  tokens: ['input', 'ring', 'radius-md', 'shadow-xs', 'shadow-focus'],
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import Input from '@/components/ui/Input.vue'

const name = ref('')
</script>

<template>
  <div class="flex w-full max-w-sm flex-col gap-3">
    <Input v-model="name" placeholder="Patient name" aria-label="Patient name" />
    <Input placeholder="Disabled" disabled aria-label="Disabled" />
  </div>
</template>
