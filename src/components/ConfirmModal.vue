<script setup lang="ts">
defineProps<{
  isOpen: boolean
  title?: string
  confirmText?: string
  cancelText?: string
}>()

const emit = defineEmits<{
  close: []
  confirm: []
}>()

const close = () => emit('close')
const confirm = () => {
  emit('confirm')
  emit('close')
}
</script>

<template>
  <Teleport to="body">
    <Transition name="page-fade">
      <div v-if="isOpen" class="fixed inset-0 z-[100] flex items-center justify-center">
        <div class="absolute inset-0 bg-black/60 backdrop-blur-sm" @click="close"></div>
        <div
          class="relative bg-white rounded-xl shadow-2xl p-6 w-full max-w-sm mx-4 transform transition-all scale-100 animate-in fade-in zoom-in duration-200"
        >
          <h3 class="text-lg font-bold text-gray-800 mb-2">
            {{ title || 'Подтверждение' }}
          </h3>

          <div class="text-gray-600 mb-6">
            <slot>Вы уверены?</slot>
          </div>

          <div class="flex gap-3 justify-end">
            <button
              @click="close"
              class="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition font-medium"
            >
              {{ cancelText || 'Отмена' }}
            </button>
            <button
              @click="confirm"
              class="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition font-medium shadow-md"
            >
              {{ confirmText || 'Удалить' }}
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
