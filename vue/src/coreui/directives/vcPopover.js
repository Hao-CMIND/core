import { createPopper } from '@popperjs/core'
import { useUniqueId } from '../composables/useUniqueId.js'

const createPopoverElement = (id, header, content) => {
  const popover = document.createElement('div')
  popover.id = id
  popover.classList.add('popover', 'bs-popover-auto', 'fade')
  popover.setAttribute('role', 'popover')

  const arrow = document.createElement('div')
  arrow.classList.add('popover-arrow')
  arrow.dataset.popperArrow = ''

  const popoverHeader = document.createElement('div')
  popoverHeader.classList.add('popover-header')
  popoverHeader.textContent = header

  const popoverBody = document.createElement('div')
  popoverBody.classList.add('popover-body')
  popoverBody.textContent = content

  popover.append(arrow, popoverHeader, popoverBody)
  return popover
}

const showPopover = (target, popover, options, id) => {
  target.setAttribute('aria-describedby', id)
  document.body.appendChild(popover)
  createPopper(target, popover, options)
  setTimeout(() => {
    popover.classList.add('show')
  }, 1)
}

const hidePopover = (target, popover) => {
  target.removeAttribute('aria-describedby')
  popover.classList.remove('show')
  setTimeout(() => {
    popover.remove()
  }, 300)
}

const togglePopover = (target, popover, options, id) => {
  const existing = document.getElementById(popover.id)
  if (existing && existing.classList.contains('show')) {
    hidePopover(target, popover)
    return
  }

  showPopover(target, popover, options, id)
}

export const vCPopover = {
  name: 'c-popover',
  uid: '',
  mounted(el, binding) {
    const { getUID } = useUniqueId('popover')
    const value = binding.value
    const content = typeof value === 'string' ? value : value.content ?? ''
    const header = value.header ?? ''
    const trigger = value.trigger ?? 'click'
    const offset = value.offset ?? [0, 8]
    const options = {
      placement: value.placement ?? 'top',
      modifiers: [{ name: 'offset', options: { offset } }]
    }

    const id = getUID()
    binding.arg = id
    const popover = createPopoverElement(id, header, content)

    if (trigger.includes('click')) {
      el.addEventListener('click', () => {
        togglePopover(el, popover, options, id)
      })
    }

    if (trigger.includes('focus')) {
      el.addEventListener('focus', () => {
        showPopover(el, popover, options, id)
      })
      el.addEventListener('blur', () => {
        hidePopover(el, popover)
      })
    }

    if (trigger.includes('hover')) {
      el.addEventListener('mouseenter', () => {
        showPopover(el, popover, options, id)
      })
      el.addEventListener('mouseleave', () => {
        hidePopover(el, popover)
      })
    }
  },
  unmounted(el, binding) {
    const popover = binding.arg && document.getElementById(binding.arg)
    if (popover) {
      popover.remove()
    }
  }
}
