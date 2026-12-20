<script setup lang="ts">
import Card from '@/components/ui/Card.vue'
import { navigate } from '@/composables/useRoute'
import { registry } from '@/registry'

const groups = (['UI', 'Widgets'] as const).map((g) => ({ name: g, items: registry.filter((c) => c.group === g) }))
</script>

<template>
  <div class="space-y-6 p-4 lg:p-6">
    <header>
      <h1 class="text-[2rem] font-semibold tracking-[-0.02em]">Components</h1>
      <p class="mt-1 text-muted-foreground">
        {{ registry.length }} components from the design system, loaded automatically from <code class="font-mono text-xs">src/demos</code>.
      </p>
    </header>
    <section v-for="g in groups" :key="g.name" class="space-y-4">
      <h2 class="text-xl font-semibold tracking-tight">{{ g.name }}</h2>
      <div class="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        <button v-for="c in g.items" :key="c.slug" type="button" class="text-left" @click="navigate(`/components/${c.slug}`)">
          <Card class="h-full gap-3 transition-shadow hover:shadow-[var(--shadow-md)]">
            <div class="pointer-events-none flex h-32 items-center justify-center overflow-hidden px-6 [&>*]:scale-[0.8]"><component :is="c.demo" /></div>
            <div class="px-6">
              <h2 class="text-base font-semibold">{{ c.title }}</h2>
              <p class="mt-0.5 line-clamp-2 text-sm text-muted-foreground">{{ c.description }}</p>
            </div>
          </Card>
        </button>
      </div>
    </section>
  </div>
</template>
