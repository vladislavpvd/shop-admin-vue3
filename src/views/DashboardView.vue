<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useOrdersStore } from '@/stores/orders'
import OrdersChart from '@/components/OrdersChart.vue'

const store = useOrdersStore()

onMounted(() => {
  store.fetchOrders()
})

const totalOrders = computed(() => store.orders.length)
const newOrders = computed(() => store.orders.filter((o) => o.status === 'new').length)
const completedOrders = computed(() => store.orders.filter((o) => o.status === 'delivered').length)
const totalRevenue = computed(() => store.orders.reduce((sum, o) => sum + o.totalAmount, 0))
</script>

<template>
  <div>
    <h1 class="text-2xl font-bold mb-6">📊 Дашборд</h1>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <!-- Карточка 1 -->
      <div class="bg-white p-6 rounded-lg shadow">
        <p class="text-gray-500 text-sm">Всего заказов</p>
        <p class="text-3xl font-bold text-gray-800">{{ totalOrders }}</p>
      </div>

      <!-- Карточка 2 -->
      <div class="bg-white p-6 rounded-lg shadow">
        <p class="text-gray-500 text-sm">Новые заказы</p>
        <p class="text-3xl font-bold text-blue-600">{{ newOrders }}</p>
      </div>

      <!-- Карточка 3 -->
      <div class="bg-white p-6 rounded-lg shadow">
        <p class="text-gray-500 text-sm">Доставлено</p>
        <p class="text-3xl font-bold text-green-600">{{ completedOrders }}</p>
      </div>

      <!-- Карточка 4 -->
      <div class="bg-white p-6 rounded-lg shadow">
        <p class="text-gray-500 text-sm">Выручка</p>
        <p class="text-3xl font-bold text-purple-600">{{ totalRevenue }} ₽</p>
      </div>
    </div>

    <!-- Динамика заказов -->
    <div class="mb-8">
      <h2 class="text-xl font-bold mb-4">Динамика заказов</h2>
      <OrdersChart />
    </div>

    <!-- Последние заказы -->
    <div class="mt-8">
      <h2 class="text-xl font-bold mb-4">Последние заказы</h2>
      <div class="bg-white rounded-lg shadow overflow-hidden">
        <table class="w-full">
          <thead class="bg-gray-50">
            <tr>
              <th class="px-6 py-3 text-left text-sm font-medium text-gray-500">ID</th>
              <th class="px-6 py-3 text-left text-sm font-medium text-gray-500">Клиент</th>
              <th class="px-6 py-3 text-left text-sm font-medium text-gray-500">Сумма</th>
              <th class="px-6 py-3 text-left text-sm font-medium text-gray-500">Статус</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="order in store.orders.slice(0, 5)" :key="order.id" class="border-t">
              <td class="px-6 py-4 text-sm font-medium">#{{ order.id }}</td>
              <td class="px-6 py-4 text-sm">{{ order.customerName }}</td>
              <td class="px-6 py-4 text-sm">{{ order.totalAmount }} ₽</td>
              <td class="px-6 py-4 text-sm">
                <span
                  class="px-2 py-1 rounded text-xs uppercase"
                  :class="{
                    'bg-blue-100 text-blue-800': order.status === 'new',
                    'bg-green-100 text-green-800': order.status === 'delivered',
                  }"
                >
                  {{ order.status }}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>
