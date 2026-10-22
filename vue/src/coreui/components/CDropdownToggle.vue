<script>
import { cloneVNode, computed, defineComponent, h, inject, onMounted, ref } from 'vue'
import CButton from './CButton.vue'
import { colorPropOptions, shapePropOptions } from '../utils/props.js'

export default defineComponent({
  name: 'CDropdownToggle',
  props: {
    as: {
      type: String,
      default: 'button'
    },
    color: colorPropOptions,
    caret: {
      type: Boolean,
      default: true
    },
    custom: Boolean,
    disabled: Boolean,
    navLink: {
      type: Boolean,
      default: true
    },
    shape: shapePropOptions,
    size: {
      type: String,
      validator: value => {
        return ['sm', 'lg'].includes(value)
      }
    },
    split: Boolean,
    splitLabel: {
      type: String,
      default: 'Toggle Dropdown'
    },
    trigger: {
      type: String,
      default: 'click'
    },
    variant: {
      type: String,
      validator: value => {
        return ['ghost', 'outline'].includes(value)
      }
    }
  },
  setup(props, { slots }) {
    const togglerRef = ref()
    const dropdownToggleRef = inject('dropdownToggleRef')
    const dropdownVariant = inject('variant')
    const visible = inject('visible')
    const setVisible = inject('setVisible')

    // Note: `onfocus` / `onblur` / `onkeydown` are lowercase in the original source (Vue only binds them as DOM props)
    const triggers = {
      ...((props.trigger === 'click' || props.trigger.includes('click')) && {
        onClick: event => {
          event.preventDefault()
          !props.disabled && setVisible(!visible.value)
        }
      }),
      ...((props.trigger === 'focus' || props.trigger.includes('focus')) && {
        onfocus: () => {
          !props.disabled && setVisible(true)
        },
        onblur: () => {
          !props.disabled && setVisible(false)
        }
      }),
      onkeydown: event => {
        if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
          event.preventDefault()
          setVisible(true, event)
        }
      }
    }

    // Note: `dropdownVariant` is a plain string (injected once), so it is not reactive
    const togglerProps = computed(() => ({
      class: {
        'nav-link': dropdownVariant === 'nav-item' && props.navLink,
        'dropdown-toggle': props.caret,
        'dropdown-toggle-split': props.split,
        disabled: props.disabled,
        show: visible.value
      },
      'aria-expanded': visible.value,
      ...(!props.disabled && { ...triggers })
    }))

    onMounted(() => {
      if (togglerRef.value) {
        dropdownToggleRef.value = togglerRef.value.$el
      }
    })

    return () =>
      props.custom
        ? slots.default &&
          slots.default().map(slot =>
            cloneVNode(slot, {
              ref: el => {
                togglerRef.value = el
              },
              ...triggers
            })
          )
        : dropdownVariant === 'nav-item' && props.navLink
          ? h(
              'a',
              {
                href: '#',
                ...togglerProps.value,
                role: 'button',
                ref: dropdownToggleRef
              },
              { default: () => slots.default && slots.default() }
            )
          : h(
              CButton,
              {
                ...togglerProps.value,
                as: props.as,
                color: props.color,
                disabled: props.disabled,
                shape: props.shape,
                size: props.size,
                variant: props.variant,
                ref: el => {
                  togglerRef.value = el
                }
              },
              () => (props.split ? h('span', { class: 'visually-hidden' }, props.splitLabel) : slots.default && slots.default())
            )
  }
})
</script>
