import { createPopper } from '@popperjs/core'
import { useUniqueId } from '../composables/useUniqueId.js'

const createTooltipElement = (id, content) => {
  const tooltip = document.createElement('div')
  tooltip.id = id
  tooltip.classList.add('tooltip', 'bs-tooltip-auto', 'fade')
  tooltip.setAttribute('role', 'tooltip')

  const arrow = document.createElement('div')
  arrow.classList.add('tooltip-arrow')
  arrow.dataset.popperArrow = ''

  const inner = document.createElement('div')
  inner.classList.add('tooltip-inner')
  inner.textContent = content

  tooltip.append(arrow, inner)
  return tooltip
}

const showTooltip = (target, tooltip, options, id) => {
  target.setAttribute('aria-describedby', id)
  document.body.appendChild(tooltip)
  createPopper(target, tooltip, options)
  setTimeout(() => {
    tooltip.classList.add('show')
  }, 1)
}

const hideTooltip = (target, tooltip) => {
  target.removeAttribute('aria-describedby')
  tooltip.classList.remove('show')
  setTimeout(() => {
    tooltip.remove()
  }, 300)
}

const toggleTooltip = (target, tooltip, options, id) => {
  const existing = document.getElementById(id)
  if (existing && existing.classList.contains('show')) {
    hideTooltip(target, tooltip)
    return
  }

  showTooltip(target, tooltip, options, id)
}

export const vCTooltip = {
  name: 'c-tooltip',
  mounted(el, binding) {
    const { getUID } = useUniqueId('tooltip')
    const value = binding.value
    const content = typeof value === 'string' ? value : value.content ?? ''
    const trigger = value.trigger ?? 'hover'
    const offset = value.offset ?? [0, 6]
    const options = {
      placement: value.placement ?? 'top',
      modifiers: [{ name: 'offset', options: { offset } }]
    }

    const id = getUID()
    binding.arg = id
    const tooltip = createTooltipElement(id, content)

    if (trigger.includes('click')) {
      el.addEventListener('click', () => {
        toggleTooltip(el, tooltip, options, id)
      })
    }

    if (trigger.includes('focus')) {
      el.addEventListener('focus', () => {
        showTooltip(el, tooltip, options, id)
      })
      el.addEventListener('blur', () => {
        hideTooltip(el, tooltip)
      })
    }

    if (trigger.includes('hover')) {
      el.addEventListener('mouseenter', () => {
        showTooltip(el, tooltip, options, id)
      })
      el.addEventListener('mouseleave', () => {
        hideTooltip(el, tooltip)
      })
    }
  },
  beforeUnmount(el, binding) {
    const tooltip = binding.arg && document.getElementById(binding.arg)
    if (tooltip) {
      tooltip.remove()
    }
  }
}
