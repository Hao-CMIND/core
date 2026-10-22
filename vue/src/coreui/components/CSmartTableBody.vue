<script>
import { computed, defineComponent, h } from 'vue'
import CFormCheck from './CFormCheck.vue'
import CTableBody from './CTableBody.vue'
import CTableDataCell from './CTableDataCell.vue'
import CTableRow from './CTableRow.vue'

const ignoredProps = ['_cellProps', '_props', '_selectable', '_selected']

const isItemInArray = (items, item, ignored = []) =>
  items.some(target => {
    let match = true
    for (let key in target) {
      if (!ignored.includes(key) && item[key] !== target[key]) {
        match = false
        break
      }
    }
    return match
  })

const getColumnNameFromTarget = (target, columnNames, selectable) => {
  let td = target.closest('td')
  if (!td) return ''
  let tr = td.closest('tr')
  if (!tr) return ''
  let index = Array.from(tr.children).indexOf(td)
  if (selectable) --index
  return columnNames[index] || ''
}

const getColumnKey = col => (typeof col === 'object' ? col.key : col)

const flattenColumns = columns => {
  let result = []
  for (let col of columns) {
    if (typeof col === 'object' && col.group && col.children) {
      result.push(...flattenColumns(col.children))
      continue
    }
    if (typeof col === 'object' && col.children) {
      result.push(...flattenColumns(col.children))
    }
    result.push(col)
  }
  return result
}

const getCellProps = (col, item, key) => ({
  ...(typeof col === 'object' && col._colProps),
  ...item._cellProps?.all,
  ...item._cellProps?.[key]
})

const getCellStyle = (col, item, key) => ({
  ...(typeof col === 'object' && col._colStyle),
  ...item._cellStyle?.all,
  ...item._cellStyle?.[key]
})

export default defineComponent({
  name: 'CSmartTableBody',
  props: {
    clickableRows: Boolean,
    columnNames: { type: Array, default: () => [] },
    columns: { type: Array, default: () => [] },
    currentItems: { type: Array, default: () => [] },
    firstItemOnActivePageIndex: { type: Number, default: 0 },
    noItemsLabel: String,
    scopedSlots: Object,
    selectable: Boolean,
    selected: Array
  },
  emits: ['rowChecked', 'rowClick'],
  setup(props, { emit }) {
    let totalColumnsCount = props.selectable ? props.columns.length + 1 : props.columns.length
    let flatColumns = computed(() => flattenColumns(props.columns))

    return () =>
      h(
        CTableBody,
        { ...(props.clickableRows && { style: 'cursor:pointer;' }) },
        {
          default: () =>
            props.currentItems.length > 0
              ? props.currentItems.map((item, index) => [
                  h(
                    CTableRow,
                    {
                      ...(item._props && { ...item._props }),
                      ...(props.clickableRows && { tabindex: 0 }),
                      onClick: e => {
                        emit(
                          'rowClick',
                          item,
                          index + props.firstItemOnActivePageIndex,
                          getColumnNameFromTarget(e.target, props.columnNames, props.selectable),
                          e
                        )
                      }
                    },
                    {
                      default: () => [
                        props.selectable &&
                          h(CTableDataCell, {}, () =>
                            h(CFormCheck, {
                              checked: props.selected && isItemInArray(props.selected, item, ignoredProps),
                              disabled: item._selectable === false,
                              onChange: e => {
                                emit('rowChecked', item, e.target.checked)
                              }
                            })
                          ),
                        flatColumns.value.map(col => {
                          let key = getColumnKey(col)
                          return props.scopedSlots &&
                            props.scopedSlots[key] &&
                            typeof props.scopedSlots[key] === 'function'
                            ? h(props.scopedSlots[key], { item })
                            : item[key] !== undefined &&
                                h(
                                  CTableDataCell,
                                  { ...getCellProps(col, item, key), style: getCellStyle(col, item, key) },
                                  { default: () => String(item[key]) }
                                )
                        })
                      ]
                    }
                  ),
                  props.scopedSlots &&
                    props.scopedSlots.details && [
                      // NOTE: Original build places colspan on tr for details row spacer
                      h(CTableRow, {
                        colspan: props.selectable
                          ? props.columnNames.length + 1
                          : props.columnNames.length,
                        class: 'p-0',
                        style: { 'border-bottom-width': '0' },
                        tabindex: '-1'
                      }),
                      h(
                        CTableRow,
                        { class: 'p-0', key: `details${index}` },
                        {
                          default: () =>
                            h(
                              CTableDataCell,
                              {
                                colspan: props.selectable
                                  ? props.columnNames.length + 1
                                  : props.columnNames.length,
                                class: 'p-0',
                                style: { border: 0 }
                              },
                              {
                                default: () =>
                                  props.scopedSlots &&
                                  props.scopedSlots.details &&
                                  h(props.scopedSlots.details, { item })
                              }
                            )
                        }
                      )
                    ]
                ])
              : h(
                  CTableRow,
                  {},
                  {
                    default: () =>
                      h(CTableDataCell, { colspan: totalColumnsCount }, { default: () => props.noItemsLabel })
                  }
                )
        }
      )
  }
})
</script>
