<script setup lang="ts">
import { TrendingDown, TrendingUp } from 'lucide-vue-next'
import Badge from '@/components/ui/Badge.vue'
import Card from '@/components/ui/Card.vue'
import CardAction from '@/components/ui/CardAction.vue'
import CardDescription from '@/components/ui/CardDescription.vue'
import CardFooter from '@/components/ui/CardFooter.vue'
import CardHeader from '@/components/ui/CardHeader.vue'
import CardTitle from '@/components/ui/CardTitle.vue'

interface Stat {
  label: string
  value: string
  delta: string
  up: boolean
  headline: string
  note: string
}
const stats: Stat[] = [
  { label: 'Total Revenue', value: '$1,250.00', delta: '+12.5%', up: true, headline: 'Trending up this month', note: 'Visitors for the last 6 months' },
  { label: 'New Customers', value: '1,234', delta: '-20%', up: false, headline: 'Down 20% this period', note: 'Acquisition needs attention' },
  { label: 'Active Accounts', value: '45,678', delta: '+12.5%', up: true, headline: 'Strong user retention', note: 'Engagement exceed targets' },
  { label: 'Growth Rate', value: '4.5%', delta: '+4.5%', up: true, headline: 'Steady performance increase', note: 'Meets growth projections' },
]
</script>

<template>
  <div class="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
    <Card v-for="s in stats" :key="s.label">
      <CardHeader>
        <CardDescription>{{ s.label }}</CardDescription>
        <!-- Badge cuma sebaris dengan label; angka besar di baris sendiri selebar kartu supaya badge tidak terdorong keluar. -->
        <CardTitle class="col-span-2 text-[2rem] font-medium leading-none tracking-[-0.03em] tabular-nums">{{ s.value }}</CardTitle>
        <CardAction class="row-span-1">
          <Badge :variant="s.up ? 'success' : 'warning'"><component :is="s.up ? TrendingUp : TrendingDown" />{{ s.delta }}</Badge>
        </CardAction>
      </CardHeader>
      <CardFooter class="flex-col items-start gap-1 text-sm">
        <span class="flex items-center gap-2 font-semibold"><component :is="s.up ? TrendingUp : TrendingDown" class="size-4" />{{ s.headline }}</span>
        <span class="text-muted-foreground">{{ s.note }}</span>
      </CardFooter>
    </Card>
  </div>
</template>
