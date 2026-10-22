import { ref } from 'vue'
import { createPopper } from '@popperjs/core'

export const usePopper = () => {
  const popperRef = ref()

  const initPopper = (target, content, options) => {
    popperRef.value = createPopper(target, content, options)
  }

  const destroyPopper = () => {
    if (popperRef.value) {
      popperRef.value.destroy()
      popperRef.value = undefined
    }
  }

  return {
    popper: popperRef.value,
    initPopper,
    destroyPopper
  }
}
