<script lang="ts">
export const meta = {
  title: 'List',
  description: 'Appointment rows with avatar, sub-line and soft status badge.',
  tokens: ['radius-md', 'muted', 'success-soft', 'warning-soft'],
}
</script>

<script setup lang="ts">
import Badge from '@/components/ui/Badge.vue'
import Card from '@/components/ui/Card.vue'

const rows = [
  { initials: 'RA', name: 'Rahim Ahmed', note: 'Follow-up · ECG review', time: '09:30', done: true },
  { initials: 'NJ', name: 'Nusrat Jahan', note: 'Blood test results', time: '10:15', done: false },
  { initials: 'KH', name: 'Karim Hossain', note: 'Cardiology consult', time: '11:00', done: false },
]
</script>

<template>
  <Card class="w-full max-w-md gap-2 px-3">
    <h3 class="px-3 pb-1 text-base font-semibold">Today's Appointments</h3>
    <div v-for="r in rows" :key="r.name" class="flex items-center gap-3 rounded-[var(--radius-md)] p-3 hover:bg-muted">
      <span class="grid size-9 place-items-center rounded-full bg-accent text-xs font-semibold text-accent-foreground">{{ r.initials }}</span>
      <div class="flex-1">
        <p class="text-sm font-semibold">{{ r.name }}</p>
        <p class="text-xs text-muted-foreground">{{ r.note }}</p>
      </div>
      <span class="text-xs font-medium text-muted-foreground">{{ r.time }}</span>
      <Badge :variant="r.done ? 'success' : 'warning'">{{ r.done ? 'Done' : 'Waiting' }}</Badge>
    </div>
  </Card>
</template>
