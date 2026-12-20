<script lang="ts">
export const meta = {
  title: 'Switch',
  description: 'Pill track with a raised thumb.',
  tokens: ['primary', 'muted', 'shadow-inner', 'shadow-sm'],
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import Switch from '@/components/ui/Switch.vue'

const on = ref(true)
const off = ref(false)
</script>

<template>
  <div class="flex items-center gap-6">
    <Switch v-model="on" label="On" />
    <Switch v-model="off" label="Off" />
  </div>
</template>
