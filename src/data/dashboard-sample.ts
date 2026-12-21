// Data contoh untuk halaman Dashboard. Widget tidak lagi menyimpan data sendiri: semuanya lewat props.
import { Activity, Box, Tag, Truck, Weight } from 'lucide-vue-next'
import type { RangeSeries } from '@/components/custom-ui/admissions-chart'
import type { EcgAnnotation } from '@/components/custom-ui/ecg-analysis'
import type { InfoRow } from '@/components/custom-ui/flatcar-info'
import type { PerformanceSeries } from '@/components/custom-ui/monthly-performance'
import type { PerformanceBar } from '@/components/custom-ui/performance-overview'
import type { RouteStop } from '@/components/custom-ui/route-map'
import type { MetricItem } from '@/lib/widget-types'

export const vitals: MetricItem[] = [
  { label: 'Blood pressure', value: '118/76', unit: 'mmHg' },
  { label: 'SpO₂', value: 98, unit: '%' },
  { label: 'Temperature', value: 36.8, symbol: '°', unit: 'C' },
  { label: 'Resp. rate', value: 16, unit: '/min' },
]

export const admissionLabels = ['Nov 1', 'Nov 4', 'Nov 7', 'Nov 10', 'Nov 13', 'Nov 16', 'Nov 19', 'Nov 22', 'Nov 25', 'Nov 28', 'Nov 30']
export const admissionSeries: [RangeSeries, RangeSeries] = [
  { label: 'Admitted', values: [52, 70, 48, 86, 97, 66, 74, 40, 108, 58, 62] },
  { label: 'Discharged', values: [40, 62, 44, 70, 78, 52, 60, 34, 72, 50, 56] },
]

export const ecgAnnotations: EcgAnnotation[] = [
  { label: 'QRS 94 ms', x: 24, y: 14, tone: 'foreground' },
  { label: 'P wave · normal', x: 7, bottom: 10, tone: 'success' },
  { label: 'ST elevation', detail: '+0.2 mV', x: 48, y: 6, variant: 'panel', tone: 'brand' },
]
export const ecgMetrics: MetricItem[] = [
  { label: 'PR interval', value: 162, unit: 'ms', status: 'Normal', tone: 'success' },
  { label: 'QRS duration', value: 94, unit: 'ms', status: 'Normal', tone: 'success' },
  { label: 'QT / QTc', value: 398, unit: 'ms', status: 'Borderline', tone: 'warning' },
  { label: 'ST segment', value: 0.2, signed: true, unit: 'mV', status: 'Review', tone: 'brand' },
  { label: 'Heart axis', value: 45, signed: true, symbol: '°', status: 'Normal', tone: 'success' },
]

export const performanceSeries: PerformanceSeries[] = [
  {
    key: 'recovery',
    label: 'Recovery',
    values: [42, 58, 24, 40, 30, 55, 42, 32, 58, 38, 78, 34],
    headline: 87.4,
    unit: '%',
    caption: 'patient recovery rate',
    delta: '2.4% vs Oct',
  },
  {
    key: 'satisfaction',
    label: 'Satisfaction',
    values: [60, 52, 48, 66, 58, 62, 70, 64, 68, 72, 82, 60],
    headline: '4.6 / 5',
    caption: 'average satisfaction',
    delta: '0.2 vs Oct',
  },
  {
    key: 'revenue',
    label: 'Revenue',
    values: [36, 44, 50, 48, 56, 52, 60, 58, 64, 62, 88, 50],
    headline: 482,
    prefix: '$',
    unit: 'k',
    caption: 'monthly revenue',
    delta: '6.1% vs Oct',
  },
]

export const flatcarRows: InfoRow[] = [
  { icon: Tag, label: 'Type', value: '80ft Intermodal Flatcar' },
  { icon: Weight, label: 'Tare Weight', value: 22800, unit: 'kg' },
  { icon: Activity, label: 'Status', value: 'Available for Loading' },
  { icon: Truck, label: 'Max Payload', value: 68000, unit: 'kg' },
  { icon: Box, label: 'Capacity', value: '2 × 40ft / 4 × 53ft Container' },
]

export const performanceBars: PerformanceBar[] = [
  { label: 'Stability', value: 80 },
  { label: 'Agility', value: 75 },
  { label: 'Durability', value: 85 },
  { label: 'Speed', value: 70 },
]

export const routeStops: RouteStop[] = [
  { x: 90, y: 80, label: 'Northpoint Yard' },
  { x: 250, y: 60, label: 'Westfield Terminal' },
  { x: 395, y: 150, label: 'Harbor Gate' },
]
