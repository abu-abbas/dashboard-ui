<script setup lang="ts">
import type { Component } from 'vue'
import { Inbox } from 'lucide-vue-next'

defineOptions({ name: 'EmptyState' })

withDefaults(defineProps<{ title: string; description?: string; icon?: Component }>(), { description: undefined, icon: () => Inbox })
defineSlots<{ default?: () => unknown; action?: () => unknown }>()
</script>

<template>
  <div class="flex flex-col items-center gap-3 rounded-[var(--radius-xl)] border border-dashed bg-card px-6 py-10 text-center">
    <span class="grid size-12 place-items-center rounded-full bg-accent text-accent-foreground"><component :is="icon" class="size-6" /></span>
    <div class="space-y-1">
      <h3 class="text-base font-semibold tracking-tight">{{ title }}</h3>
      <p v-if="description" class="text-sm text-muted-foreground">{{ description }}</p>
      <div v-if="$slots.default" class="text-sm text-muted-foreground"><slot /></div>
    </div>
    <div v-if="$slots.action"><slot name="action" /></div>
  </div>
</template>
