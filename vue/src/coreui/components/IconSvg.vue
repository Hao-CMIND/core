<script>
import { cloneVNode, defineComponent } from 'vue'

export default defineComponent({
  name: 'CIconSvg',
  props: {
    customClassName: [String, Array, Object],
    height: Number,
    size: {
      type: String,
      validator: value => ['custom', 'custom-size', 'sm', 'lg', 'xl', 'xxl', '3xl', '4xl', '5xl', '6xl', '7xl', '8xl', '9xl'].includes(value)
    },
    title: String,
    width: Number
  },
  setup(props, { attrs, slots }) {
    return () =>
      slots.default &&
      slots.default().map(vnode =>
        cloneVNode(vnode, {
          'aria-hidden': true,
          class: [
            props.customClassName || [
              'icon',
              { [`icon-${props.size}`]: props.size, 'icon-custom-size': props.height || props.width },
              attrs.class
            ]
          ],
          height: props.height,
          focusable: 'false',
          role: 'img',
          width: props.width,
          ...attrs
        })
      )
  }
})
</script>
