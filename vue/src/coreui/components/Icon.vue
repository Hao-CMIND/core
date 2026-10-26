<script>
import { computed, defineComponent, h, inject, ref, watch } from 'vue'

const camelize = string =>
  string.replace(/([-_][a-z0-9])/gi, match => match.toUpperCase()).replace(/-/gi, '')

export default defineComponent({
  name: 'CIcon',
  props: {
    content: { type: [String, Array], default: undefined, required: false },
    customClassName: { type: [String, Array, Object], default: undefined, required: false },
    icon: { type: [String, Array], default: undefined, required: false },
    name: { type: String, default: undefined, required: false },
    size: {
      type: String,
      default: undefined,
      required: false,
      validator: value => ['custom', 'custom-size', 'sm', 'lg', 'xl', 'xxl', '3xl', '4xl', '5xl', '6xl', '7xl', '8xl', '9xl'].includes(value)
    },
    title: { type: String, default: undefined, required: false },
    use: { type: String, default: undefined, required: false }
  },
  setup(props, { attrs }) {
    const iconsSet = inject('icons', {})
    const currentIcon = ref(props.icon || props.content || props.name)

    watch(
      () => props.icon,
      () => {
        currentIcon.value = props.icon
      }
    )

    const iconName = computed(() =>
      currentIcon.value && typeof currentIcon.value === 'string'
        ? currentIcon.value.includes('-')
          ? camelize(currentIcon.value)
          : currentIcon.value
        : ''
    )

    // NOTE: the original build only evaluates titleMarkup once during setup(),
    // so it does not react to a later change of the `title` prop.
    const titleMarkup = props.title ? `<title>${props.title}</title>` : 'undefined'

    const iconPath = computed(() =>
      Array.isArray(currentIcon.value)
        ? currentIcon.value
        : typeof currentIcon.value === 'string' && iconName.value && iconsSet[iconName.value]
          ? iconsSet[iconName.value]
          : 'undefined'
    )

    const pathData = computed(() =>
      Array.isArray(iconPath.value) ? iconPath.value[1] || iconPath.value[0] : iconPath.value
    )

    // NOTE: viewBoxDefault/viewBox/getSizeClass/classes below are also frozen at
    // setup() time in the original build (not recomputed per render).
    const viewBoxDefault = Array.isArray(iconPath.value) && iconPath.value.length > 1 ? iconPath.value[0] : '64 64'
    const viewBox = attrs.viewBox || `0 0 ${viewBoxDefault}`

    const getSizeClass = () => {
      const isCustomSize = !props.size && (attrs.width || attrs.height)
      return props.size === 'custom' || isCustomSize ? 'custom-size' : props.size
    }

    const classes = [props.customClassName || ['icon', { [`icon-${getSizeClass()}`]: getSizeClass() }], attrs.class]

    return () =>
      props.use
        ? h('svg', { ...attrs, xmlns: 'http://www.w3.org/2000/svg', class: classes, role: 'img' }, h('use', { href: props.use }))
        : h('svg', {
            ...attrs,
            xmlns: 'http://www.w3.org/2000/svg',
            class: classes,
            viewBox,
            innerHTML: `${titleMarkup}${pathData.value}`,
            role: 'img'
          })
  }
})
</script>
