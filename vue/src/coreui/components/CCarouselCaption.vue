<script>
import { defineComponent, h } from 'vue'

export default defineComponent({
  name: 'CCarouselCaption',
  setup(props, { slots }) {
    return () => h('div', { class: 'carousel-caption' }, slots.default && slots.default())
  }
})
</script>
