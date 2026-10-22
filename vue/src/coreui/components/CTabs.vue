<script>
import { defineComponent, h, provide, ref, useId, watch } from 'vue'

export default defineComponent({
  name: 'CTabs',
  props: {
    activeItemKey: { type: [Number, String], required: true }
  },
  emits: ['change'],
  setup(props, { slots, emit }) {
    const activeItemKey = ref(props.activeItemKey)
    const id = useId()

    watch(
      () => props.activeItemKey,
      value => {
        activeItemKey.value = value
        emit('change', value)
      }
    )

    provide('activeItemKey', activeItemKey)
    provide('id', id)
    provide('setActiveItemKey', value => {
      activeItemKey.value = value
    })

    return () => h('div', { class: 'tabs' }, slots.default && slots.default())
  }
})
</script>
