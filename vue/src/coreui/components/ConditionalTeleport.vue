<script>
import { defineComponent, h, ref, Teleport, watch } from 'vue'

const resolveContainer = container => (container ? (typeof container === 'function' ? container() : container) : 'body')

export default defineComponent({
  name: 'CConditionalTeleport',
  props: {
    container: { type: [Object, String], default: 'body' },
    teleport: { type: [Boolean], default: true }
  },
  setup(props, { slots }) {
    const target = ref(resolveContainer(props.container))

    watch(
      () => [props.container, props.teleport],
      () => {
        if (props.teleport) {
          target.value = resolveContainer(props.container)
        }
      }
    )

    return () =>
      h(
        Teleport,
        { disabled: props.teleport === false, to: target.value },
        { default: () => slots.default && slots.default() }
      )
  }
})
</script>
