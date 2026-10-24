import React, { useMemo, useRef, useState, useEffect } from 'react'
import PropTypes from 'prop-types'
import CElementCover from './CElementCover'
import CFormInput from './CFormInput'
import CFormLabel from './CFormLabel'
import CFormSelect from './CFormSelect'
import CSmartPagination from './CSmartPagination'
import CSmartTableBody, { ignoredProps, isItemInArray } from './CSmartTableBody'
import CSmartTableHead from './CSmartTableHead'
import CTable from './CTable'
import CTableFoot from './CTableFoot'
import CTableHeaderCell from './CTableHeaderCell'
import CTableRow from './CTableRow'

export const filterItemsByColumns = (items, columnFilter, columnFilterValues, filterableColumns) => {
  if (
    (columnFilter && typeof columnFilter === 'object' && columnFilter.external) ||
    Object.entries(columnFilterValues || {}).length === 0
  ) {
    return items
  }
  let result = [...items]
  for (const [column, filterValue] of Object.entries(columnFilterValues)) {
    if (typeof filterValue === 'function') {
      result = result.filter((item) => filterValue(item[column]))
    } else {
      const str = String(filterValue).toLowerCase()
      if (str && filterableColumns.includes(column)) {
        result = result.filter((item) => String(item[column]).toLowerCase().includes(str))
      }
    }
  }
  return result
}

export const filterItemsByTable = (items, tableFilter, filterValue, searchableColumns) => {
  if (!filterValue || (tableFilter && typeof tableFilter === 'object' && tableFilter.external)) {
    return items
  }
  const searchStr = filterValue.toLowerCase()
  return items.filter((item) =>
    searchableColumns.some((col) => String(item[col]).toLowerCase().includes(searchStr))
  )
}

export const getKeysFromItems = (items) =>
  Object.keys((items && items[0]) || {}).filter((key) => key.charAt(0) !== '_')

export const getColumnKeys = (columns, items) => {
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

export const getSorter = (col) => {
  if (col && typeof col === 'object' && col.sorter && typeof col.sorter === 'function') {
    return col.sorter
  }
}

export const sortItems = (col, items, key, direction) => {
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

export const multiColumnSort = (columns, columnSorter, items, sortableColumns, sorterState) => {
  if (
    (columnSorter && typeof columnSorter === 'object' && columnSorter.external) ||
    !sorterState ||
    sorterState.length === 0
  ) {
    return items
  }
  let result = [...items]
  for (const sort of sorterState.toReversed()) {
    const colName = sort.column
    const state = sort.state
    const col = columns && columns.find((c) => typeof c === 'object' && c.key === colName)
    if (colName && sortableColumns.includes(colName)) {
      result = sortItems(col, result, colName, state)
    }
  }
  return result
}

export const isSortable = (index, columns, columnSorter, sortableColumns, allColumns) => {
  const colName = allColumns[index]
  const isInSortable = sortableColumns.includes(colName)
  const col = columns ? columns[index] : undefined
  return (
    !!columnSorter &&
    (!columns || typeof col !== 'object' || (typeof col === 'object' && (col.sorter === undefined || col.sorter))) &&
    isInSortable
  )
}

const DefaultSortingIcon = (
  <svg
    width={18}
    height={18}
    viewBox="0 0 512 512"
    fill="currentColor"
    role="img"
    aria-hidden="true"
    className="icon"
  >
    <path
      fill="var(--ci-primary-color, currentcolor)"
      d="M384 433.373V160h-32v274.51l-69.823-69.823-22.626 22.626 107.882 107.883 107.881-107.883-22.626-22.626zM159.432 17.372 51.55 125.255l22.627 22.627L144 78.059V352h32V79.195l68.687 68.687 22.626-22.627z"
    />
  </svg>
)

const DefaultSortingIconAscending = (
  <svg
    width={18}
    height={18}
    viewBox="0 0 512 512"
    fill="currentColor"
    role="img"
    aria-hidden="true"
    className="icon"
  >
    <path
      fill="var(--ci-primary-color, currentcolor)"
      d="M390.624 150.625 256 16 121.376 150.625l22.628 22.627 95.997-95.998v417.982h32V77.257l95.995 95.995z"
    />
  </svg>
)

const DefaultSortingIconDescending = (
  <svg
    width={18}
    height={18}
    viewBox="0 0 512 512"
    fill="currentColor"
    role="img"
    aria-hidden="true"
    className="icon"
  >
    <path
      fill="var(--ci-primary-color, currentcolor)"
      d="m367.997 338.75-95.998 95.997V17.503h-32v417.242l-95.996-95.995-22.627 22.627L256 496l134.624-134.623z"
    />
  </svg>
)

const DefaultCleanerIcon = (
  <svg
    width={18}
    height={18}
    viewBox="0 0 512 512"
    fill="currentColor"
    role="img"
    aria-hidden="true"
    className="icon"
  >
    <path
      fill="var(--ci-primary-color, currentcolor)"
      d="M384 433.373V160h-32v274.51l-69.823-69.823-22.626 22.626 107.882 107.883 107.881-107.883-22.626-22.626zM159.432 17.372 51.55 125.255l22.627 22.627L144 78.059V352h32V79.195l68.687 68.687 22.626-22.627z"
    />
  </svg>
)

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
  selectable,
  selectAll = true,
  selected = [],
  sorterValue,
  sortingIcon = DefaultSortingIcon,
  sortingIconAscending = DefaultSortingIconAscending,
  sortingIconDescending = DefaultSortingIconDescending,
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
  const [activePageVal, setActivePageVal] = useState(activePage)
  const [tableItems, setTableItems] = useState([])
  const [perPage, setPerPage] = useState(itemsPerPage)
  const [selectedItems, setSelectedItems] = useState([])
  const [colFilterVal, setColFilterVal] = useState({})
  const [selectedAllState, setSelectedAllState] = useState()
  const [sorter, setSorter] = useState([])
  const [tblFilterVal, setTblFilterVal] = useState(tableFilterValue ?? '')

  const totalItemsCount = useMemo(
    () => itemsNumber ?? items.length,
    [itemsNumber, items.length]
  )

  useEffect(() => {
    setActivePageVal(activePage)
  }, [activePage])

  useEffect(() => {
    if (items.length < perPage * activePageVal - perPage) {
      setActivePageVal(1)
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
      setSelectedItems((prev) => [...prev, ...preSelected])
    }
    if (Array.isArray(items)) {
      setTableItems([...items])
    }
  }, [JSON.stringify(items)])

  useEffect(() => {
    if (Array.isArray(selected)) {
      setSelectedItems(selected)
    }
  }, [JSON.stringify(selected)])

  useEffect(() => {
    if (columnFilterValue) {
      setColFilterVal(columnFilterValue)
    }
  }, [JSON.stringify(columnFilterValue)])

  useEffect(() => {
    if (sorterValue) {
      setSorter(Array.isArray(sorterValue) ? sorterValue : [sorterValue])
    }
  }, [JSON.stringify(sorterValue)])

  useEffect(() => {
    setPerPage(itemsPerPage)
  }, [itemsPerPage])

  useEffect(() => {
    if (isMounted.current && onActivePageChange) {
      onActivePageChange(activePageVal)
    }
  }, [activePageVal])

  useEffect(() => {
    if (isMounted.current && onItemsPerPageChange) {
      onItemsPerPageChange(perPage)
    }
    if (itemsPerPage !== perPage) {
      setActivePageVal(1)
    }
  }, [perPage])

  useEffect(() => {
    const isMultiple = typeof columnSorter === 'object' && columnSorter.multiple
    if (isMounted.current && sorter && onSorterChange) {
      onSorterChange(isMultiple ? sorter : sorter[0])
    }
  }, [sorter])

  useEffect(() => {
    if (isMounted.current && onColumnFilterChange) {
      onColumnFilterChange(colFilterVal)
    }
  }, [colFilterVal])

  useEffect(() => {
    if (isMounted.current && onTableFilterChange) {
      onTableFilterChange(tblFilterVal)
    }
  }, [tblFilterVal])

  useEffect(() => {
    if (selectable) {
      onSelectedItemsChange?.(selectedItems)
      if (selectedItems.length === totalItemsCount) {
        setSelectedAllState(true)
        return
      }
      if (selectedItems.length === 0) {
        setSelectedAllState(false)
        return
      }
      if (selectedItems.length > 0 && selectedItems.length !== totalItemsCount) {
        setSelectedAllState('indeterminate')
      }
    }
  }, [JSON.stringify(selectedItems), totalItemsCount])

  const allColumns = useMemo(
    () => getColumnKeys(columns, tableItems),
    [columns, tableItems]
  )

  const visibleColumns = useMemo(
    () => allColumns.filter((col) => getKeysFromItems(tableItems).includes(col)),
    [allColumns, tableItems]
  )

  const colFiltered = useMemo(
    () => filterItemsByColumns(tableItems, columnFilter, colFilterVal, visibleColumns),
    [colFilterVal, tableItems, columnFilter, visibleColumns]
  )

  const tblFiltered = useMemo(
    () => filterItemsByTable(colFiltered, tableFilter, tblFilterVal, visibleColumns),
    [tblFilterVal, colFiltered, tableFilter, visibleColumns]
  )

  const sorted = useMemo(
    () => multiColumnSort(columns, columnSorter, tblFiltered, visibleColumns, sorter),
    [columns, columnSorter, sorter, tblFiltered, visibleColumns]
  )

  const totalPages = perPage ? Math.ceil(sorted.length / perPage) : 1
  const firstItemIndex = activePageVal ? (activePageVal - 1) * perPage : 0
  const currentItems =
    activePageVal && pagination
      ? sorted.slice(firstItemIndex, firstItemIndex + perPage)
      : sorted

  useEffect(() => {
    if (isMounted.current && onFilteredItemsChange) {
      onFilteredItemsChange(sorted)
    }
  }, [JSON.stringify(sorted)])

  const handleCleaner = () => {
    setTblFilterVal('')
    setColFilterVal({})
    setSorter([])
  }

  const handleColFilterChange = (col, val, eventType) => {
    const isLazy =
      columnFilter && typeof columnFilter === 'object' && columnFilter.lazy === true
    if ((isLazy && eventType === 'input') || (!isLazy && eventType === 'change')) return
    setActivePageVal(1)
    setColFilterVal((prev) => {
      const next = { ...prev }
      if (val === '') {
        delete next[col]
      } else {
        next[col] = val
      }
      return next
    })
  }

  const handleItemsPerPageChange = (e) => {
    if (
      typeof itemsPerPageSelect !== 'object' ||
      (typeof itemsPerPageSelect === 'object' && !itemsPerPageSelect.external)
    ) {
      setPerPage(Number(e.target.value))
    }
  }

  const handleRowChecked = (item, checked) => {
    onRowChecked?.(item, checked)
    if (checked && !isItemInArray(selectedItems, item, ignoredProps)) {
      setSelectedItems((prev) => [...prev, item])
      return
    }
    setSelectedItems((prev) => prev.filter((sel) => !isItemInArray([sel], item, ignoredProps)))
  }

  const handleSelectAll = () => {
    onSelectAll?.()
    if (selectedAllState === true) {
      setSelectedItems(tableItems.filter((i) => i._selectable === false))
      return
    }
    if (selectAll && typeof selectAll === 'object' && selectAll.external) return
    const selectableItems = tableItems.filter(
      (i) => i._selectable !== false || i._selected === true
    )
    if (selectableItems.length === selectedItems.length) {
      setSelectedItems(
        tableItems.filter((i) => i._selectable === false && i._selected === true)
      )
      return
    }
    const cloned = selectableItems.map((i) => ({ ...i }))
    setSelectedItems(
      cloned.map((i) => {
        for (const prop of ignoredProps) delete i[prop]
        return i
      })
    )
  }

  const handleSort = (column, index, direction) => {
    if (!isSortable(index, columns, columnSorter, visibleColumns, allColumns)) return
    const current = sorter.find((s) => s.column === column)
    const isMultiple = typeof columnSorter === 'object' && columnSorter.multiple
    if (current) {
      if (current.state === direction) return
      if (
        typeof columnSorter === 'object' &&
        columnSorter.resetable &&
        current.state === 'desc' &&
        direction !== 'asc'
      ) {
        setSorter(isMultiple ? sorter.filter((s) => s.column !== column) : [])
      } else {
        const updated = {
          column,
          state: direction || (current.state === 'asc' ? 'desc' : 'asc'),
        }
        setSorter(isMultiple ? sorter.map((s) => (s.column === column ? updated : s)) : [updated])
      }
    } else {
      const newSort = { column, state: direction || 'asc' }
      setSorter(isMultiple ? [...sorter, newSort] : [newSort])
    }
  }

  const handleTableFilterChange = (val, eventType) => {
    const isLazy =
      tableFilter && typeof tableFilter === 'object' && tableFilter.lazy === true
    if ((isLazy && eventType === 'input') || (!isLazy && eventType === 'change')) return
    setActivePageVal(1)
    setTblFilterVal(val)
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
                          onInput={(e) => handleTableFilterChange(e.target.value, 'input')}
                          onChange={(e) => handleTableFilterChange(e.target.value, 'change')}
                          placeholder={tableFilterPlaceholder}
                          value={tblFilterVal || ''}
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
                        tblFilterVal ||
                        sorter.length > 0 ||
                        Object.values(colFilterVal).join('')
                      ) && {
                        disabled: true,
                        tabIndex: -1,
                      })}
                      onClick={handleCleaner}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') handleCleaner()
                      }}
                    >
                      {DefaultCleanerIcon}
                    </button>
                  )}
                </div>
              </>
            )}
          </div>
        )}

        <div className="position-relative">
          <CTable {...tableProps}>
            {header && (
              <CSmartTableHead
                {...tableHeadProps}
                columnFilter={columnFilter}
                columnFilterState={colFilterVal}
                columns={columns ?? allColumns}
                columnSorter={columnSorter}
                items={tableItems}
                selectable={selectable}
                selectAll={selectAll}
                selectedAll={selectedAllState}
                sorterState={sorter}
                sortingIcon={sortingIcon}
                sortingIconAscending={sortingIconAscending}
                sortingIconDescending={sortingIconDescending}
                handleFilterOnChange={(col, val) => handleColFilterChange(col, val, 'change')}
                handleFilterOnInput={(col, val) => handleColFilterChange(col, val, 'input')}
                handleOnCustomFilterChange={(col, val) => handleColFilterChange(col, val)}
                handleSelectAllChecked={handleSelectAll}
                handleSort={(col, idx, dir) => handleSort(col, idx, dir)}
              />
            )}
            <CSmartTableBody
              clickableRows={clickableRows}
              columnNames={allColumns}
              columns={columns ?? allColumns}
              currentItems={currentItems}
              firstItemOnActivePageIndex={firstItemIndex}
              noItemsLabel={noItemsLabel}
              onRowClick={(item, idx, colName, e) =>
                clickableRows && onRowClick?.(item, idx, colName, e)
              }
              onRowChecked={handleRowChecked}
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
                columns={columns ?? allColumns}
                items={tableItems}
                handleSelectAllChecked={handleSelectAll}
                selectable={selectable}
                selectAll={selectAll}
                selectedAll={selectedAllState}
                showGroups={false}
              />
            )}
            {Array.isArray(footer) && (
              <CTableFoot {...tableFootProps}>
                <CTableRow>
                  {footer.map((fItem, fIdx) => (
                    <CTableHeaderCell
                      {...(typeof fItem === 'object' && fItem._props && { ...fItem._props })}
                      key={fIdx}
                    >
                      {typeof fItem === 'object' ? fItem.label : fItem}
                    </CTableHeaderCell>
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
              {((pagination && totalPages > 1) || (paginationProps && paginationProps.pages > 1)) && (
                <CSmartPagination
                  activePage={activePageVal}
                  onActivePageChange={(page) => {
                    if (pagination && typeof pagination === 'object' && pagination.external) {
                      onActivePageChange?.(page)
                    } else {
                      setActivePageVal(page)
                    }
                  }}
                  pages={totalPages}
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
                    <CFormSelect defaultValue={perPage} onChange={handleItemsPerPageChange}>
                      {itemsPerPageOptions &&
                        itemsPerPageOptions.map((opt, oIdx) => (
                          <option value={opt} key={oIdx}>
                            {opt}
                          </option>
                        ))}
                    </CFormSelect>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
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
  ref: PropTypes.any,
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

export default CSmartTable
