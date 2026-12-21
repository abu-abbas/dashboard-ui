<script lang="ts">
export const meta = {
  title: 'Card',
  description: 'Raised surface for tiles, charts and panels.',
  tokens: ['card', 'radius-xl', 'shadow-card', 'space-6'],
}
</script>

<script setup lang="ts">
import { TrendingUp } from 'lucide-vue-next'
import Badge from '@/components/ui/Badge.vue'
import Card from '@/components/ui/Card.vue'
import CardAction from '@/components/ui/CardAction.vue'
import CardDescription from '@/components/ui/CardDescription.vue'
import CardFooter from '@/components/ui/CardFooter.vue'
import CardHeader from '@/components/ui/CardHeader.vue'
import CardTitle from '@/components/ui/CardTitle.vue'
</script>

<template>
  <Card class="w-72">
    <CardHeader>
      <CardDescription>Total Revenue</CardDescription>
      <CardTitle class="col-span-2 text-[2rem] font-medium leading-none tracking-[-0.03em]">$1,250.00</CardTitle>
      <CardAction class="row-span-1"
        ><Badge variant="success"><TrendingUp />+12.5%</Badge></CardAction
      >
    </CardHeader>
    <CardFooter class="flex-col items-start gap-1 text-sm">
      <span class="font-semibold">Trending up this month</span>
      <span class="text-muted-foreground">Visitors for the last 6 months</span>
    </CardFooter>
  </Card>
</template>
