<script>
import { defineComponent, h, provide, ref, watch } from 'vue'

export default defineComponent({
  name: 'CAccordion',
  props: {
    activeItemKey: [Number, String],
    alwaysOpen: Boolean,
    flush: Boolean
  },
  setup(props, { slots }) {
    const activeKey = ref(props.activeItemKey)

    watch(
      () => props.activeItemKey,
      val => (activeKey.value = val)
    )

    provide('activeItemKey', activeKey)
    provide('alwaysOpen', props.alwaysOpen)
    provide('setActiveItemKey', key => {
      activeKey.value = key
    })

    return () => h('div', { class: ['accordion', { 'accordion-flush': props.flush }] }, slots.default && slots.default())
  }
})
</script>
