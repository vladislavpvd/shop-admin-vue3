<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useTheme } from '@/composables/useTheme'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const auth = useAuthStore()
const isSidebarOpen = ref(false)

const canManage = computed(() => auth.isAdmin || auth.isManager)
const canAdmin = computed(() => auth.isAdmin)

const logout = () => auth.logout()
const { isDark, toggleTheme } = useTheme()

onMounted(() => {
  if (isDark.value) {
    document.documentElement.classList.add('dark')
  }
})

const navLinks = [
  { to: '/dashboard', label: 'Дашборд', icon: '📊' },
  { to: '/orders', label: 'Заказы', icon: '📦' },
  { to: '/products', label: 'Товары', icon: '🏷️' },
]
</script>

<template>
  <div
    class="min-h-screen bg-gray-50 dark:bg-gray-900 flex relative overflow-hidden transition-colors duration-300"
  >
    <!-- Мобильный оверлей -->
    <div
      v-if="isSidebarOpen"
      class="fixed inset-0 bg-black/50 z-30 lg:hidden transition-opacity"
      @click="isSidebarOpen = false"
    ></div>

    <!-- Сайдбар -->
    <aside
      class="fixed lg:relative inset-y-0 left-0 z-40 bg-gray-900 dark:bg-gray-800 text-white w-64 h-screen flex flex-col transition-transform duration-300 ease-in-out shadow-xl"
      :class="isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'"
    >
      <div class="flex items-center justify-between p-4 border-b border-gray-800">
        <h1 class="text-xl font-bold">🛍️ ShopAdmin</h1>
        <button @click="isSidebarOpen = false" class="lg:hidden text-gray-400 hover:text-white">
          ✕
        </button>
      </div>

      <nav class="flex-1 p-4 space-y-2 overflow-y-auto">
        <router-link
          v-for="link in navLinks"
          :key="link.to"
          :to="link.to"
          @click="isSidebarOpen = false"
          class="block px-4 py-3 rounded-lg hover:bg-gray-800 dark:hover:bg-gray-700 transition flex items-center gap-3"
          active-class="bg-blue-600 text-white shadow-md"
        >
          <span>{{ link.icon }}</span>
          <span>{{ link.label }}</span>
        </router-link>
      </nav>

      <div class="p-4 border-t border-gray-800">
        <button
          @click="logout"
          class="w-full px-4 py-3 bg-red-600/20 text-red-400 rounded-lg hover:bg-red-600 hover:text-white transition flex items-center gap-2"
        >
          🚪 Выйти
        </button>
      </div>
    </aside>

    <!-- Основной контент -->
    <main class="flex-1 flex flex-col min-w-0 overflow-hidden">
      <header
        class="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4 flex justify-between items-center sticky top-0 z-20 transition-colors duration-300"
      >
        <button
          @click="isSidebarOpen = !isSidebarOpen"
          class="lg:hidden p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg text-gray-800 dark:text-gray-200"
        >
          ☰
        </button>
        <div class="flex-1"></div>

        <button
          @click="toggleTheme"
          class="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg text-xl transition-colors"
        >
          {{ isDark ? '☀️' : '🌙' }}
        </button>

        <div
          class="flex items-center gap-3 ml-4 pl-4 border-l border-gray-200 dark:border-gray-700"
        >
          <div class="text-right hidden sm:block">
            <p class="text-sm font-medium text-gray-800 dark:text-gray-200">
              {{ auth.user?.name }}
            </p>
            <p
              class="text-xs text-gray-500 dark:text-gray-400 capitalize bg-gray-100 dark:bg-gray-700 px-2 py-0.5 rounded inline-block"
            >
              {{ auth.user?.role }}
            </p>
          </div>
          <div
            class="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold shadow-lg"
          >
            {{ auth.user?.name?.charAt(0) }}
          </div>
        </div>
      </header>

      <div class="flex-1 overflow-y-auto p-6 bg-gray-50 dark:bg-gray-900">
        <router-view v-slot="{ Component }">
          <transition name="page-fade" mode="out-in">
            <component :is="Component" />
          </transition>
        </router-view>
      </div>
    </main>
  </div>
</template>
