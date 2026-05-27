<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import AdminLayout from './layouts/AdminLayout.vue'
import ToastContainer from '@/components/ToastContainer.vue'

const route = useRoute()
const useAdminLayout = computed(() => route.name !== 'login')
</script>

<template>
  <component :is="useAdminLayout ? AdminLayout : 'div'" class="antialiased text-gray-900">
    <router-view />
  </component>

  <ToastContainer />
</template>
