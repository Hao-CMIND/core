<script>
import { computed, defineComponent, h, ref, watch } from 'vue'
import CFormInput from './CFormInput.vue'
import CTableFoot from './CTableFoot.vue'
import CTableHead from './CTableHead.vue'
import CTableHeaderCell from './CTableHeaderCell.vue'
import CTableRow from './CTableRow.vue'

const getColumnKey = col => (typeof col === 'object' ? col.key : col)

const humanize = str =>
  str
    .replaceAll(/[-_.]/g, ' ')
    .replaceAll(/ +/g, ' ')
    .replaceAll(/([a-z0-9])([A-Z])/g, '$1 $2')
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')

const getColumnLabel = col => (typeof col === 'object' ? (col.label ?? humanize(col.key)) : humanize(col))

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

const getGroupColspan = columns => {
  let total = 0
  for (let col of columns) {
    if (!col.children || col.children.length === 0) {
      total++
    } else {
      total += getGroupColspan(col.children)
    }
  }
  return total
}

const getGroupHeaders = columns => {
  let groups = []
  const traverse = (col, depth = 0, count = 0) => {
    let items = []
    if (col.children) {
      for (let child of col.children) {
        if (!child.group) count++
        items.push(...traverse(child, depth + 1, count))
      }
    }
    if (typeof col === 'object' && col.group) {
      let { children, group, ...rest } = col
      items.push({
        deep: depth,
        label: group,
        ...(children && { colspan: getGroupColspan(children) }),
        ...rest
      })
    }
    return items
  }
  if (columns) {
    for (let col of columns) {
      if (typeof col === 'object' && col.group) {
        let items = traverse(col)
        if (items) {
          for (let item of items) {
            let { deep, ...rest } = item
            if (deep !== undefined) {
              for (let i = 0; i < deep; i++) {
                if (!groups[i]) groups.push([])
              }
              if (groups[deep]) {
                groups[deep].push(rest)
              } else {
                groups.push([rest])
              }
            }
          }
        }
      }
    }
  }
  return groups
}

const getSorterState = (column, sorterState) => {
  let match = sorterState && sorterState.find(s => s.column === column)
  return match ? match.state : 0
}

const getColumnValues = (items, column) => items.map(item => item[column])

const getProps = col => (typeof col === 'object' && col._props ? col._props : {})

const getHeaderStyle = (col, columnSorter) => {
  let style = {}
  if (
    columnSorter &&
    (typeof col !== 'object' || (typeof col === 'object' && (col.sorter === undefined || col.sorter)))
  ) {
    style.cursor = 'pointer'
  }
  if (typeof col === 'object' && col._style) {
    Object.assign(style, col._style)
  }
  return style
}

export default defineComponent({
  name: 'CSmartTableHead',
  props: {
    as: { type: String, default: 'head' },
    columnFilter: [Boolean, Object],
    columnFilterValue: Object,
    columnSorter: [Boolean, Object],
    columns: { type: Array, default: () => [] },
    items: { type: Array, default: () => [] },
    scopedSlots: Object,
    selectable: Boolean,
    selectAll: [Boolean, Object],
    selectedAll: [Boolean, String],
    showGroups: { type: Boolean, default: true },
    sorterState: { type: Array, default: () => [] }
  },
  emits: [
    'customFilterChange',
    'filterInput',
    'filterChange',
    'selectAllChecked',
    'sortClick'
  ],
  setup(props, { slots, emit }) {
    let selectAllState = ref()
    let checkboxRef = ref()
    let flatColumns = computed(() => flattenColumns(props.columns))
    let groupHeaders = computed(() => getGroupHeaders(props.columns))

    watch(
      () => props.selectedAll,
      () => {
        selectAllState.value = props.selectedAll
      },
      { immediate: true }
    )

    watch([selectAllState, checkboxRef], () => {
      if (checkboxRef.value && props.selectedAll === true) {
        checkboxRef.value.indeterminate = false
        checkboxRef.value.checked = true
        return
      }
      if (checkboxRef.value && props.selectedAll === 'indeterminate') {
        checkboxRef.value.checked = false
        checkboxRef.value.indeterminate = true
        return
      }
      if (checkboxRef.value) {
        checkboxRef.value.indeterminate = false
        checkboxRef.value.checked = false
      }
    })

    const renderSortingIcon = col => {
      if (getSorterState(getColumnKey(col), props.sorterState) === 0) {
        return h(
          'span',
          { class: 'opacity-25 float-end me-1' },
          slots.sortingIcon && slots.sortingIcon()
        )
      }
      if (getSorterState(getColumnKey(col), props.sorterState) === 'asc') {
        return h(
          'span',
          { class: 'float-end me-1' },
          slots.sortingIconAscending && slots.sortingIconAscending()
        )
      }
      if (getSorterState(getColumnKey(col), props.sorterState) === 'desc') {
        return h(
          'span',
          { class: 'float-end me-1' },
          slots.sortingIconDescending && slots.sortingIconDescending()
        )
      }
    }

    return () =>
      h(
        props.as === 'head' ? CTableHead : CTableFoot,
        {},
        {
          default: () => [
            props.showGroups &&
              groupHeaders.value &&
              groupHeaders.value.length > 0 &&
              groupHeaders.value.map(groupRow => [
                h(CTableRow, {}, () => [
                  props.selectable && h(CTableHeaderCell),
                  groupRow.map(header =>
                    h(CTableHeaderCell, { colspan: header.colspan, ...getProps(header) }, () => header.label)
                  )
                ])
              ]),
            h(
              CTableRow,
              {},
              {
                default: () => [
                  props.selectable &&
                    h(
                      CTableHeaderCell,
                      {},
                      () =>
                        props.selectAll &&
                        h('input', {
                          class: 'form-check-input',
                          type: 'checkbox',
                          ref: checkboxRef,
                          onClick: () => {
                            selectAllState.value = selectAllState.value === 'reset' ? '' : 'reset'
                            emit('selectAllChecked')
                          }
                        })
                    ),
                  flatColumns.value.map((col, index) => {
                    let isSortableCol =
                      props.columnSorter &&
                      (typeof col !== 'object' || col.sorter === undefined || col.sorter)
                    return h(
                      CTableHeaderCell,
                      {
                        ...getProps(col),
                        style: getHeaderStyle(col, props.columnSorter),
                        ...(isSortableCol && {
                          tabindex: 0,
                          onClick: () => emit('sortClick', getColumnKey(col), index),
                          onKeydown: e => {
                            if (e.key === 'Enter') emit('sortClick', getColumnKey(col), index)
                            if (e.key === 'ArrowUp') {
                              e.preventDefault()
                              emit('sortClick', getColumnKey(col), index, 'asc')
                            }
                            if (e.key === 'ArrowDown') {
                              e.preventDefault()
                              emit('sortClick', getColumnKey(col), index, 'desc')
                            }
                          }
                        })
                      },
                      {
                        default: () => [
                          h(
                            'div',
                            { class: 'd-inline' },
                            // NOTE: Original build checks scopedSlots[key] before scopedSlots[`${key}Header`]
                            props.scopedSlots &&
                              props.scopedSlots[getColumnKey(col)] &&
                              typeof props.scopedSlots[`${getColumnKey(col)}Header`] === 'function'
                              ? props.scopedSlots[`${getColumnKey(col)}Header`]({
                                  label: getColumnLabel(col)
                                })
                              : getColumnLabel(col)
                          ),
                          isSortableCol && renderSortingIcon(col)
                        ]
                      }
                    )
                  })
                ]
              }
            ),
            props.columnFilter &&
              h(
                CTableRow,
                {},
                {
                  default: () => [
                    props.selectable && h(CTableHeaderCell),
                    flatColumns.value.map(col =>
                      h(
                        CTableHeaderCell,
                        { ...getProps(col) },
                        {
                          default: () =>
                            typeof col !== 'object' || col.filter === undefined || col.filter
                              ? typeof col !== 'string' && typeof col.filter === 'function'
                                ? col.filter(getColumnValues(props.items, getColumnKey(col)), val => {
                                    emit('customFilterChange', getColumnKey(col), val)
                                  })
                                : h(CFormInput, {
                                    size: 'sm',
                                    onInput: e => {
                                      emit('filterInput', getColumnKey(col), e.target.value)
                                    },
                                    onChange: e => {
                                      emit('filterChange', getColumnKey(col), e.target.value)
                                    },
                                    'aria-label': `column name: '${getColumnLabel(col)}' filter input`,
                                    ...(props.columnFilterValue &&
                                      props.columnFilterValue[getColumnKey(col)] && {
                                        value: props.columnFilterValue[getColumnKey(col)]
                                      })
                                  })
                              : ''
                        }
                      )
                    )
                  ]
                }
              )
          ]
        }
      )
  }
})
</script>
