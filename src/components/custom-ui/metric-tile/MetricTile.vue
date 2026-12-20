<script setup lang="ts">
import type { Component } from 'vue'
import { ArrowUpRight } from 'lucide-vue-next'
import Card from '@/components/ui/Card.vue'

defineProps<{ label: string; value: string; icon: Component }>()
</script>

<template>
  <Card class="gap-5 p-5">
    <div class="flex items-center justify-between">
      <span class="grid size-12 place-items-center rounded-[var(--radius-md)] bg-muted"><component :is="icon" class="size-5" /></span>
      <button
        type="button"
        :aria-label="`Open ${label}`"
        class="grid size-12 place-items-center rounded-[var(--radius-md)] inset-ring-1 inset-ring-border transition-colors hover:bg-accent"
      >
        <ArrowUpRight class="size-5" />
      </button>
    </div>
    <div>
      <p class="text-base">{{ label }}</p>
      <p class="mt-2 text-[1.5rem] font-semibold leading-tight tracking-[-0.02em]">{{ value }}</p>
    </div>
  </Card>
</template>
