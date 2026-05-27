<script setup lang="ts">
import { ref } from 'vue'
import type { Order, OrderStatus } from '@/types'

const order = ref<Order>({
  id: 101,
  customerId: 55,
  customerName: 'Иван Петров',
  items: [
    { productId: 1, quantity: 2, priceAtPurchase: 1500 },
    { productId: 3, quantity: 1, priceAtPurchase: 4500 },
  ],
  totalAmount: 7500,
  status: 'new',
  createdAt: new Date().toISOString(),
})

const updateStatus = (newStatus: OrderStatus) => {
  order.value.status = newStatus
  console.log(`Статус заказа #${order.value.id} изменен на ${newStatus}`)
}
</script>

<template>
  <div class="p-10 max-w-2xl mx-auto">
    <h1 class="text-3xl font-bold mb-6 text-gray-800">CRM Dashboard</h1>

    <!-- Карточка заказа -->
    <div class="bg-white p-6 rounded-lg shadow-md border border-gray-200">
      <div class="flex justify-between items-start mb-4">
        <div>
          <h2 class="text-xl font-semibold text-gray-900">Заказ #{{ order.id }}</h2>
          <p class="text-gray-500">Клиент: {{ order.customerName }}</p>
        </div>

        <!-- Бейдж статуса -->
        <span
          class="px-3 py-1 rounded-full text-sm font-medium uppercase"
          :class="{
            'bg-blue-100 text-blue-800': order.status === 'new',
            'bg-yellow-100 text-yellow-800': order.status === 'processing',
            'bg-purple-100 text-purple-800': order.status === 'shipped',
            'bg-green-100 text-green-800': order.status === 'delivered',
            'bg-red-100 text-red-800': order.status === 'cancelled',
          }"
        >
          {{ order.status }}
        </span>
      </div>

      <div class="mb-6">
        <h3 class="font-medium text-gray-700 mb-2">Товары:</h3>
        <ul class="space-y-2">
          <li
            v-for="item in order.items"
            :key="item.productId"
            class="flex justify-between text-sm"
          >
            <span>Товар #{{ item.productId }} (x{{ item.quantity }})</span>
            <span class="font-mono">{{ item.priceAtPurchase * item.quantity }} ₽</span>
          </li>
        </ul>
        <div class="mt-4 pt-4 border-t flex justify-between font-bold text-lg">
          <span>Итого:</span>
          <span>{{ order.totalAmount }} ₽</span>
        </div>
      </div>

      <!-- Кнопки управления -->
      <div class="flex gap-2 flex-wrap">
        <button
          @click="updateStatus('processing')"
          class="px-4 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600 transition"
        >
          В работу
        </button>
        <button
          @click="updateStatus('shipped')"
          class="px-4 py-2 bg-purple-500 text-white rounded hover:bg-purple-600 transition"
        >
          Отправлен
        </button>
        <button
          @click="updateStatus('delivered')"
          class="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition"
        >
          Доставлен
        </button>
        <button
          @click="updateStatus('cancelled')"
          class="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition"
        >
          Отмена
        </button>
      </div>
    </div>
  </div>
</template>
