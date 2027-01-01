<script>
import { defineComponent, h } from 'vue'

export default defineComponent({
  name: 'COneTimePasswordInput',
  inheritAttrs: false,
  setup(e, { attrs: t, slots: n }) {
    return () =>
      h(
        'input',
        {
          maxlength: 1,
          autocomplete: 'one-time-code',
          autocapitalize: 'off',
          autocorrect: 'off',
          spellcheck: false,
          ...t,
          class: ['form-otp-control', t.class]
        },
        n.default && n.default()
      )
  }
})
</script>
