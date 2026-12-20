<script lang="ts">
export const meta = {
  title: 'Checkbox',
  description: 'Checked, unchecked and indeterminate states.',
  tokens: ['primary', 'input', 'radius-xs'],
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import Checkbox from '@/components/ui/Checkbox.vue'

const a = ref(true)
const b = ref(false)
</script>

<template>
  <div class="flex items-center gap-6">
    <Checkbox v-model="a" label="Checked" />
    <Checkbox v-model="b" label="Unchecked" />
    <Checkbox :model-value="false" indeterminate label="Indeterminate" />
  </div>
</template>
