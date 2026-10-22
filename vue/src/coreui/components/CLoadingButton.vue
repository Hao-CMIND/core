<script>
import { defineComponent, h, ref, watch } from 'vue'
import CButton from './CButton.vue'
import CSpinner from './CSpinner.vue'

export default defineComponent({
  name: 'CLoadingButton',
  props: {
    disabledOnLoading: Boolean,
    loading: { type: Boolean, default: false, required: false },
    spinnerType: {
      type: String,
      default: 'border',
      required: false,
      validator: e => ['border', 'grow'].includes(e)
    },
    timeout: { type: Number, default: void 0, required: false },
    ...CButton.props
  },
  emits: ['click'],
  setup(n, { emit: o, slots: s }) {
    let c = ref(n.loading)
    watch(
      () => n.loading,
      () => {
        c.value = n.loading
      }
    )
    let l = () => {
      ;(o('click'),
        n.timeout &&
          ((c.value = true),
          setTimeout(() => {
            c.value = false
          }, n.timeout)))
    }
    return () =>
      h(
        CButton,
        {
          ...n,
          class: ['btn-loading', { 'is-loading': c.value }],
          ...(n.disabledOnLoading && c.value && { disabled: true }),
          onClick: () => l()
        },
        {
          default: () => [
            h(CSpinner, {
              class: 'btn-loading-spinner',
              size: 'sm',
              variant: n.spinnerType
            }),
            s.default && s.default()
          ]
        }
      )
  }
})
</script>
