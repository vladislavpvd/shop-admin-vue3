<script setup lang="ts">
import { toasts } from '@/composables/useToast'
</script>

<template>
  <div class="fixed bottom-4 right-4 z-[60] flex flex-col gap-2 pointer-events-none">
    <TransitionGroup name="toast-list">
      <div
        v-for="toast in toasts"
        :key="toast.id"
        class="pointer-events-auto px-4 py-3 rounded-lg shadow-lg text-white text-sm font-medium min-w-[280px] flex items-center gap-2"
        :class="{
          'bg-emerald-500': toast.type === 'success',
          'bg-red-500': toast.type === 'error',
          'bg-blue-500': toast.type === 'info',
          'bg-amber-500': toast.type === 'warning',
        }"
      >
        <span class="text-lg">
          {{
            toast.type === 'success'
              ? '✅'
              : toast.type === 'error'
                ? '❌'
                : toast.type === 'warning'
                  ? '⚠️'
                  : 'ℹ️'
          }}
        </span>
        {{ toast.message }}
      </div>
    </TransitionGroup>
  </div>
</template>
