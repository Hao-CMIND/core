<script>
import { defineComponent, h, inject, provide, ref, useId, watch } from 'vue'

export default defineComponent({
  name: 'CAccordionItem',
  props: {
    id: String,
    itemKey: [Number, String]
  },
  setup(props, { slots }) {
    const activeItemKey = inject('activeItemKey')
    const alwaysOpen = inject('alwaysOpen')
    const setActiveItemKey = inject('setActiveItemKey')

    const id = props.id ?? useId()
    const key = ref(props.itemKey ?? id)
    const visible = ref(activeItemKey.value === key.value)

    watch(activeItemKey, () => (visible.value = activeItemKey.value === key.value))

    provide('id', id)
    provide('visible', visible)
    provide('toggleVisibility', () => {
      visible.value = !visible.value
      // Quirk: `visible` is a ref (always truthy), so this checks `!alwaysOpen` only
      !alwaysOpen && visible && setActiveItemKey(key.value)
    })

    return () => h('div', { class: ['accordion-item'] }, slots.default && slots.default())
  }
})
</script>
