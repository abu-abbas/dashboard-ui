<script setup lang="ts">
import { computed } from 'vue'
import { formatValue } from '@/lib/format'
import { cn } from '@/lib/utils'

defineOptions({ name: 'MetricValue' })

const props = withDefaults(
  defineProps<{
    value: number | string | null | undefined
    /** Satuan, mis. 'C', 'F', 'kg', 'bpm', '%'. */
    unit?: string
    /** Simbol yang menempel ke angka sebelum satuan, mis. '°' (tanda derajat). */
    symbol?: string
    /** Teks sebelum angka, mis. '$' atau 'Rp'. */
    prefix?: string
    decimals?: number
    locale?: string
    signed?: boolean
    /** Singkat angka besar: 2500 → 2.5K / 2,5 rb. */
    compact?: boolean | 'short' | 'long'
    /** `inline`: satuan menempel ukuran sama ("22°F"). `muted`: satuan kecil abu di sampingnya ("98 %"). */
    unitStyle?: 'inline' | 'muted'
    class?: string
    unitClass?: string
  }>(),
  {
    unit: undefined,
    symbol: undefined,
    prefix: undefined,
    decimals: undefined,
    locale: undefined,
    signed: false,
    compact: false,
    unitStyle: 'inline',
    class: undefined,
    unitClass: undefined,
  },
)
const text = computed(() => `${props.prefix ?? ''}${formatValue(props.value, props)}${props.symbol ?? ''}`)
/** Teks lengkap, untuk aria-label atau tooltip. */
defineExpose({ text })
</script>

<template>
  <span :class="cn('tabular-nums', unitStyle === 'muted' && 'inline-flex items-baseline gap-1.5', props.class)" data-slot="metric-value"
    >{{ text
    }}<span
      v-if="unit"
      :class="cn(unitStyle === 'muted' ? 'text-xs font-normal tracking-normal text-muted-foreground' : '', props.unitClass)"
      data-slot="metric-unit"
      >{{ unit }}</span
    ></span
  >
</template>
