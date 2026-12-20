<script setup lang="ts">
import { cn } from '@/lib/utils'
defineProps<{ class?: string }>()
</script>

<template>
  <div :class="cn('text-base font-semibold leading-snug tracking-tight', $props.class)"><slot /></div>
</template>
