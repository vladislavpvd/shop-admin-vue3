export type OrderStatus = 'new' | 'processing' | 'shipped' | 'delivered' | 'cancelled'

export type UserRole = 'admin' | 'manager' | 'courier'

export type ProductCategory = 'electronics' | 'clothing' | 'food' | 'other'

export interface Product {
  id: number
  title: string
  price: number
  description: string
  image: string
  category: string
  stock: number
}

export interface OrderItem {
  productId: number
  quantity: number
  priceAtPurchase: number
}

export interface Order {
  id: number
  customerId: number
  customerName: string
  items: OrderItem[]
  totalAmount: number
  status: OrderStatus
  createdAt: string
  managerId?: number
}

export interface User {
  id: number
  name: string
  email: string
  role: UserRole
  avatar?: string
}

export interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
}

export interface Product {
  id: number
  name: string
  price: number
  stock: number
  category: string
  image?: string
  description?: string
}
