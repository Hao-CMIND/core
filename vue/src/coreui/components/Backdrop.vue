<script>
import { defineComponent, h, Transition } from 'vue'

export default defineComponent({
  name: 'CBackdrop',
  props: {
    visible: { type: Boolean, default: false }
  },
  setup(props) {
    return () =>
      h(
        Transition,
        {
          onEnter: el => {
            el.classList.add('show')
          },
          onLeave: el => {
            el.classList.remove('show')
          }
        },
        () => props.visible && h('div', { class: 'fade' })
      )
  }
})
</script>
