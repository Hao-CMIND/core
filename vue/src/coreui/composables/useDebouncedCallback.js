import { getCurrentInstance, onUnmounted, ref } from 'vue'

export const useDebouncedCallback = (callback, delay) => {
  const timeout = ref()

  if (getCurrentInstance()) {
    onUnmounted(() => clearTimeout(timeout.value))
  }

  return (...args) => {
    clearTimeout(timeout.value)
    timeout.value = setTimeout(() => {
      clearTimeout(timeout.value)
      callback(...args)
    }, delay)
  }
}
