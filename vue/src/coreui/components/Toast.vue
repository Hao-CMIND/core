<script>
import { defineComponent, h, onMounted, provide, ref, Transition } from 'vue'
import { colorPropOptions } from '../utils/props.js'

export default defineComponent({
  name: 'CToast',
  props: {
    autohide: { type: Boolean, default: true },
    color: colorPropOptions,
    delay: { type: Number, default: 5000 },
    dismissible: { type: Boolean, default: true },
    index: Number,
    title: String,
    visible: Boolean
  },
  emits: ['close', 'show'],
  setup(props, { slots, emit }) {
    const timeout = ref(0)
    const _visible = ref()

    provide('updateVisible', value => {
      _visible.value = value
    })

    onMounted(() => {
      props.visible && (_visible.value = props.visible)
      props.autohide &&
        (clearTimeout(timeout.value),
        (timeout.value = window.setTimeout(() => {
          _visible.value = false
          emit('close')
        }, props.delay)))
    })

    return () =>
      h(
        Transition,
        {
          appear: true,
          enterFromClass: '',
          enterActiveClass: 'show showing',
          enterToClass: 'show',
          leaveFromClass: 'show',
          leaveActiveClass: 'show showing',
          leaveToClass: 'show',
          onAfterEnter: el => {
            el.classList.add('show')
            props.index ? emit('show', props.index) : emit('show')
          },
          onAfterLeave: () => {
            props.index ? emit('close', props.index) : emit('close')
          }
        },
        {
          default: () =>
            _visible.value &&
            h(
              'div',
              {
                class: ['toast fade', { [`bg-${props.color}`]: props.color }],
                'aria-live': 'assertive',
                'aria-atomic': true,
                role: 'alert'
              },
              slots.default && slots.default()
            )
        }
      )
  }
})
</script>
