<script setup lang="ts">
import { onMounted, computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useOrdersStore } from '@/stores/orders'
import { useAuthStore } from '@/stores/auth'
import type { OrderStatus } from '@/types'
import SkeletonCard from '@/components/SkeletonCard.vue'
import { useToast } from '@/composables/useToast'
import { formatCurrency } from '@/utils/formatCurrency'
import OrderModal from '@/components/OrderModal.vue'

const toast = useToast()
const router = useRouter()
const store = useOrdersStore()
const auth = useAuthStore()

const canManage = computed(() => auth.isManager || auth.isAdmin)
const isOrderModalOpen = ref(false)
const editingOrder = ref<Order | null>(null)

const changeStatus = (id: number, newStatus: string) => {
  store.updateOrderStatus(id, newStatus)
  toast.addToast(`Статус заказа #${id} изменён на "${newStatus}"`, 'success')
}

onMounted(() => {
  store.fetchOrders()
})

const openCreateOrder = () => {
  editingOrder.value = null
  isOrderModalOpen.value = true
}

const openEditOrder = (order: Order) => {
  editingOrder.value = order
  isOrderModalOpen.value = true
}

const saveOrder = (data: Partial<Order>) => {
  if (editingOrder.value) {
    store.updateOrder(editingOrder.value.id, data)
    toast.addToast(`Заказ #${editingOrder.value.id} обновлён`, 'success')
  } else {
    const newOrder: Order = {
      id: Date.now(),
      customerId: Math.floor(Math.random() * 100),
      items: [],
      createdAt: new Date().toISOString(),
      ...data,
      customerName: data.customerName || 'Без имени',
      totalAmount: data.totalAmount || 0,
      status: (data.status as OrderStatus) || 'new',
    }
    store.createOrder(newOrder)
    toast.addToast('Заказ создан', 'success')
  }
  editingOrder.value = null
}

const statuses: { value: OrderStatus | 'all'; label: string; color: string }[] = [
  { value: 'all', label: 'Все', color: 'bg-gray-500' },
  { value: 'new', label: 'Новые', color: 'bg-blue-500' },
  { value: 'processing', label: 'В работе', color: 'bg-yellow-500' },
  { value: 'shipped', label: 'Отправлен', color: 'bg-purple-500' },
  { value: 'delivered', label: 'Доставлен', color: 'bg-green-500' },
]

const closeOrderModal = () => {
  isOrderModalOpen.value = false
  editingOrder.value = null
}
</script>

<template>
  <div>
    <!-- Заголовок -->
    <div class="flex justify-between mb-6">
      <h1 class="text-2xl font-bold">📦 Заказы</h1>

      <div class="flex gap-2">
        <button
          v-if="auth.isManager || auth.isAdmin"
          @click="store.exportToCSV()"
          class="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition flex items-center gap-2"
        >
          📥 Экспорт CSV
        </button>

        <button
          v-if="auth.isManager || auth.isAdmin"
          @click="openCreateOrder"
          class="btn btn--primary"
        >
          + Создать заказ
        </button>
      </div>
    </div>

    <!-- Фильтры и поиск -->
    <div class="bg-white p-4 rounded-lg shadow mb-6">
      <div class="flex flex-col md:flex-row gap-4">
        <div class="flex-1">
          <input
            v-model="store.searchQuery"
            type="text"
            placeholder="Поиск по клиенту или ID..."
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
          />
        </div>

        <div class="flex gap-2 flex-wrap">
          <button
            v-for="status in statuses"
            :key="status.value"
            @click="store.statusFilter = status.value"
            class="px-4 py-2 rounded-lg text-white text-sm font-medium transition"
            :class="[
              status.color,
              store.statusFilter === status.value
                ? 'ring-2 ring-offset-2 ring-gray-400'
                : 'opacity-60 hover:opacity-100',
            ]"
          >
            {{ status.label }}
          </button>
        </div>
      </div>

      <div class="mt-4 pt-4 border-t flex gap-6 text-sm">
        <div>
          <span class="text-gray-500">Найдено:</span>
          <span class="ml-2 font-bold">{{ store.filteredOrders.length }}</span>
        </div>
        <div>
          <span class="text-gray-500">Общая сумма:</span>
          <span class="ml-2 font-bold">{{ formatCurrency(store.totalRevenue) }}</span>
        </div>
      </div>
    </div>

    <!-- Индикатор загрузки -->
    <div v-if="store.loading" class="space-y-4">
      <SkeletonCard v-for="i in 5" :key="i" />
    </div>

    <!-- Сообщение об ошибке -->
    <div v-else-if="store.error" class="bg-red-100 text-red-700 p-4 rounded-lg">
      {{ store.error }}
    </div>

    <!-- Список заказов -->
    <div v-else class="space-y-4">
      <div
        v-for="order in store.paginatedOrders"
        :key="order.id"
        class="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden"
      >
        <div class="p-4">
          <div class="flex justify-between items-start">
            <div class="flex gap-4">
              <div
                class="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white font-bold text-lg"
              >
                {{ order.customerName.charAt(0) }}
              </div>

              <div>
                <div class="flex items-center gap-2">
                  <span class="font-bold text-lg">Заказ #{{ order.id }}</span>
                  <span
                    class="px-2 py-1 rounded-full text-xs font-medium text-white"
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

                <p class="text-gray-600">{{ order.customerName }}</p>
                <p class="text-sm text-gray-400">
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
            </div>

            <div class="text-right">
              <div class="flex justify-end items-center gap-2 mb-1">
                <p class="text-2xl font-bold text-gray-800">
                  {{ formatCurrency(order.totalAmount) }}
                </p>

                <button
                  v-if="canManage"
                  @click.stop="openEditOrder(order)"
                  class="text-gray-400 hover:text-blue-600 transition p-1"
                  title="Редактировать заказ"
                >
                  ✏️
                </button>
              </div>

              <div class="flex gap-2 mt-2 justify-end">
                <button
                  v-if="canManage && order.status === 'new'"
                  @click.stop="changeStatus(order.id, 'processing')"
                  class="px-3 py-1 text-xs bg-yellow-100 text-yellow-700 rounded hover:bg-yellow-200 transition"
                >
                  📝 В работу
                </button>
                <button
                  v-if="canManage && order.status === 'processing'"
                  @click.stop="changeStatus(order.id, 'shipped')"
                  class="px-3 py-1 text-xs bg-purple-100 text-purple-700 rounded hover:bg-purple-200 transition"
                >
                  📦 Отправить
                </button>
                <button
                  v-if="canManage && order.status === 'shipped'"
                  @click.stop="changeStatus(order.id, 'delivered')"
                  class="px-3 py-1 text-xs bg-green-100 text-green-700 rounded hover:bg-green-200 transition"
                >
                  ✅ Доставлен
                </button>
                <router-link
                  :to="`/orders/${order.id}`"
                  class="px-3 py-1 text-xs bg-blue-100 text-blue-700 rounded hover:bg-blue-200 transition"
                >
                  Подробнее
                </router-link>
              </div>
            </div>
          </div>

          <div v-if="order.items && order.items.length > 0" class="mt-4 pt-4 border-t">
            <p class="text-sm text-gray-500 mb-2">Товары:</p>
            <div class="flex gap-2 flex-wrap">
              <span
                v-for="item in order.items.slice(0, 3)"
                :key="item.id"
                class="px-2 py-1 bg-gray-100 rounded text-xs"
              >
                {{ item.name }}
              </span>
              <span v-if="order.items.length > 3" class="px-2 py-1 text-xs text-gray-500">
                +{{ order.items.length - 3 }} ещё
              </span>
            </div>
          </div>
        </div>

        <div
          class="h-1 w-full"
          :class="{
            'bg-blue-500': order.status === 'new',
            'bg-yellow-500': order.status === 'processing',
            'bg-purple-500': order.status === 'shipped',
            'bg-green-500': order.status === 'delivered',
            'bg-red-500': order.status === 'cancelled',
          }"
        />
      </div>

      <p
        v-if="!store.paginatedOrders.length"
        class="text-gray-500 text-center py-10 bg-white rounded-lg"
      >
        Заказы не найдены
      </p>
    </div>

    <div v-if="store.totalPages > 1" class="mt-6 flex justify-center items-center gap-2">
      <button
        @click="store.prevPage()"
        :disabled="store.currentPage === 1"
        class="px-4 py-2 rounded border disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
      >
        ← Назад
      </button>

      <div class="flex gap-1">
        <button
          v-for="page in store.totalPages"
          :key="page"
          @click="store.goToPage(page)"
          class="w-10 h-10 rounded border flex items-center justify-center"
          :class="{
            'bg-blue-600 text-white border-blue-600': store.currentPage === page,
            'hover:bg-gray-50': store.currentPage !== page,
          }"
        >
          {{ page }}
        </button>
      </div>

      <button
        @click="store.nextPage()"
        :disabled="store.currentPage === store.totalPages"
        class="px-4 py-2 rounded border disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
      >
        Вперёд →
      </button>
    </div>

    <p class="text-center text-sm text-gray-500 mt-2">
      Страница {{ store.currentPage }} из {{ store.totalPages }} ({{ store.filteredOrders.length }}
      заказов)
    </p>

    <OrderModal
      :is-open="isOrderModalOpen"
      :order="editingOrder"
      @close="closeOrderModal"
      @save="saveOrder"
    />
  </div>
</template>
