<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useOrdersStore } from '@/stores/orders'
import { useAuthStore } from '@/stores/auth'
import { useToast } from '@/composables/useToast'
import { formatCurrency } from '@/utils/formatCurrency'
import OrderModal from '@/components/OrderModal.vue'
import type { Order, OrderStatus } from '@/types'

const router = useRouter()
const route = useRoute()
const store = useOrdersStore()
const auth = useAuthStore()
const toast = useToast()

const isEditModalOpen = ref(false)

const orderId = computed(() => Number(route.params.id))

const order = computed(() => store.getOrderById(orderId.value) || null)

const canManage = computed(() => auth.isManager || auth.isAdmin)

const openEditModal = () => {
  isEditModalOpen.value = true
}

const saveOrder = (data: Partial<Order>) => {
  if (order.value) {
    store.updateOrder(order.value.id, data)
    toast.addToast('Заказ обновлён', 'success')
  }
  isEditModalOpen.value = false
}

const deleteOrder = () => {
  if (confirm('Удалить этот заказ?')) {
    if (order.value) {
      store.deleteOrder(order.value.id)
      toast.addToast('Заказ удалён', 'warning')
      router.push('/orders')
    }
  }
}

const changeStatus = (newStatus: OrderStatus) => {
  if (order.value) {
    store.updateOrderStatus(order.value.id, newStatus)
    toast.addToast(`Статус изменён на "${newStatus}"`, 'success')
  }
}

onMounted(() => {
  if (!order.value) {
    store.fetchOrders()
  }
})
</script>

<template>
  <div>
    <!-- Шапка с кнопками -->
    <div class="flex justify-between items-center mb-6">
      <button @click="router.back()" class="btn btn--secondary">← Назад</button>

      <div class="flex gap-2">
        <button v-if="canManage" @click="openEditModal" class="btn btn--primary">
          ✏️ Редактировать
        </button>
        <button v-if="auth.isAdmin" @click="deleteOrder" class="btn btn--danger">🗑️ Удалить</button>
      </div>
    </div>

    <!-- Карточка заказа -->
    <div v-if="order" class="bg-white rounded-lg shadow p-6">
      <div class="flex items-start gap-4 mb-6">
        <div
          class="w-16 h-16 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white text-2xl font-bold"
        >
          {{ order.customerName.charAt(0) }}
        </div>

        <div class="flex-1">
          <div class="flex items-center gap-3 mb-2">
            <h1 class="text-2xl font-bold">Заказ #{{ order.id }}</h1>
            <span
              class="px-3 py-1 rounded-full text-sm font-medium text-white"
              :class="{
                'bg-blue-500': order.status === 'new',
                'bg-yellow-500': order.status === 'processing',
                'bg-purple-500': order.status === 'shipped',
                'bg-green-500': order.status === 'delivered',
                'bg-red-500': order.status === 'cancelled',
              }"
            >
              {{ order.status }}
            </span>
          </div>

          <p class="text-gray-600 text-lg">{{ order.customerName }}</p>
          <p class="text-gray-400 text-sm">
            {{
              new Date(order.createdAt).toLocaleDateString('ru-RU', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              })
            }}
          </p>
        </div>

        <div class="text-right">
          <p class="text-3xl font-bold text-gray-800 mb-3">
            {{ formatCurrency(order.totalAmount) }}
          </p>

          <!-- Быстрые кнопки статуса -->
          <div class="flex flex-col gap-2" v-if="canManage">
            <button
              v-if="order.status === 'new'"
              @click="changeStatus('processing')"
              class="btn btn--secondary btn--sm"
            >
              📝 Взять в работу
            </button>

            <button
              v-if="order.status === 'processing'"
              @click="changeStatus('shipped')"
              class="btn btn--secondary btn--sm"
            >
              📦 Отправить
            </button>

            <button
              v-if="order.status === 'shipped'"
              @click="changeStatus('delivered')"
              class="btn btn--success btn--sm"
            >
              ✅ Доставлен
            </button>

            <button
              v-if="order.status !== 'delivered' && order.status !== 'cancelled'"
              @click="changeStatus('cancelled')"
              class="btn btn--danger btn--sm"
            >
              ❌ Отменить
            </button>
          </div>
        </div>
      </div>

      <!-- Товары -->
      <div v-if="order.items && order.items.length > 0" class="border-t pt-4">
        <h2 class="font-bold text-lg mb-3">Товары в заказе:</h2>
        <div class="space-y-2">
          <div
            v-for="item in order.items"
            :key="item.id"
            class="flex justify-between items-center p-3 bg-gray-50 rounded"
          >
            <span>{{ item.name }}</span>
            <span class="text-gray-600"
              >{{ item.quantity }} шт. × {{ formatCurrency(item.price) }}</span
            >
          </div>
        </div>
      </div>

      <div v-else class="border-t pt-4 text-center text-gray-400 py-8">Товары не добавлены</div>
    </div>

    <div v-else class="text-center py-10">
      <p class="text-gray-500">Заказ не найден</p>
      <button @click="router.push('/orders')" class="btn btn--primary mt-4">
        К списку заказов
      </button>
    </div>

    <OrderModal
      :is-open="isEditModalOpen"
      :order="order"
      @close="isEditModalOpen = false"
      @save="saveOrder"
    />
  </div>
</template>
