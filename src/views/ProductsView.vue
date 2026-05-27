<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useProductsStore } from '@/stores/products'
import { useAuthStore } from '@/stores/auth'
import type { Product } from '@/types'
import ProductModal from '@/components/ProductModal.vue'
import ProductSkeleton from '@/components/ProductSkeleton.vue'
import ConfirmModal from '@/components/ConfirmModal.vue'
import { useToast } from '@/composables/useToast'
import { formatCurrency } from '@/utils/formatCurrency'

const toast = useToast()
const store = useProductsStore()
const auth = useAuthStore()
const isModalOpen = ref(false)
const editingProduct = ref<Product | null>(null)
const showDeleteConfirm = ref(false)
const productToDelete = ref<Product | null>(null)

onMounted(() => {
  store.fetchProducts()
})

const openEdit = (product: Product) => {
  editingProduct.value = product
  isModalOpen.value = true
}

const saveProduct = (data: Partial<Product>) => {
  if (editingProduct.value) {
    store.updateProduct(editingProduct.value.id, data)
  }
  editingProduct.value = null

  toast.addToast('Товар успешно сохранён', 'success')
  closeModal()
}

const openDeleteConfirm = (product: Product) => {
  productToDelete.value = product
  showDeleteConfirm.value = true
}

const handleDelete = () => {
  if (productToDelete.value) {
    store.deleteProduct(productToDelete.value.id)
    toast.addToast(`Товар "${productToDelete.value.name}" удалён`, 'warning')
    productToDelete.value = null
  }
}

const closeModal = () => {
  isModalOpen.value = false
  editingProduct.value = null
}

const closeDeleteConfirm = () => {
  showDeleteConfirm.value = false
  productToDelete.value = null
}

const categories = [
  { value: 'all', label: 'Все' },
  { value: 'electronics', label: 'Электроника' },
  { value: 'clothing', label: 'Одежда' },
  { value: 'food', label: 'Еда' },
  { value: 'other', label: 'Другое' },
]
</script>

<template>
  <div>
    <!-- Шапка -->
    <div class="flex flex-col sm:flex-row justify-between items-start gap-4 mb-6">
      <h1 class="text-2xl font-bold">🏷️ Товары</h1>
      <button v-if="auth.isAdmin" class="btn btn--primary" @click="isModalOpen = true">
        + Добавить товар
      </button>
    </div>

    <!-- Статистика -->
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
      <div class="bg-white p-4 rounded-lg shadow">
        <p class="text-sm text-gray-500">Всего товаров</p>
        <p class="text-2xl font-bold">{{ store.totalProducts }}</p>
      </div>
      <div class="bg-white p-4 rounded-lg shadow">
        <p class="text-sm text-gray-500">Общая стоимость</p>
        <p class="text-2xl font-bold">{{ formatCurrency(store.totalValue) }}</p>
      </div>
      <div class="bg-white p-4 rounded-lg shadow">
        <p class="text-sm text-gray-500">Мало на складе</p>
        <p class="text-2xl font-bold text-red-600">{{ store.lowStockProducts }}</p>
      </div>
    </div>

    <!-- Фильтры -->
    <div class="bg-white p-4 rounded-lg shadow flex flex-col sm:flex-row gap-3 mb-6">
      <input
        v-model="store.searchQuery"
        type="text"
        placeholder="🔍 Поиск товаров..."
        class="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
      />
      <select
        v-model="store.categoryFilter"
        class="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
      >
        <option v-for="cat in categories" :key="cat.value" :value="cat.value">
          {{ cat.label }}
        </option>
      </select>
    </div>

    <!-- Сетка товаров -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div
        v-for="product in store.filteredProducts"
        :key="product.id"
        class="product-card bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden"
      >
        <div class="h-48 bg-gray-100 flex items-center justify-center p-4">
          <img
            :src="product.image"
            :alt="product.name"
            class="max-h-full max-w-full object-contain"
          />
        </div>

        <div class="p-4">
          <h3 class="font-bold text-lg mb-2 line-clamp-2">{{ product.name }}</h3>
          <p class="text-sm text-gray-500 mb-3 line-clamp-2">{{ product.description }}</p>

          <div class="flex justify-between items-center mb-4">
            <span class="text-xl font-bold">{{ product.price }} ₽</span>
            <span
              class="badge px-2 py-1 rounded-full text-xs font-medium"
              :class="product.stock < 10 ? 'badge--danger' : 'badge--success'"
            >
              {{ product.stock }} шт.
            </span>
          </div>

          <div class="flex gap-2">
            <button
              v-if="auth.isManager || auth.isAdmin"
              @click="openEdit(product)"
              class="btn btn--secondary btn--sm flex-1"
            >
              ✏️ Ред.
            </button>
            <button
              v-if="auth.isAdmin"
              @click="openDeleteConfirm(product)"
              class="btn btn--danger btn--sm flex-1"
            >
              🗑️ Удалить
            </button>
          </div>
        </div>
      </div>

      <p
        v-if="!store.filteredProducts.length"
        class="col-span-full text-center py-10 text-gray-500"
      >
        Товары не найдены
      </p>
    </div>

    <!-- Модалки -->
    <ProductModal
      :is-open="isModalOpen"
      :product="editingProduct"
      @close="closeModal"
      @save="saveProduct"
    />

    <ConfirmModal
      :is-open="showDeleteConfirm"
      title="Удалить товар?"
      confirm-text="Да, удалить"
      cancel-text="Отмена"
      @confirm="handleDelete"
      @close="closeDeleteConfirm"
    >
      <p>
        Удалить <b>"{{ productToDelete?.name }}"</b>? Это действие нельзя отменить.
      </p>
    </ConfirmModal>
  </div>
</template>

<style lang="scss" scoped>
@use '../styles/variables' as *;

.product-card {
  transition: box-shadow $transition;

  &:hover {
    box-shadow: $shadow-hover;
  }
}

.badge {
  &--success {
    background: $success-bg;
    color: #065f46;
  }
  &--danger {
    background: $danger-bg;
    color: $danger;
  }
}

.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
