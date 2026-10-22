<script>
import { defineComponent, h } from 'vue'

export default defineComponent({
  name: 'CNavbarToggler',
  setup(props, { slots }) {
    return () =>
      h('button', { class: 'navbar-toggler' }, slots.default ? slots.default() : h('span', { class: ['navbar-toggler-icon'] }))
  }
})
</script>
