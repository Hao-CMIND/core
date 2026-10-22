<script>
import { defineComponent, h, inject } from 'vue'
import CCollapse from './CCollapse.vue'

export default defineComponent({
  name: 'CAccordionBody',
  setup(_, { slots }) {
    const id = inject('id')
    const visible = inject('visible')

    return () =>
      h(
        CCollapse,
        { class: 'accordion-collapse', id, visible: visible.value },
        {
          default: () => h('div', { class: ['accordion-body'] }, slots.default && slots.default())
        }
      )
  }
})
</script>
