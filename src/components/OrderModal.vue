<script setup lang="ts">
import { ref, watch } from 'vue'
import type { Order, OrderStatus } from '@/types'

const props = defineProps<{
  order: Order | null
  isOpen: boolean
}>()

const emit = defineEmits<{
  close: []
  save: [order: Partial<Order>]
}>()

const formData = ref<Partial<Order>>({})

watch(
  () => props.order,
  (order) => {
    if (order) {
      formData.value = { ...order }
    } else {
      formData.value = { status: 'new', totalAmount: 0, customerName: '' }
    }
  },
  { immediate: true },
)

const save = () => {
  emit('save', formData.value)
  emit('close')
}

const close = () => {
  emit('close')
}
</script>

<template>
  <Teleport to="body">
    <Transition name="page-fade">
      <div v-if="isOpen" class="fixed inset-0 z-[100] flex items-center justify-center">
        <div class="absolute inset-0 bg-black/60" @click="close"></div>

        <div class="relative bg-white rounded-xl shadow-2xl p-6 w-full max-w-md mx-4">
          <h2 class="text-xl font-bold mb-4">
            {{ order ? 'Редактировать заказ' : 'Новый заказ' }}
          </h2>

          <div class="space-y-4">
            <div>
              <label class="block text-sm text-gray-600 mb-1">Имя клиента</label>
              <input
                v-model="formData.customerName"
                type="text"
                class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <div>
              <label class="block text-sm text-gray-600 mb-1">Сумма (₽)</label>
              <input
                v-model.number="formData.totalAmount"
                type="number"
                class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <div>
              <label class="block text-sm text-gray-600 mb-1">Статус</label>
              <select
                v-model="formData.status"
                class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              >
                <option value="new">Новый</option>
                <option value="processing">В работе</option>
                <option value="shipped">Отправлен</option>
                <option value="delivered">Доставлен</option>
                <option value="cancelled">Отменён</option>
              </select>
            </div>
          </div>

          <div class="flex gap-2 mt-6">
            <button @click="close" class="flex-1 px-4 py-2 border rounded-lg hover:bg-gray-50">
              Отмена
            </button>
            <button
              @click="save"
              class="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Сохранить
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
