<script>
import { defineComponent, h, inject } from 'vue'
import CCloseButton from './CCloseButton.vue'

export default defineComponent({
  name: 'CModalHeader',
  props: {
    ariaCloseLabel: String,
    closeButton: { type: Boolean, default: true }
  },
  setup(props, { slots }) {
    const visible = inject('visible')

    return () =>
      h('div', { class: 'modal-header' }, [
        slots.default && slots.default(),
        props.closeButton &&
          h(
            CCloseButton,
            {
              ariaLabel: props.ariaCloseLabel,
              onClick: () => {
                visible.value = false
              }
            },
            ''
          )
      ])
  }
})
</script>
