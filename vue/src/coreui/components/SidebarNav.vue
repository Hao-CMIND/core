<script>
import { defineComponent, h, provide, ref } from 'vue'

export default defineComponent({
  name: 'CSidebarNav',
  props: {
    as: { type: [Object, String], default: 'ul' },
    compact: Boolean,
    variant: { type: String, default: undefined }
  },
  setup(props, { slots }) {
    const activeKey = ref()

    provide('cNavGroupActiveKey', activeKey)
    provide('cNavGroupSetActiveKey', key => {
      activeKey.value = key
    })

    return () =>
      h(
        props.as,
        {
          class: ['sidebar-nav', { compact: props.compact, 'sidebar-nav-tree': props.variant === 'tree' }]
        },
        { default: () => slots.default && slots.default() }
      )
  }
})
</script>
