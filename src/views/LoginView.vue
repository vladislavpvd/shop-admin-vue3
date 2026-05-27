<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const auth = useAuthStore()

const email = ref('admin@shop.com')
const password = ref('123456')
const error = ref('')
const loading = ref(false)

const handleLogin = async () => {
  loading.value = true
  error.value = ''

  const success = await auth.login(email.value, password.value)

  if (success) {
    router.push('/dashboard')
  } else {
    error.value = 'Неверный email или пароль'
  }

  loading.value = false
}

const demoAccounts = [
  { email: 'admin@shop.com', role: '👑 Админ', pass: '123456' },
  { email: 'manager@shop.com', role: '📋 Менеджер', pass: '123456' },
  { email: 'viewer@shop.com', role: '👁️ Наблюдатель', pass: '123456' },
]

const selectDemoAccount = (acc: (typeof demoAccounts)[0]) => {
  email.value = acc.email
  password.value = acc.pass
}
</script>

<template>
  <div
    class="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center p-4"
  >
    <div class="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
      <div class="text-center mb-8">
        <h1 class="text-3xl font-bold text-gray-800">🛍️ ShopAdmin</h1>
        <p class="text-gray-500 mt-2">Войдите для продолжения</p>
      </div>

      <form @submit.prevent="handleLogin" class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
          <input
            v-model="email"
            type="email"
            required
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="admin@shop.com"
          />
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Пароль</label>
          <input
            v-model="password"
            type="password"
            required
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="••••••"
          />
        </div>

        <div v-if="error" class="text-red-500 text-sm bg-red-50 p-3 rounded">
          {{ error }}
        </div>

        <button
          type="submit"
          :disabled="loading"
          class="w-full py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition disabled:opacity-50"
        >
          {{ loading ? 'Вход...' : 'Войти' }}
        </button>
      </form>

      <div class="mt-8 pt-6 border-t">
        <p class="text-sm text-gray-500 mb-3">🧪 Демо-аккаунты (пароль: 123456):</p>
        <div class="space-y-2">
          <button
            v-for="acc in demoAccounts"
            :key="acc.email"
            @click="selectDemoAccount(acc)"
            class="w-full text-left px-3 py-2 text-sm bg-gray-50 rounded hover:bg-gray-100 transition flex justify-between"
          >
            <span>{{ acc.email }}</span>
            <span class="text-gray-400">{{ acc.role }}</span>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
