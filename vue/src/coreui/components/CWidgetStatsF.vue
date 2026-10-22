<script>
import { defineComponent, h } from 'vue'
import { colorValidator } from '../utils/props.js'
import CCard from './CCard.vue'
import CCardBody from './CCardBody.vue'
import CCardFooter from './CCardFooter.vue'

export default defineComponent({
  name: 'CWidgetStatsF',
  props: {
    color: colorValidator,
    padding: { type: Boolean, default: true },
    title: String,
    text: String,
    value: { type: [Number, String], default: 0 }
  },
  setup(e, { slots: n }) {
    return () =>
      h(
        CCard,
        {},
        {
          default: () => [
            h(
              CCardBody,
              {
                class: ['d-flex align-items-center', e.padding === false && 'p-0']
              },
              () => [
                h(
                  'div',
                  {
                    class: [
                      'me-3',
                      'text-white',
                      `bg-${e.color}`,
                      e.padding ? 'p-3' : 'p-4'
                    ]
                  },
                  (n.default && n.default()) || (n.icon && n.icon())
                ),
                h('div', {}, [
                  (e.value || n.value) &&
                    h(
                      'div',
                      { class: [`fs-6 fw-semibold text-${e.color}`] },
                      { default: () => (n.value && n.value()) || e.value }
                    ),
                  (e.title || n.title) &&
                    h(
                      'div',
                      {
                        class: 'text-body-secondary text-uppercase fw-semibold small'
                      },
                      { default: () => (n.title && n.title()) || e.title }
                    )
                ])
              ]
            ),
            n.footer && h(CCardFooter, {}, () => n.footer && n.footer())
          ]
        }
      )
  }
})
</script>
