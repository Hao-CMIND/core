<script>
import { defineComponent, h } from 'vue'

export default defineComponent({
  name: 'CBreadcrumb',
  inheritAttrs: false,
  setup(props, { slots, attrs }) {
    return () =>
      h(
        'nav',
        { 'aria-label': 'breadcrumb' },
        h('ol', { class: ['breadcrumb', attrs.class], style: attrs.style }, slots.default && slots.default())
      )
  }
})
</script>
