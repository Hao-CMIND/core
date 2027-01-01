<script>
import {
  defineComponent,
  ref,
  h,
  withDirectives,
  Transition,
  vShow
} from 'vue'
import { executeAfterTransition } from '../utils/transition.js'

export default defineComponent({
  name: 'CTabPane',
  props: {
    transition: { type: Boolean, default: true },
    visible: { type: Boolean, default: false }
  },
  emits: ['hide', 'show'],
  setup(n, { slots: s, emit: c }) {
    let tabPaneRef = ref(),
      isInitialShow = ref(true),
      onEnter = (e, t) => {
        isInitialShow.value = false
        c('show')
        setTimeout(() => {
          executeAfterTransition(() => t(), e)
          e.classList.add('show')
        }, 1)
      },
      onLeave = (e, t) => {
        isInitialShow.value = false
        c('hide')
        e.classList.remove('show')
        executeAfterTransition(() => t(), e)
      }
    return () =>
      h(Transition, { onEnter: (e, t) => onEnter(e, t), onLeave: (e, t) => onLeave(e, t) }, () =>
        withDirectives(
          h(
            'div',
            {
              class: [
                'tab-pane',
                {
                  active: n.visible,
                  fade: n.transition,
                  show: isInitialShow.value && n.visible
                }
              ],
              ref: tabPaneRef
            },
            s.default && s.default()
          ),
          [[vShow, n.visible]]
        )
      )
  }
})
</script>
