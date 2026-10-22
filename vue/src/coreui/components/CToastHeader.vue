<script>
import { defineComponent, h } from 'vue'
import CToastClose from './CToastClose.vue'

export default defineComponent({
  name: 'CToastHeader',
  props: {
    ariaCloseLabel: String,
    closeButton: Boolean
  },
  setup(props, { slots }) {
    return () =>
      h('div', { class: 'toast-header' }, [
        slots.default && slots.default(),
        props.closeButton && h(CToastClose, { ariaLabel: props.ariaCloseLabel })
      ])
  }
})
</script>
