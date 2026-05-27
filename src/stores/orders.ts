import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'
import type { Order, OrderStatus } from '@/types'
import axios from 'axios'

export const useOrdersStore = defineStore('orders', () => {
  const orders = ref<Order[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  // Фильтры
  const searchQuery = ref('')
  const statusFilter = ref<OrderStatus | 'all'>('all')

  // Пагинация
  const currentPage = ref(1)
  const itemsPerPage = ref(10)

  // Отфильтрованные заказы
  const filteredOrders = computed(() => {
    return orders.value.filter((order) => {
      const matchesSearch =
        order.customerName.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
        order.id.toString().includes(searchQuery.value)

      const matchesStatus = statusFilter.value === 'all' || order.status === statusFilter.value

      return matchesSearch && matchesStatus
    })
  })

  // Заказы для текущей страницы
  const paginatedOrders = computed(() => {
    const start = (currentPage.value - 1) * itemsPerPage.value
    const end = start + itemsPerPage.value
    return filteredOrders.value.slice(start, end)
  })

  // Всего страниц
  const totalPages = computed(() => Math.ceil(filteredOrders.value.length / itemsPerPage.value))

  // Статистика
  const totalOrders = computed(() => filteredOrders.value.length)
  const totalRevenue = computed(() =>
    filteredOrders.value.reduce((sum, o) => sum + o.totalAmount, 0),
  )

  // Получить заказ по ID
  const getOrderById = (id: number) => {
    return orders.value.find((o) => o.id === id)
  }

  // Загрузка заказов
  const fetchOrders = async () => {
    loading.value = true
    error.value = null

    try {
      const response = await axios.get('https://jsonplaceholder.typicode.com/posts?_limit=50')

      orders.value = response.data.map((post: any, index: number) => ({
        id: post.id,
        customerId: post.userId,
        customerName: `Клиент ${post.userId}`,
        items: [],
        totalAmount: Math.floor(Math.random() * 10000) + 1000,
        status: ['new', 'processing', 'shipped', 'delivered', 'cancelled'][
          index % 5
        ] as OrderStatus,
        createdAt: new Date().toISOString(),
      }))
    } catch (e) {
      error.value = 'Не удалось загрузить заказы'
      console.error(e)
    } finally {
      loading.value = false
    }
  }

  const createOrder = (order: Order) => {
    orders.value.unshift(order)
  }

  // Обновить статус заказа
  const updateOrderStatus = (id: number, status: OrderStatus) => {
    const order = getOrderById(id)
    if (order) {
      order.status = status
    }
  }

  const updateOrder = (id: number, data: Partial<Order>) => {
    const order = orders.value.find((o) => o.id === id)
    if (order) {
      Object.assign(order, data)
    }
  }

  // Удалить заказ
  const deleteOrder = (id: number) => {
    orders.value = orders.value.filter((o) => o.id !== id)
  }

  // Навигация по страницам
  const goToPage = (page: number) => {
    if (page >= 1 && page <= totalPages.value) {
      currentPage.value = page
    }
  }

  const prevPage = () => goToPage(currentPage.value - 1)
  const nextPage = () => goToPage(currentPage.value + 1)

  // Сброс на первую страницу при изменении фильтра
  watch([searchQuery, statusFilter], () => {
    currentPage.value = 1
  })

  const exportToCSV = () => {
    const headers = ['ID', 'Клиент', 'Сумма', 'Статус', 'Дата']
    const rows = filteredOrders.value.map((order) => [
      order.id,
      order.customerName,
      order.totalAmount,
      order.status,
      new Date(order.createdAt).toLocaleDateString('ru-RU'),
    ])

    const csvContent = [headers.join(';'), ...rows.map((row) => row.join(';'))].join('\n')

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    link.href = URL.createObjectURL(blob)
    link.download = `orders_${new Date().toISOString().split('T')[0]}.csv`
    link.click()
  }

  return {
    orders,
    loading,
    error,
    fetchOrders,
    updateOrderStatus,
    deleteOrder,
    getOrderById,
    updateOrder,
    createOrder,
    searchQuery,
    statusFilter,
    filteredOrders,
    paginatedOrders,
    totalPages,
    currentPage,
    itemsPerPage,
    goToPage,
    prevPage,
    nextPage,
    totalOrders,
    totalRevenue,
    exportToCSV,
  }
})
