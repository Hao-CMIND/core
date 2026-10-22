<script>
import { defineComponent, computed, h } from 'vue'
import { useChipGroup } from './CChip.vue'
import { buildChips } from '../utils/buildChips.js'

const getChipValue = e => (typeof e === 'string' ? e : e.value)

const CChipSet = defineComponent({
  name: 'CChipSet',
  props: {
    as: { type: String, default: 'div' },
    chips: { type: Array, default: void 0 },
    disabled: Boolean,
    filter: Boolean,
    removable: Boolean,
    removeIcon: { type: [String, Object], default: void 0 },
    selectable: Boolean,
    selected: { type: Array, default: void 0 },
    selectedIcon: { type: [String, Object], default: void 0 },
    selectionMode: { type: String, default: 'multiple' }
  },
  emits: ['remove', 'select', 'update:chips', 'update:selected'],
  setup(e, { attrs: o, emit: s, slots: c, expose: l }) {
    let { rootRef: u, handleKeydown: d } = useChipGroup({
      config: computed(() => ({
        disabled: e.disabled,
        filter: e.filter,
        removable: e.removable,
        removeIcon: e.removeIcon,
        selectable: e.selectable,
        selectedIcon: e.selectedIcon
      })),
      selectionMode: () => e.selectionMode,
      selected: () => e.selected,
      onSelectionChange: e2 => {
        ;(s('update:selected', e2), s('select', e2))
      },
      onRemove: t => {
        ;(e.chips &&
          s(
            'update:chips',
            e.chips.filter(e2 => getChipValue(e2) !== t)
          ),
        s('remove', t))
      }
    })
    return (
      l({ rootRef: u }),
      () =>
        h(
          e.as,
          {
            ref: u,
            class: ['chip-set', { disabled: e.disabled }, o.class],
            ...(e.disabled && { 'aria-disabled': true }),
            onKeydown: d
          },
          e.chips ? buildChips(e.chips) : c.default && c.default()
        )
    )
  }
})

export default CChipSet
</script>
