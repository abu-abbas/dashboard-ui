<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { Check, ChevronLeft, ChevronRight, Copy } from 'lucide-vue-next'
import Badge from '@/components/ui/Badge.vue'
import Button from '@/components/ui/Button.vue'
import ScrollArea from '@/components/ui/ScrollArea.vue'
import { navigate } from '@/composables/useRoute'
import { registry } from '@/registry'

const props = defineProps<{ slug: string }>()
const index = computed(() => registry.findIndex((c) => c.slug === props.slug))
const entry = computed(() => registry[index.value])
const prev = computed(() => registry[index.value - 1])
const next = computed(() => registry[index.value + 1])
const expanded = ref(false)
const copied = ref(false)
watch(
  () => props.slug,
  () => (expanded.value = false),
)

async function copy(): Promise<void> {
  if (!entry.value) return
  await navigator.clipboard.writeText(entry.value.source)
  copied.value = true
  setTimeout(() => (copied.value = false), 1500)
}
</script>

<template>
  <div v-if="entry" class="mx-auto max-w-4xl space-y-8 p-4 lg:p-8">
    <header class="flex items-start justify-between gap-4">
      <div>
        <h1 class="text-[2rem] font-semibold tracking-[-0.02em]">{{ entry.title }}</h1>
        <p class="mt-1 text-muted-foreground">{{ entry.description }}</p>
      </div>
      <div class="flex gap-1.5">
        <Button variant="outline" size="icon-sm" aria-label="Previous component" :disabled="!prev" @click="prev && navigate(`/components/${prev.slug}`)"
          ><ChevronLeft
        /></Button>
        <Button variant="outline" size="icon-sm" aria-label="Next component" :disabled="!next" @click="next && navigate(`/components/${next.slug}`)"
          ><ChevronRight
        /></Button>
      </div>
    </header>

    <section aria-label="Preview" class="overflow-hidden rounded-[var(--radius-xl)] bg-card shadow-[var(--shadow-card)] inset-ring-1 inset-ring-border">
      <div class="flex min-h-72 items-center justify-center p-8"><component :is="entry.demo" /></div>
      <div class="relative border-t bg-muted/40">
        <div class="flex items-center justify-between px-5 py-2.5">
          <span class="text-xs font-semibold uppercase tracking-[0.06em] text-muted-foreground">{{ entry.slug }}.demo.vue</span>
          <Button variant="ghost" size="icon-sm" aria-label="Copy code" @click="copy"><Check v-if="copied" /><Copy v-else /></Button>
        </div>
        <ScrollArea orientation="horizontal" :class="expanded ? undefined : 'max-h-28'">
          <pre class="px-5 pb-5 font-mono text-[12px] leading-6"><code>{{ entry.source }}</code></pre>
        </ScrollArea>
        <div v-if="!expanded" class="absolute inset-x-0 bottom-0 flex h-24 items-end justify-center bg-gradient-to-t from-card to-transparent pb-4">
          <Button variant="outline" size="sm" @click="expanded = true">View Code</Button>
        </div>
        <div v-else class="flex justify-center pb-4"><Button variant="ghost" size="sm" @click="expanded = false">Hide code</Button></div>
      </div>
    </section>

    <section v-if="entry.tokens?.length" class="space-y-3">
      <h2 class="text-xl font-semibold tracking-tight">Design tokens</h2>
      <div class="flex flex-wrap gap-2">
        <Badge v-for="t in entry.tokens" :key="t" variant="secondary" class="font-mono">--{{ t }}</Badge>
      </div>
    </section>
  </div>
  <div v-else class="p-8 text-muted-foreground">Component not found.</div>
</template>
