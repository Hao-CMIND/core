<script>
import { defineComponent, h, inject, resolveComponent } from 'vue'
import CButton from './CButton.vue'
import CCloseButton from './CCloseButton.vue'

export default defineComponent({
  name: 'CToastClose',
  props: {
    as: [String, Object],
    ...CCloseButton.props
  },
  emits: ['close'],
  setup(props, { slots, emit }) {
    const updateVisible = inject('updateVisible')

    const handleClose = () => {
      emit('close')
      updateVisible(false)
    }

    return () =>
      props.as
        ? h(
            typeof props.as === 'string' ? (props.as === 'CButton' ? CButton : resolveComponent(props.as)) : props.as,
            {
              onClick: () => {
                handleClose()
              }
            },
            () => slots.default && slots.default()
          )
        : h(CCloseButton, {
            ...props,
            onClick: () => {
              handleClose()
            }
          })
  }
})
</script>
