<script setup lang="ts">
import { Line } from 'vue-chartjs'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'
import { computed } from 'vue'
import { useOrdersStore } from '@/stores/orders'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend)

const store = useOrdersStore()

const chartData = computed(() => {
  const labels = store.orders.map((_, i) => `Заказ #${i + 1}`)
  const data = store.orders.map((o) => o.totalAmount)

  return {
    labels,
    datasets: [
      {
        label: 'Сумма заказа (₽)',
        backgroundColor: 'rgba(59, 130, 246, 0.5)',
        borderColor: 'rgba(59, 130, 246, 1)',
        data,
      },
    ],
  }
})

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'top' as const,
    },
  },
}
</script>

<template>
  <div class="bg-white p-6 rounded-lg shadow h-80">
    <Line :data="chartData" :options="chartOptions" />
  </div>
</template>
