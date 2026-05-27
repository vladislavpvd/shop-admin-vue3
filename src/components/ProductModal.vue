<script setup lang="ts">
import { ref, watch } from 'vue'
import type { Product } from '@/types'

const props = defineProps<{
  product: Product | null
  isOpen: boolean
}>()

const emit = defineEmits<{
  close: []
  save: [product: Partial<Product>]
}>()

const formData = ref<Partial<Product>>({})

watch(() => props.product, (product) => {
  if (product) {
    formData.value = { ...product }
  }
}, { immediate: true })

const save = () => {
  emit('save', formData.value)
  emit('close')
}

const close = () => {
  emit('close')
}
</script>

<template>
  <div v-if="isOpen" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
    <div class="bg-white rounded-lg p-6 w-full max-w-md">
      <h2 class="text-xl font-bold mb-4">
        {{ product ? 'Редактировать товар' : 'Новый товар' }}
      </h2>

      <div class="space-y-4">
        <div>
          <label class="block text-sm text-gray-600 mb-1">Название</label>
          <input
            v-model="formData.name"
            type="text"
            class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        <div>
          <label class="block text-sm text-gray-600 mb-1">Цена (₽)</label>
          <input
            v-model.number="formData.price"
            type="number"
            class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        <div>
          <label class="block text-sm text-gray-600 mb-1">Количество</label>
          <input
            v-model.number="formData.stock"
            type="number"
            class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        <div>
          <label class="block text-sm text-gray-600 mb-1">Категория</label>
          <select
            v-model="formData.category"
            class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          >
            <option value="electronics">Электроника</option>
            <option value="clothing">Одежда</option>
            <option value="food">Еда</option>
            <option value="other">Другое</option>
          </select>
        </div>
      </div>

      <div class="flex gap-2 mt-6">
        <button
          @click="close"
          class="flex-1 px-4 py-2 border rounded-lg hover:bg-gray-50"
        >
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
</template>
