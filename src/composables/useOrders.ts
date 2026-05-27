import { ref } from 'vue'
import type { Order, OrderStatus } from '@/types'
import axios from 'axios'

export function useOrders() {
  const orders = ref<Order[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  // Загрузка заказов
  const fetchOrders = async () => {
    loading.value = true
    error.value = null

    try {
      const response = await axios.get('https://jsonplaceholder.typicode.com/posts?_limit=10')

      orders.value = response.data.map((post: any, index: number) => ({
        id: post.id,
        customerId: post.userId,
        customerName: `Клиент ${post.userId}`,
        items: [],
        totalAmount: Math.floor(Math.random() * 10000) + 1000,
        status: ['new', 'processing', 'shipped', 'delivered'][index % 4] as OrderStatus,
        createdAt: new Date().toISOString(),
      }))
    } catch (e) {
      error.value = 'Не удалось загрузить заказы'
      console.error(e)
    } finally {
      loading.value = false
    }
  }

  // Поиск заказа по ID
  const getOrderById = (id: number) => {
    return orders.value.find((order) => order.id === id)
  }

  // Обновление статуса
  const updateOrderStatus = (id: number, status: OrderStatus) => {
    const order = orders.value.find((o) => o.id === id)
    if (order) {
      order.status = status
    }
  }

  // Удаление заказа
  const deleteOrder = (id: number) => {
    orders.value = orders.value.filter((o) => o.id !== id)
  }

  return { orders, loading, error, fetchOrders, getOrderById, updateOrderStatus, deleteOrder }
}
