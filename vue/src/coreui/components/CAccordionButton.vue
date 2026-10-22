<script>
import { defineComponent, h, inject } from 'vue'

export default defineComponent({
  name: 'CAccordionButton',
  setup(_, { slots }) {
    const id = inject('id')
    const toggleVisibility = inject('toggleVisibility')
    const visible = inject('visible')

    return () =>
      h(
        'button',
        {
          type: 'button',
          // Quirk: attribute name is 'aria-control' (not 'aria-controls') in the original dist
          'aria-control': id,
          'aria-expanded': visible.value,
          class: ['accordion-button', { collapsed: !visible.value }],
          onClick: () => toggleVisibility()
        },
        slots.default && slots.default()
      )
  }
})
</script>
