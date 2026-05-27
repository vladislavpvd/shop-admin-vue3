import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { User, UserRole } from '@/types'
import router from '@/router'

export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(null)
  const token = ref<string | null>(null)

  const isAuthenticated = computed(() => !!token.value)

  const isAdmin = computed(() => user.value?.role === 'admin')
  const isManager = computed(() => user.value?.role === 'manager')

  const can = (requiredRole: 'admin' | 'manager' | 'viewer') => {
    if (!user.value) return false

    const roleHierarchy = {
      admin: 3,
      manager: 2,
      viewer: 1,
    }

    return roleHierarchy[user.value.role] >= roleHierarchy[requiredRole]
  }

  const login = async (email: string, password: string): Promise<boolean> => {
    const mockUsers: Record<string, { user: User; token: string }> = {
      'admin@shop.com': {
        user: { id: 1, name: 'Администратор', email: 'admin@shop.com', role: 'admin' },
        token: 'admin-token-123',
      },
      'manager@shop.com': {
        user: { id: 2, name: 'Менеджер', email: 'manager@shop.com', role: 'manager' },
        token: 'manager-token-456',
      },
      'viewer@shop.com': {
        user: { id: 3, name: 'Наблюдатель', email: 'viewer@shop.com', role: 'viewer' },
        token: 'viewer-token-789',
      },
    }

    const data = mockUsers[email]

    if (data && password === '123456') {
      user.value = data.user
      token.value = data.token

      localStorage.setItem('auth_token', data.token)
      localStorage.setItem('auth_user', JSON.stringify(data.user))

      return true
    }

    return false
  }

  const logout = () => {
    user.value = null
    token.value = null
    localStorage.removeItem('auth_token')
    localStorage.removeItem('auth_user')
    router.push('/login')
  }

  const initAuth = () => {
    const savedToken = localStorage.getItem('auth_token')
    const savedUser = localStorage.getItem('auth_user')

    if (savedToken && savedUser) {
      token.value = savedToken
      user.value = JSON.parse(savedUser)
    }
  }

  return {
    user,
    token,
    isAuthenticated,
    isAdmin,
    isManager,
    can,
    login,
    logout,
    initAuth,
  }
})
