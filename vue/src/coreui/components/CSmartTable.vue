<script>
import { computed, defineComponent, h, onMounted, ref, watch } from 'vue'
import { cilArrowTop, cilSwapVertical } from '@coreui/icons'
import CElementCover from './CElementCover.vue'
import CFormInput from './CFormInput.vue'
import CFormLabel from './CFormLabel.vue'
import CFormSelect from './CFormSelect.vue'
import CIcon from './CIcon.vue'
import CSmartPagination from './CSmartPagination.vue'
import CSmartTableBody from './CSmartTableBody.vue'
import CSmartTableHead from './CSmartTableHead.vue'
import CTable from './CTable.vue'
import CTableDataCell from './CTableDataCell.vue'
import CTableFoot from './CTableFoot.vue'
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

const filterItemsByColumns = (items, columnFilter, columnFilterValues, filterableColumns) => {
  if (
    (columnFilter && typeof columnFilter === 'object' && columnFilter.external) ||
    Object.entries(columnFilterValues).length === 0
  ) {
    return items
  }
  let result = [...items]
  for (let [column, filterValue] of Object.entries(columnFilterValues)) {
    if (typeof filterValue === 'function') {
      result = result.filter(item => filterValue(item[column]))
    } else {
      let str = String(filterValue).toLowerCase()
      if (str && filterableColumns.includes(column)) {
        result = result.filter(item => String(item[column]).toLowerCase().includes(str))
      }
    }
  }
  return result
}

const filterItemsByTable = (items, tableFilter, filterValue, searchableColumns) => {
  if (!filterValue || (tableFilter && typeof tableFilter === 'object' && tableFilter.external)) {
    return items
  }
  let searchStr = filterValue.toLowerCase()
  return items.filter(item =>
    searchableColumns.some(col => String(item[col]).toLowerCase().includes(searchStr))
  )
}

const getKeysFromItems = items => Object.keys(items[0] || {}).filter(key => key.charAt(0) !== '_')

const getColumnKeys = (columns, items) => {
  if (columns) {
    let keys = []
    for (let col of columns) {
      if (typeof col === 'object' && col.children) {
        keys.push(...getColumnKeys(col.children, []))
        continue
      }
      typeof col === 'object' ? keys.push(col.key) : keys.push(col)
    }
    return keys
  }
  return getKeysFromItems(items)
}

const getSorter = col => {
  if (col && typeof col === 'object' && col.sorter && typeof col.sorter === 'function') {
    return col.sorter
  }
}

const sortItems = (col, items, key, direction) => {
  let sorter = getSorter(col)
  let sorted = items.toSorted(
    sorter ||
      ((a, b) => {
        let valA = a[key]
        let valB = b[key]
        let compA = typeof valA === 'number' ? valA : String(valA).toLowerCase()
        let compB = typeof valB === 'number' ? valB : String(valB).toLowerCase()
        return compA > compB ? 1 : compB > compA ? -1 : 0
      })
  )
  return direction === 'desc' ? sorted.toReversed() : sorted
}

const multiColumnSort = (columns, columnSorter, items, sortableColumns, sorterState) => {
  if (
    (columnSorter && typeof columnSorter === 'object' && columnSorter.external) ||
    sorterState.length === 0
  ) {
    return items
  }
  let result = [...items]
  for (let sort of sorterState.toReversed()) {
    let colName = sort.column
    let state = sort.state
    let col = columns && columns.find(c => typeof c === 'object' && c.key === colName)
    if (colName && sortableColumns.includes(colName)) {
      result = sortItems(col, result, colName, state)
    }
  }
  return result
}

const isSortable = (index, columns, columnSorter, sortableColumns, allColumns) => {
  let colName = allColumns[index]
  let isInSortable = sortableColumns.includes(colName)
  let col = columns ? columns[index] : undefined
  return (
    !!columnSorter &&
    (!columns || typeof col !== 'object' || (typeof col === 'object' && (col.sorter === undefined || col.sorter))) &&
    isInSortable
  )
}

export default defineComponent({
  name: 'CSmartTable',
  props: {
    activePage: { type: Number, default: 1 },
    cleaner: Boolean,
    clickableRows: Boolean,
    columnFilter: { type: [Boolean, Object] },
    columnFilterValue: { type: Object },
    columns: { type: Array },
    columnSorter: { type: [Boolean, Object] },
    footer: { type: [Boolean, Array] },
    header: { type: Boolean, default: true },
    items: { type: Array, default: () => [] },
    itemsNumber: Number,
    itemsPerPage: { type: Number, default: 10 },
    itemsPerPageLabel: { type: String, default: 'Items per page:' },
    itemsPerPageOptions: { type: Array, default: () => [5, 10, 20, 50] },
    itemsPerPageSelect: { type: [Boolean, Object] },
    loading: Boolean,
    noItemsLabel: { type: String, default: 'No items found' },
    pagination: { type: [Boolean, Object] },
    paginationProps: Object,
    selectable: Boolean,
    selectAll: { type: [Boolean, Object], default: true },
    selected: { type: Array, default: () => [] },
    sorterValue: { type: [Array, Object] },
    tableBodyProps: Object,
    tableFootProps: Object,
    tableFilter: { type: [Boolean, Object] },
    tableFilterLabel: { type: String, default: 'Filter:' },
    tableFilterPlaceholder: { type: String, default: 'type string...' },
    tableFilterValue: String,
    tableHeadProps: Object,
    tableProps: Object
  },
  emits: [
    'activePageChange',
    'columnFilterChange',
    'filteredItemsChange',
    'itemsPerPageChange',
    'rowChecked',
    'rowClick',
    'selectAll',
    'selectedItemsChange',
    'sorterChange',
    'tableFilterChange'
  ],
  setup(props, { emit, slots }) {
    let activePage = ref(props.activePage)
    let columnFilterValue = ref(props.columnFilterValue ?? {})
    let tableItems = ref(props.items.map((item, index) => ({ ...item, _id: index })))
    let itemsPerPage = ref(props.itemsPerPage)
    let selectedItems = ref([])
    let selectedAllState = ref()
    let sorterState = ref(
      props.sorterValue
        ? Array.isArray(props.sorterValue)
          ? props.sorterValue
          : [props.sorterValue]
        : []
    )
    let tableFilterValue = ref(props.tableFilterValue ?? '')
    let totalItemsCount = computed(() => props.itemsNumber ?? props.items.length)

    watch(
      () => props.activePage,
      () => {
        activePage.value = props.activePage
      }
    )

    watch(
      () => props.columnFilterValue,
      () => {
        props.columnFilterValue && (columnFilterValue.value = props.columnFilterValue)
      }
    )

    watch(
      () => props.items,
      () => {
        if (props.items.length < itemsPerPage.value * activePage.value - itemsPerPage.value) {
          activePage.value = 1
        }
        props.items.forEach(item => {
          if (item._selected) {
            let cleanItem = { ...item }
            for (let prop of ignoredProps) delete cleanItem[prop]
            selectedItems.value = [...selectedItems.value, cleanItem]
          }
        })
        if (Array.isArray(props.items)) {
          tableItems.value = props.items.map((item, index) => ({ ...item, _id: index }))
        }
      },
      { immediate: true }
    )

    watch(
      () => props.itemsPerPage,
      () => {
        itemsPerPage.value = props.itemsPerPage
      }
    )

    watch(
      () => props.selected,
      () => {
        selectedItems.value = props.selected
      }
    )

    watch(
      () => props.sorterValue,
      () => {
        props.sorterValue &&
          (sorterState.value = Array.isArray(props.sorterValue)
            ? props.sorterValue
            : [props.sorterValue])
      }
    )

    watch(itemsPerPage, () => {
      if (props.itemsPerPage !== itemsPerPage.value) {
        activePage.value = 1
      }
      emit('itemsPerPageChange', itemsPerPage.value)
    })

    watch(
      [selectedItems, totalItemsCount],
      () => {
        if (props.selectable) {
          emit('selectedItemsChange', selectedItems.value)
          if (selectedItems.value.length === totalItemsCount.value) {
            selectedAllState.value = true
            return
          }
          if (selectedItems.value.length === 0) {
            selectedAllState.value = false
            return
          }
          if (selectedItems.value.length > 0 && selectedItems.value.length !== totalItemsCount.value) {
            selectedAllState.value = 'indeterminate'
          }
        }
      },
      { immediate: true }
    )

    onMounted(() => {
      if (
        tableItems.value &&
        tableItems.value.length < itemsPerPage.value * activePage.value - itemsPerPage.value
      ) {
        activePage.value = 1
      }
    })

    const handleSortClick = (column, index, direction) => {
      if (!isSortable(index, props.columns, props.columnSorter, visibleColumns.value, allColumns.value)) {
        return
      }
      let currentSort = sorterState.value.find(s => s.column === column)
      let isMultiple = typeof props.columnSorter === 'object' && props.columnSorter.multiple
      if (currentSort) {
        if (currentSort.state === direction) return
        if (
          typeof props.columnSorter === 'object' &&
          props.columnSorter.resetable &&
          currentSort.state === 'desc' &&
          direction !== 'asc'
        ) {
          sorterState.value = isMultiple ? sorterState.value.filter(s => s.column !== column) : []
        } else {
          let updatedSort = {
            column,
            state: direction || (currentSort.state === 'asc' ? 'desc' : 'asc')
          }
          sorterState.value = isMultiple
            ? sorterState.value.map(s => (s.column === column ? updatedSort : s))
            : [updatedSort]
        }
      } else {
        let newSort = { column, state: direction || 'asc' }
        sorterState.value = isMultiple ? [...sorterState.value, newSort] : [newSort]
      }
      emit('sorterChange', isMultiple ? sorterState.value : sorterState.value[0])
    }

    const handleActivePageChange = page => {
      activePage.value = page
      emit('activePageChange', page)
    }

    const handleItemsPerPageChange = e => {
      if (
        typeof props.itemsPerPageSelect !== 'object' ||
        (typeof props.itemsPerPageSelect === 'object' && !props.itemsPerPageSelect.external)
      ) {
        itemsPerPage.value = Number(e.target.value)
      }
    }

    const handleRowChecked = (item, checked) => {
      emit('rowChecked', item, checked)
      if (checked && !isItemInArray(selectedItems.value, item, ignoredProps)) {
        selectedItems.value = [...selectedItems.value, item]
        return
      }
      selectedItems.value = selectedItems.value.filter(sel => !isItemInArray([sel], item, ignoredProps))
    }

    const handleSelectAll = () => {
      emit('selectAll')
      if (selectedAllState.value === true) {
        selectedItems.value = tableItems.value.filter(item => item._selectable === false)
        return
      }
      if (props.selectAll && typeof props.selectAll === 'object' && props.selectAll.external) {
        return
      }
      let selectableItems = tableItems.value.filter(
        item => item._selectable !== false || item._selected === true
      )
      if (selectableItems.length === selectedItems.value.length) {
        selectedItems.value = tableItems.value.filter(
          item => item._selectable === false && item._selected === true
        )
        return
      }
      let clonedItems = selectableItems.map(item => ({ ...item }))
      selectedItems.value = clonedItems.map(item => {
        for (let prop of ignoredProps) delete item[prop]
        return item
      })
    }

    const handleColumnFilter = (column, val, eventType) => {
      let isLazy =
        props.columnFilter &&
        typeof props.columnFilter === 'object' &&
        props.columnFilter.lazy === true
      if ((isLazy && eventType === 'input') || (!isLazy && eventType === 'change')) return
      let updated = { ...columnFilterValue.value }
      if (val === '') {
        delete updated[column]
      } else {
        updated[column] = val
      }
      activePage.value = 1
      columnFilterValue.value = updated
      emit('columnFilterChange', columnFilterValue.value)
    }

    const handleTableFilter = (val, eventType) => {
      // NOTE: Original build checks props.columnFilter?.lazy for tableFilter timing
      let isLazy =
        props.columnFilter &&
        typeof props.columnFilter === 'object' &&
        props.columnFilter.lazy === true
      if ((isLazy && eventType === 'input') || (!isLazy && eventType === 'change')) return
      activePage.value = 1
      tableFilterValue.value = val
      emit('tableFilterChange', tableFilterValue.value)
    }

    const handleCleaner = () => {
      tableFilterValue.value = ''
      columnFilterValue.value = {}
      sorterState.value = []
    }

    let allColumns = computed(() => getColumnKeys(props.columns, tableItems.value))
    let visibleColumns = computed(() =>
      allColumns.value.filter(col => getKeysFromItems(tableItems.value).includes(col))
    )
    let columnFilteredItems = computed(() =>
      filterItemsByColumns(
        tableItems.value,
        props.columnFilter,
        columnFilterValue.value,
        visibleColumns.value
      )
    )
    let tableFilteredItems = computed(() =>
      filterItemsByTable(
        columnFilteredItems.value,
        props.tableFilter,
        tableFilterValue.value,
        visibleColumns.value
      )
    )
    let sortedItems = computed(() =>
      multiColumnSort(
        props.columns,
        props.columnSorter,
        tableFilteredItems.value,
        visibleColumns.value,
        sorterState.value
      )
    )

    watch(sortedItems, () => {
      emit('filteredItemsChange', sortedItems.value)
    })

    let totalPages = computed(() => (itemsPerPage.value ? Math.ceil(sortedItems.value.length / itemsPerPage.value) : 1))
    let firstItemIndex = computed(() => (activePage.value ? (activePage.value - 1) * itemsPerPage.value : 0))
    let currentItems = computed(() =>
      activePage.value
        ? sortedItems.value.slice(firstItemIndex.value, firstItemIndex.value + itemsPerPage.value)
        : sortedItems.value
    )

    return () =>
      h('div', {}, [
        (props.tableFilter || props.cleaner) &&
          h('div', { class: 'row my-2 mx-0' }, [
            props.tableFilter &&
              h(
                'div',
                { class: 'col-auto p-0' },
                props.tableFilter &&
                  h(
                    'div',
                    { class: 'row mb-2' },
                    {
                      default: () => [
                        h(
                          CFormLabel,
                          { class: 'col-sm-auto col-form-label' },
                          { default: () => props.tableFilterLabel }
                        ),
                        h(
                          'div',
                          { class: 'col-sm-auto' },
                          h(CFormInput, {
                            onInput: e => {
                              handleTableFilter(e.target.value, 'input')
                            },
                            onChange: e => {
                              handleTableFilter(e.target.value, 'change')
                            },
                            placeholder: props.tableFilterPlaceholder,
                            value: tableFilterValue.value
                          })
                        )
                      ]
                    }
                  )
              ),
            props.cleaner &&
              h(
                'div',
                { class: 'col-auto p-0' },
                h(
                  'button',
                  {
                    type: 'button',
                    class: 'btn btn-transparent',
                    ...(!(
                      tableFilterValue.value ||
                      sorterState.value.length > 0 ||
                      Object.values(columnFilterValue.value).join('')
                    ) && { disabled: true, tabIndex: -1 }),
                    onClick: () => handleCleaner(),
                    onKeydown: e => {
                      e.key === 'Enter' && handleCleaner()
                    }
                  },
                  slots.cleanerIcon
                    ? slots.cleanerIcon()
                    : h(CIcon, { width: '18', content: cilSwapVertical })
                )
              )
          ]),
        h(
          'div',
          { class: 'position-relative' },
          {
            default: () => [
              h(
                CTable,
                { ...props.tableProps },
                {
                  default: () => [
                    props.header &&
                      h(
                        CSmartTableHead,
                        {
                          as: 'head',
                          ...props.tableHeadProps,
                          columnFilter: props.columnFilter,
                          columnFilterValue: columnFilterValue.value,
                          columns: props.columns ?? allColumns.value,
                          columnSorter: props.columnSorter,
                          items: tableItems.value,
                          scopedSlots: slots,
                          selectable: props.selectable,
                          selectAll: props.selectAll,
                          selectedAll: selectedAllState.value,
                          sorterState: sorterState.value,
                          onCustomFilterChange: (col, val) => handleColumnFilter(col, val),
                          onFilterInput: (col, val) => handleColumnFilter(col, val, 'input'),
                          onFilterChange: (col, val) => handleColumnFilter(col, val, 'change'),
                          onSelectAllChecked: () => handleSelectAll(),
                          onSortClick: (col, idx, dir) => handleSortClick(col, idx, dir)
                        },
                        {
                          sortingIcon: () =>
                            slots.sortingIcon
                              ? slots.sortingIcon()
                              : h('svg', {
                                  xmlns: 'http://www.w3.org/2000/svg',
                                  class: 'icon',
                                  viewBox: '0 0 512 512',
                                  role: 'img',
                                  innerHTML: cilSwapVertical[1]
                                }),
                          sortingIconAscending: () =>
                            slots.sortingIconAscending
                              ? slots.sortingIconAscending()
                              : h('svg', {
                                  xmlns: 'http://www.w3.org/2000/svg',
                                  class: 'icon',
                                  viewBox: '0 0 512 512',
                                  role: 'img',
                                  innerHTML: cilArrowTop[1]
                                }),
                          // NOTE: In original dist build, sortingIconDescending uses cilArrowTop[1] without rotation
                          sortingIconDescending: () =>
                            slots.sortingIconDescending
                              ? slots.sortingIconDescending()
                              : h('svg', {
                                  xmlns: 'http://www.w3.org/2000/svg',
                                  class: 'icon',
                                  viewBox: '0 0 512 512',
                                  role: 'img',
                                  innerHTML: cilArrowTop[1]
                                })
                        }
                      ),
                    h(CSmartTableBody, {
                      clickableRows: props.clickableRows,
                      columnNames: allColumns.value,
                      columns: props.columns ?? allColumns.value,
                      currentItems: currentItems.value,
                      firstItemOnActivePageIndex: firstItemIndex.value,
                      noItemsLabel: props.noItemsLabel,
                      onRowChecked: (item, checked) => handleRowChecked(item, checked),
                      onRowClick: (item, index, colName, e) =>
                        props.clickableRows && emit('rowClick', item, index, colName, e),
                      scopedSlots: slots,
                      selectable: props.selectable,
                      selected: selectedItems.value,
                      ...props.tableBodyProps
                    }),
                    typeof props.footer === 'boolean' &&
                      props.footer &&
                      h(CSmartTableHead, {
                        as: 'footer',
                        ...props.tableFootProps,
                        columnFilter: false,
                        columnSorter: false,
                        columns: props.columns ?? allColumns.value,
                        scopedSlots: slots,
                        selectable: props.selectable,
                        selectAll: props.selectAll,
                        selectedAll: selectedAllState.value,
                        showGroups: false,
                        onSelectAllChecked: () => handleSelectAll()
                      }),
                    Array.isArray(props.footer) &&
                      h(
                        CTableFoot,
                        { ...props.tableFootProps },
                        {
                          default: () =>
                            h(
                              CTableRow,
                              {},
                              {
                                default: () => [
                                  Array.isArray(props.footer) &&
                                    props.footer.map(cell =>
                                      h(
                                        CTableDataCell,
                                        {
                                          ...(typeof cell === 'object' && cell._props && { ...cell._props })
                                        },
                                        {
                                          default: () => (typeof cell === 'object' ? cell.label : cell)
                                        }
                                      )
                                    )
                                ]
                              }
                            )
                        }
                      )
                  ]
                }
              ),
              props.loading &&
                h(
                  CElementCover,
                  {
                    boundaries: [
                      { sides: ['top'], query: 'tbody' },
                      { sides: ['bottom'], query: 'tbody' }
                    ]
                  },
                  {
                    ...(slots.elementCover && {
                      default: () => slots.elementCover && slots.elementCover()
                    })
                  }
                )
            ]
          }
        ),
        (props.pagination || props.itemsPerPageSelect) &&
          h('div', { class: 'row' }, [
            h(
              'div',
              { class: 'col' },
              (props.pagination && totalPages.value > 1) ||
                (props.paginationProps && props.paginationProps.pages > 1)
                ? h(CSmartPagination, {
                    pages: totalPages.value,
                    activePage: activePage.value,
                    ...props.paginationProps,
                    onActivePageChange: page =>
                      typeof props.pagination === 'object' && props.pagination.external
                        ? emit('activePageChange', page)
                        : handleActivePageChange(page)
                  })
                : ''
            ),
            props.itemsPerPageSelect &&
              h(
                'div',
                { class: 'col-auto ms-auto' },
                h(
                  'div',
                  { class: 'row' },
                  {
                    default: () => [
                      h(
                        CFormLabel,
                        { class: 'col-auto col-form-label' },
                        { default: () => props.itemsPerPageLabel }
                      ),
                      h(
                        'div',
                        { class: 'col-auto' },
                        h(
                          CFormSelect,
                          { value: itemsPerPage.value, onChange: handleItemsPerPageChange },
                          {
                            default: () =>
                              props.itemsPerPageOptions &&
                              props.itemsPerPageOptions.map((opt, idx) =>
                                h('option', { value: opt, key: idx }, opt)
                              )
                          }
                        )
                      )
                    ]
                  }
                )
              )
          ])
      ])
  }
})
</script>
