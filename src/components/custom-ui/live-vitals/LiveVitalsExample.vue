<script lang="ts">
export const meta = {
  title: 'Live vitals',
  group: 'Widgets',
  description:
    'Trace ECG gaya monitor pasien: kursor menggambar dari kiri ke kanan, celah di depannya menghapus garis lama, dan ikon hati berdenyut tiap detak sesuai bpm. Demo ini memakai data simulasi yang berubah pelan; komponennya cukup menerima angka lewat props. Trace bisa dijeda dengan prop paused dan otomatis diam bila pengguna memilih reduced motion. Judul, badge, nilai, chart dan tiap item lewat slot.',
  tokens: ['chart-1', 'muted', 'radius-lg'],
}
</script>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { Pause, Play } from 'lucide-vue-next'
import Button from '@/components/ui/Button.vue'
import type { MetricItem } from '@/lib/widget-types'
import LiveVitals from './LiveVitals.vue'

// Data simulasi: tiap nilai bergeser sedikit secara acak dan tetap dalam rentang wajar.
const bpm = ref(72)
const systolic = ref(118)
const diastolic = ref(76)
const spo2 = ref(98)
const temperature = ref(36.8)
const resp = ref(16)
const paused = ref(false)

function drift(value: number, min: number, max: number, step: number, decimals = 0) {
  const next = Math.min(max, Math.max(min, value + (Math.random() * 2 - 1) * step))
  return Number(next.toFixed(decimals))
}

function tick() {
  bpm.value = drift(bpm.value, 64, 84, 2)
  systolic.value = drift(systolic.value, 110, 128, 2)
  diastolic.value = drift(diastolic.value, 70, 84, 1.5)
  spo2.value = drift(spo2.value, 96, 100, 0.6)
  temperature.value = drift(temperature.value, 36.5, 37.2, 0.05, 1)
  resp.value = drift(resp.value, 14, 20, 0.8)
}

let timer: ReturnType<typeof setInterval> | undefined
function start() {
  if (!timer) timer = setInterval(tick, 1500)
}
function stop() {
  clearInterval(timer)
  timer = undefined
}
onMounted(start)
onBeforeUnmount(stop)
watch(paused, (p) => (p ? stop() : start()))

const vitals = computed<MetricItem[]>(() => [
  { label: 'Blood pressure', value: `${systolic.value}/${diastolic.value}`, unit: 'mmHg' },
  { label: 'SpO₂', value: spo2.value, unit: '%' },
  { label: 'Temperature', value: temperature.value, decimals: 1, symbol: '°', unit: 'C' },
  { label: 'Resp. rate', value: resp.value, unit: '/min' },
])
</script>

<template>
  <div class="w-full space-y-3">
    <LiveVitals :value="bpm" unit="bpm" note="normal 60–100" tag="Cardiology" :items="vitals" :paused="paused" />
    <Button variant="outline" size="sm" :aria-pressed="paused" @click="paused = !paused">
      <component :is="paused ? Play : Pause" />
      {{ paused ? 'Lanjutkan' : 'Jeda' }}
    </Button>
  </div>
</template>
