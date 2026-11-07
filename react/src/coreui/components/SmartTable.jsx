import { useEffect, useMemo, useRef, useState } from 'react'
import PropTypes from 'prop-types'
import {
  cilArrowBottom,
  cilArrowTop,
  cilFilterX,
  cilSwapVertical,
} from '@coreui/icons'
import { CElementCover } from './ElementCover.jsx'
import { CFormInput } from './FormInput.jsx'
import { CFormLabel } from './FormLabel.jsx'
import { CFormSelect } from './FormSelect.jsx'
import { CIcon } from './Icon.jsx'
import { CSmartPagination } from './SmartPagination.jsx'
import { CSmartTableBody, ignoredProps, isItemInArray } from './SmartTableBody.jsx'
import { CSmartTableHead } from './SmartTableHead.jsx'
import { CTable } from './Table.jsx'
import { CTableDataCell } from './TableDataCell.jsx'
import { CTableFoot } from './TableFoot.jsx'
import { CTableRow } from './TableRow.jsx'

const filterColumns = (items, columnFilter, columnFilterState, itemsDataColumns) => {
  if (
    (columnFilter && typeof columnFilter === 'object' && columnFilter.external) ||
    Object.entries(columnFilterState).length === 0
  ) {
    return items
  }
  let result = [...items]
  for (const [key, value] of Object.entries(columnFilterState)) {
    if (typeof value === 'function') {
      result = result.filter((item) => value(item[key]))
    } else {
      const text = String(value).toLowerCase()
      if (text && itemsDataColumns.includes(key)) {
        result = result.filter((item) =>
          String(item[key]).toLowerCase().includes(text)
        )
      }
    }
  }
  return result
}

const filterTable = (items, tableFilter, tableFilterState, itemsDataColumns) => {
  if (
    !tableFilterState ||
    (tableFilter && typeof tableFilter === 'object' && tableFilter.external)
  ) {
    return items
  }
  const text = tableFilterState.toLowerCase()
  return items.filter((item) =>
    itemsDataColumns.some((key) => String(item[key]).toLowerCase().includes(text))
  )
}

const getKeysFromItems = (items) =>
  Object.keys(items[0] || {}).filter((key) => key.charAt(0) !== '_')

const getColumnKeys = (columns, items) => {
  if (columns) {
    const keys = []
    for (const col of columns) {
      if (typeof col === 'object' && col.children) {
        keys.push(...getColumnKeys(col.children, []))
        continue
      }
      if (typeof col === 'object') {
        keys.push(col.key)
      } else {
        keys.push(col)
      }
    }
    return keys
  }
  return getKeysFromItems(items)
}

const getSorter = (col) => {
  if (col && typeof col === 'object' && col.sorter && typeof col.sorter === 'function') {
    return col.sorter
  }
}

const sortItems = (col, items, key, direction) => {
  const sorter = getSorter(col)
  const sorted = items.toSorted(
    sorter ||
      ((a, b) => {
        const valA = a[key]
        const valB = b[key]
        const compA = typeof valA === 'number' ? valA : String(valA).toLowerCase()
        const compB = typeof valB === 'number' ? valB : String(valB).toLowerCase()
        return compA > compB ? 1 : compB > compA ? -1 : 0
      })
  )
  return direction === 'desc' ? sorted.toReversed() : sorted
}

const multiColumnSort = (columns, columnSorter, items, itemsDataColumns, sorterState) => {
  if (
    (columnSorter && typeof columnSorter === 'object' && columnSorter.external) ||
    sorterState.length === 0
  ) {
    return items
  }
  let result = [...items]
  for (const sort of sorterState.toReversed()) {
    const key = sort.column
    const state = sort.state
    const col =
      columns && columns.find((c) => typeof c === 'object' && c.key === key)
    if (key && itemsDataColumns.includes(key)) {
      result = sortItems(col, result, key, state)
    }
  }
  return result
}

const isSortable = (index, columns, columnSorter, itemsDataColumns, columnNames) => {
  const key = columnNames[index]
  const inData = itemsDataColumns.includes(key)
  const col = columns ? columns[index] : undefined
  return (
    !!columnSorter &&
    (!columns ||
      typeof col !== 'object' ||
      (typeof col === 'object' && (col.sorter === undefined || col.sorter))) &&
    inData
  )
}

/**
 * CSmartTable component.
 * Source: vanilla/react_dist/components/CSmartTable.DiwgrJmU.js
 */
export const CSmartTable = ({
  activePage = 1,
  cleaner,
  clickableRows,
  columnFilter,
  columnFilterValue,
  columns,
  columnSorter,
  elementCover,
  footer,
  header = true,
  items = [],
  itemsNumber,
  itemsPerPage = 10,
  itemsPerPageLabel = 'Items per page:',
  itemsPerPageOptions = [5, 10, 20, 50],
  itemsPerPageSelect,
  loading,
  noItemsLabel = 'No items found',
  onActivePageChange,
  onColumnFilterChange,
  onFilteredItemsChange,
  onItemsPerPageChange,
  onRowChecked,
  onRowClick,
  onSelectAll,
  onSelectedItemsChange,
  onSorterChange,
  onTableFilterChange,
  pagination,
  paginationProps,
  scopedColumns,
  selected,
  selectable,
  selectAll = true,
  sorterValue,
  sortingIcon = <CIcon width={18} icon={cilSwapVertical} key="csv" />,
  sortingIconAscending = <CIcon width={18} icon={cilArrowTop} key="cat" />,
  sortingIconDescending = <CIcon width={18} icon={cilArrowBottom} key="cab" />,
  tableBodyProps,
  tableFootProps,
  tableFilter,
  tableFilterLabel = 'Filter:',
  tableFilterPlaceholder = 'type string...',
  tableFilterValue,
  tableHeadProps,
  tableProps,
  ref,
  ...rest
}) => {
  const isMounted = useRef(false)
  const [activePageState, setActivePageState] = useState(activePage)
  const [itemsState, setItemsState] = useState([])
  const [perPageState, setPerPageState] = useState(itemsPerPage)
  const [selectedItems, setSelectedItems] = useState([])
  const [columnFilterState, setColumnFilterState] = useState({})
  const [selectedAllState, setSelectedAllState] = useState()
  const [sorterState, setSorterState] = useState([])
  const [tableFilterState, setTableFilterState] = useState(tableFilterValue ?? '')

  const totalItems = useMemo(
    () => itemsNumber ?? items.length,
    [itemsNumber, items.length]
  )

  useEffect(() => {
    setActivePageState(activePage)
  }, [activePage])

  useEffect(() => {
    if (items.length < perPageState * activePageState - perPageState) {
      setActivePageState(1)
    }
    const preSelected = []
    for (const item of items) {
      if (item._selected) {
        const clean = { ...item }
        for (const prop of ignoredProps) delete clean[prop]
        preSelected.push(clean)
      }
    }
    if (preSelected.length > 0) {
      setSelectedItems([...selectedItems, ...preSelected])
    }
    if (Array.isArray(items)) {
      setItemsState([...items])
    }
  }, [JSON.stringify(items)])

  useEffect(() => {
    if (Array.isArray(selected)) {
      setSelectedItems(selected)
    }
  }, [JSON.stringify(selected)])

  useEffect(() => {
    if (columnFilterValue) {
      setColumnFilterState(columnFilterValue)
    }
  }, [JSON.stringify(columnFilterValue)])

  useEffect(() => {
    if (sorterValue) {
      setSorterState(Array.isArray(sorterValue) ? sorterValue : [sorterValue])
    }
  }, [JSON.stringify(sorterValue)])

  useEffect(() => setPerPageState(itemsPerPage), [itemsPerPage])

  useEffect(() => {
    if (isMounted.current && onActivePageChange) {
      onActivePageChange(activePageState)
    }
  }, [activePageState])

  useEffect(() => {
    if (isMounted.current && onItemsPerPageChange) {
      onItemsPerPageChange(perPageState)
    }
    if (itemsPerPage !== perPageState) {
      setActivePageState(1)
    }
  }, [perPageState])

  useEffect(() => {
    const isMultiple = typeof columnSorter === 'object' && columnSorter.multiple
    if (isMounted.current && sorterState && onSorterChange) {
      onSorterChange(isMultiple ? sorterState : sorterState[0])
    }
  }, [sorterState])

  useEffect(() => {
    if (isMounted.current && onColumnFilterChange) {
      onColumnFilterChange(columnFilterState)
    }
  }, [columnFilterState])

  useEffect(() => {
    if (isMounted.current && onTableFilterChange) {
      onTableFilterChange(tableFilterState)
    }
  }, [tableFilterState])

  useEffect(() => {
    if (selectable) {
      if (onSelectedItemsChange) onSelectedItemsChange(selectedItems)
      if (selectedItems.length === totalItems) {
        setSelectedAllState(true)
        return
      }
      if (selectedItems.length === 0) {
        setSelectedAllState(false)
        return
      }
      if (selectedItems.length > 0 && selectedItems.length !== totalItems) {
        setSelectedAllState('indeterminate')
      }
    }
  }, [JSON.stringify(selectedItems), totalItems])

  const columnNames = useMemo(
    () => getColumnKeys(columns, itemsState),
    [columns, itemsState]
  )

  const itemsDataColumns = useMemo(
    () => columnNames.filter((name) => getKeysFromItems(itemsState).includes(name)),
    [columnNames, itemsState]
  )

  const columnFiltered = useMemo(
    () => filterColumns(itemsState, columnFilter, columnFilterState, itemsDataColumns),
    [columnFilterState, itemsState]
  )

  const tableFiltered = useMemo(
    () => filterTable(columnFiltered, tableFilter, tableFilterState, itemsDataColumns),
    [tableFilterState, tableFilterValue, columnFiltered]
  )

  const sorted = useMemo(
    () => multiColumnSort(columns, columnSorter, tableFiltered, itemsDataColumns, sorterState),
    [columnSorter, sorterState, tableFiltered]
  )

  const numberOfPages = perPageState ? Math.ceil(sorted.length / perPageState) : 1
  const firstItemOnActivePageIndex = activePageState
    ? (activePageState - 1) * perPageState
    : 0
  const currentItems =
    activePageState && pagination
      ? sorted.slice(
          firstItemOnActivePageIndex,
          firstItemOnActivePageIndex + perPageState
        )
      : sorted

  useEffect(() => {
    if (isMounted.current && onFilteredItemsChange) {
      onFilteredItemsChange(sorted)
    }
  }, [JSON.stringify(sorted)])

  const clean = () => {
    setTableFilterState('')
    setColumnFilterState({})
    setSorterState([])
  }

  const handleColumnFilterChange = (key, value, eventType) => {
    const isLazy =
      columnFilter && typeof columnFilter === 'object' && columnFilter.lazy === true
    if ((isLazy && eventType === 'input') || (!isLazy && eventType === 'change')) {
      return
    }
    setActivePageState(1)
    setColumnFilterState((prev) => {
      const next = { ...prev }
      if (value === '') {
        delete next[key]
      } else {
        next[key] = value
      }
      return next
    })
  }

  const handleItemsPerPageChange = (event) => {
    if (
      typeof itemsPerPageSelect !== 'object' ||
      (typeof itemsPerPageSelect === 'object' && !itemsPerPageSelect.external)
    ) {
      setPerPageState(Number(event.target.value))
    }
  }

  const handleRowChecked = (item, checked) => {
    if (onRowChecked) onRowChecked(item, checked)
    if (checked && !isItemInArray(selectedItems, item, ignoredProps)) {
      setSelectedItems((prev) => [...prev, item])
      return
    }
    setSelectedItems((prev) =>
      prev.filter((target) => !isItemInArray([target], item, ignoredProps))
    )
  }

  const handleSelectAll = () => {
    if (onSelectAll) onSelectAll()
    if (selectedAllState === true) {
      setSelectedItems(itemsState.filter((item) => item._selectable === false))
      return
    }
    if (selectAll && typeof selectAll === 'object' && selectAll.external) return
    const selectableItems = itemsState.filter(
      (item) => item._selectable !== false || item._selected === true
    )
    if (selectableItems.length === selectedItems.length) {
      setSelectedItems(
        itemsState.filter((item) => item._selectable === false && item._selected === true)
      )
      return
    }
    const cloned = selectableItems.map((item) => ({ ...item }))
    setSelectedItems(
      cloned.map((item) => {
        for (const prop of ignoredProps) delete item[prop]
        return item
      })
    )
  }

  const handleSort = (key, index, direction) => {
    if (!isSortable(index, columns, columnSorter, itemsDataColumns, columnNames)) {
      return
    }
    const current = sorterState.find((sort) => sort.column === key)
    const isMultiple = typeof columnSorter === 'object' && columnSorter.multiple
    if (current) {
      if (current.state === direction) return
      if (
        typeof columnSorter === 'object' &&
        columnSorter.resetable &&
        current.state === 'desc' &&
        direction !== 'asc'
      ) {
        setSorterState(
          isMultiple ? sorterState.filter((sort) => sort.column !== key) : []
        )
      } else {
        const next = {
          column: key,
          state: direction || (current.state === 'asc' ? 'desc' : 'asc'),
        }
        setSorterState(
          isMultiple
            ? sorterState.map((sort) => (sort.column === key ? next : sort))
            : [next]
        )
      }
    } else {
      const next = { column: key, state: direction || 'asc' }
      setSorterState(isMultiple ? [...sorterState, next] : [next])
    }
  }

  const handleTableFilterChange = (value, eventType) => {
    const isLazy =
      tableFilter && typeof tableFilter === 'object' && tableFilter.lazy === true
    if ((isLazy && eventType === 'input') || (!isLazy && eventType === 'change')) {
      return
    }
    setActivePageState(1)
    setTableFilterState(value)
  }

  useEffect(() => {
    isMounted.current = true
  }, [])

  return (
    <>
      <div {...rest} ref={ref}>
        {(itemsPerPageSelect || tableFilter || cleaner) && (
          <div className="row my-2 mx-0">
            {(tableFilter || cleaner) && (
              <>
                <div className="col-auto p-0">
                  {tableFilter && (
                    <div className="row mb-2">
                      <CFormLabel className="col-sm-auto col-form-label">
                        {tableFilterLabel}
                      </CFormLabel>
                      <div className="col-sm-auto">
                        <CFormInput
                          onInput={(e) => {
                            handleTableFilterChange(e.target.value, 'input')
                          }}
                          onChange={(e) => {
                            handleTableFilterChange(e.target.value, 'change')
                          }}
                          placeholder={tableFilterPlaceholder}
                          value={tableFilterState || ''}
                        />
                      </div>
                    </div>
                  )}
                </div>
                <div className="col-auto p-0">
                  {cleaner && (
                    <button
                      type="button"
                      className="btn btn-transparent"
                      {...(!(
                        tableFilterState ||
                        sorterState.length > 0 ||
                        Object.values(columnFilterState).join('')
                      ) && {
                        disabled: true,
                        tabIndex: -1,
                      })}
                      onClick={() => clean()}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') clean()
                      }}
                    >
                      <CIcon width={18} icon={cilFilterX} />
                    </button>
                  )}
                </div>
              </>
            )}
          </div>
        )}
      </div>
      <div className="position-relative">
        <CTable {...tableProps}>
          {header && (
            <CSmartTableHead
              {...tableHeadProps}
              columnFilter={columnFilter}
              columnFilterState={columnFilterState}
              columns={columns ?? columnNames}
              columnSorter={columnSorter}
              items={itemsState}
              selectable={selectable}
              selectAll={selectAll}
              selectedAll={selectedAllState}
              sorterState={sorterState}
              sortingIcon={sortingIcon}
              sortingIconAscending={sortingIconAscending}
              sortingIconDescending={sortingIconDescending}
              handleFilterOnChange={(key, value) =>
                handleColumnFilterChange(key, value, 'change')
              }
              handleFilterOnInput={(key, value) =>
                handleColumnFilterChange(key, value, 'input')
              }
              handleOnCustomFilterChange={(key, value) =>
                handleColumnFilterChange(key, value)
              }
              handleSelectAllChecked={() => handleSelectAll()}
              handleSort={(key, index, direction) =>
                handleSort(key, index, direction)
              }
            />
          )}
          <CSmartTableBody
            clickableRows={clickableRows}
            columnNames={columnNames}
            columns={columns ?? columnNames}
            currentItems={currentItems}
            firstItemOnActivePageIndex={firstItemOnActivePageIndex}
            noItemsLabel={noItemsLabel}
            onRowClick={(item, index, columnName, event) =>
              clickableRows &&
              onRowClick &&
              onRowClick(item, index, columnName, event)
            }
            onRowChecked={(item, checked) => handleRowChecked(item, checked)}
            scopedColumns={scopedColumns}
            selectable={selectable}
            selected={selectedItems}
            {...tableBodyProps}
          />
          {typeof footer === 'boolean' && footer && (
            <CSmartTableHead
              as={CTableFoot}
              {...tableFootProps}
              columnFilter={false}
              columnSorter={false}
              columns={columns ?? columnNames}
              items={itemsState}
              handleSelectAllChecked={() => handleSelectAll()}
              selectable={selectable}
              selectAll={selectAll}
              selectedAll={selectedAllState}
              showGroups={false}
            />
          )}
          {Array.isArray(footer) && (
            <CTableFoot {...tableFootProps}>
              <CTableRow>
                {footer.map((item, index) => (
                  <CTableDataCell
                    {...(typeof item === 'object' && item._props && { ...item._props })}
                    key={index}
                  >
                    {typeof item === 'object' ? item.label : item}
                  </CTableDataCell>
                ))}
              </CTableRow>
            </CTableFoot>
          )}
        </CTable>
        {loading && (
          <CElementCover
            boundaries={[
              { sides: ['top'], query: 'tbody' },
              { sides: ['bottom'], query: 'tbody' },
            ]}
          >
            {elementCover}
          </CElementCover>
        )}
      </div>
      {pagination && (
        <div className="row">
          <div className="col">
            {((pagination && numberOfPages > 1) ||
              (paginationProps && paginationProps.pages > 1)) && (
              <CSmartPagination
                activePage={activePageState}
                onActivePageChange={(page) => {
                  if (pagination && typeof pagination === 'object' && pagination.external) {
                    if (onActivePageChange) onActivePageChange(page)
                  } else {
                    setActivePageState(page)
                  }
                }}
                pages={numberOfPages}
                {...paginationProps}
              />
            )}
          </div>
          <div className="col-auto ms-auto">
            {itemsPerPageSelect && (
              <div className="row">
                <CFormLabel className="col-auto col-form-label">
                  {itemsPerPageLabel}
                </CFormLabel>
                <div className="col-auto">
                  <CFormSelect
                    defaultValue={perPageState}
                    onChange={(e) => handleItemsPerPageChange(e)}
                  >
                    {itemsPerPageOptions &&
                      itemsPerPageOptions.map((option, index) => (
                        <option value={option} key={index}>
                          {option}
                        </option>
                      ))}
                  </CFormSelect>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  )
}

CSmartTable.propTypes = {
  activePage: PropTypes.number,
  cleaner: PropTypes.bool,
  clickableRows: PropTypes.bool,
  columnFilter: PropTypes.oneOfType([PropTypes.bool, PropTypes.object]),
  columnFilterValue: PropTypes.object,
  columns: PropTypes.array,
  columnSorter: PropTypes.oneOfType([PropTypes.bool, PropTypes.object]),
  elementCover: PropTypes.node,
  footer: PropTypes.oneOfType([PropTypes.bool, PropTypes.array]),
  header: PropTypes.bool,
  items: PropTypes.array,
  itemsNumber: PropTypes.number,
  itemsPerPage: PropTypes.number,
  itemsPerPageLabel: PropTypes.string,
  itemsPerPageOptions: PropTypes.array,
  itemsPerPageSelect: PropTypes.oneOfType([PropTypes.bool, PropTypes.object]),
  loading: PropTypes.bool,
  noItemsLabel: PropTypes.oneOfType([PropTypes.string, PropTypes.node]),
  onActivePageChange: PropTypes.func,
  onColumnFilterChange: PropTypes.func,
  onFilteredItemsChange: PropTypes.func,
  onItemsPerPageChange: PropTypes.func,
  onRowChecked: PropTypes.func,
  onRowClick: PropTypes.func,
  onSelectAll: PropTypes.func,
  onSelectedItemsChange: PropTypes.func,
  onSorterChange: PropTypes.func,
  onTableFilterChange: PropTypes.func,
  pagination: PropTypes.oneOfType([PropTypes.bool, PropTypes.object]),
  paginationProps: PropTypes.any,
  scopedColumns: PropTypes.object,
  selectable: PropTypes.bool,
  selectAll: PropTypes.oneOfType([PropTypes.bool, PropTypes.object]),
  selected: PropTypes.array,
  sorterValue: PropTypes.oneOfType([
    PropTypes.shape({
      column: PropTypes.string.isRequired,
      state: PropTypes.oneOf(['asc', 'desc', 0]).isRequired,
    }),
    PropTypes.arrayOf(
      PropTypes.shape({
        column: PropTypes.string.isRequired,
        state: PropTypes.oneOf(['asc', 'desc', 0]).isRequired,
      }).isRequired
    ),
  ]),
  sortingIcon: PropTypes.node,
  sortingIconAscending: PropTypes.node,
  sortingIconDescending: PropTypes.node,
  tableBodyProps: PropTypes.object,
  tableFootProps: PropTypes.object,
  tableFilter: PropTypes.oneOfType([PropTypes.bool, PropTypes.object]),
  tableFilterLabel: PropTypes.string,
  tableFilterPlaceholder: PropTypes.string,
  tableFilterValue: PropTypes.string,
  tableHeadProps: PropTypes.object,
  tableProps: PropTypes.object,
}

CSmartTable.displayName = 'CSmartTable'

export { CSmartTable as SmartTable }
export default CSmartTable
