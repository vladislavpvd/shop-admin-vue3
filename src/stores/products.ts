import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Product } from '@/types'
import axios from 'axios'

export const useProductsStore = defineStore('products', () => {
  const products = ref<Product[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  // Фильтры
  const searchQuery = ref('')
  const categoryFilter = ref<string>('all')

  // Отфильтрованные товары
  const filteredProducts = computed(() => {
    return products.value.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.value.toLowerCase())
      const matchesCategory = categoryFilter.value === 'all' || product.category === categoryFilter.value
      return matchesSearch && matchesCategory
    })
  })

  // Статистика
  const totalProducts = computed(() => products.value.length)
  const totalValue = computed(() => products.value.reduce((sum, p) => sum + p.price * p.stock, 0))
  const lowStockProducts = computed(() => products.value.filter(p => p.stock < 10).length)

  // Загрузка товаров
  const fetchProducts = async () => {
    loading.value = true
    error.value = null

    try {
      const response = await axios.get('https://fakestoreapi.com/products?limit=20')

      products.value = response.data.map((item: any) => ({
        id: item.id,
        name: item.title,
        price: item.price,
        stock: Math.floor(Math.random() * 100),
        category: item.category,
        image: item.image,
        description: item.description
      }))

    } catch (e) {
      error.value = 'Не удалось загрузить товары'
      console.error(e)
    } finally {
      loading.value = false
    }
  }

  // Обновить товар
  const updateProduct = (id: number, data: Partial<Product>) => {
    const product = products.value.find(p => p.id === id)
    if (product) {
      Object.assign(product, data)
    }
  }

  // Удалить товар
  const deleteProduct = (id: number) => {
    products.value = products.value.filter(p => p.id !== id)
  }

  // Добавить товар
  const addProduct = (product: Product) => {
    products.value.push(product)
  }

  return {
    products,
    loading,
    error,
    fetchProducts,
    updateProduct,
    deleteProduct,
    addProduct,
    searchQuery,
    categoryFilter,
    filteredProducts,
    totalProducts,
    totalValue,
    lowStockProducts
  }
})
