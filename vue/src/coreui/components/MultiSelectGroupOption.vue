<script>
import { defineComponent, h, inject } from 'vue'

export default defineComponent({
  name: 'CMultiSelectGroupOption',
  props: {
    id: String,
    multiple: { type: Boolean, default: true },
    name: String,
    options: { type: Array, default: () => [] },
    required: Boolean,
    value: [Number, String, Array]
  },
  emits: ['change'],
  setup(props, { emit }) {
    const nativeSelectRef = inject('nativeSelectRef')

    const renderOptions = options =>
      options.map(option =>
        option.options
          ? h('optgroup', { label: option.label }, renderOptions(option.options))
          : h('option', { disabled: option.disabled, value: option.value })
      )

    const handleChange = event => {
      const target = event.target
      emit('change', Number(target.value))
    }

    return () =>
      h(
        'select',
        {
          className: 'form-multi-select',
          id: props.id,
          name: props.name,
          multiple: props.multiple,
          tabIndex: '-1',
          required: props.required,
          value: props.value,
          ref: nativeSelectRef,
          onChange: handleChange
        },
        props.options && renderOptions(props.options)
      )
  }
})
</script>
