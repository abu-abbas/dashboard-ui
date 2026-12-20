<script lang="ts">
export const meta = {
  title: 'Tabs',
  description: 'Segmented tab list on a muted track.',
  tokens: ['muted', 'card', 'radius-button', 'shadow-sm'],
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import SegmentedTabs from '@/components/ui/SegmentedTabs.vue'

const tab = ref('patients')
const options = [
  { value: 'overview', label: 'Overview' },
  { value: 'patients', label: 'Patients' },
  { value: 'diagnostics', label: 'Diagnostics' },
  { value: 'reports', label: 'Reports' },
]
</script>

<template>
  <SegmentedTabs v-model="tab" :options="options" />
</template>
