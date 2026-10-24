import React, { useMemo, useRef, useEffect } from 'react'
import PropTypes from 'prop-types'
import CFormCheck from './CFormCheck'
import CFormInput from './CFormInput'
import CTableHead from './CTableHead'
import CTableHeaderCell from './CTableHeaderCell'
import CTableRow from './CTableRow'

export const getColumnKey = (col) => (typeof col === 'object' ? col.key : col)

export const humanize = (str) =>
  String(str)
    .replaceAll(/[-_.]/g, ' ')
    .replaceAll(/ +/g, ' ')
    .replaceAll(/([a-z0-9])([A-Z])/g, '$1 $2')
    .split(' ')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')

export const getColumnLabel = (col) =>
  typeof col === 'object' ? (col.label ?? humanize(col.key)) : humanize(col)

export const flattenColumns = (columns) => {
  const result = []
  for (const col of columns) {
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

export const getGroupColspan = (columns) => {
  let total = 0
  for (const col of columns) {
    if (!col.children || col.children.length === 0) {
      total++
    } else {
      total += getGroupColspan(col.children)
    }
  }
  return total
}

export const getGroupHeaders = (columns) => {
  const groups = []
  const traverse = (col, depth = 0, count = 0) => {
    const items = []
    if (col.children) {
      for (const child of col.children) {
        if (!child.group) count++
        items.push(...traverse(child, depth + 1, count))
      }
    }
    if (typeof col === 'object' && col.group) {
      const { children, group, ...rest } = col
      items.push({
        deep: depth,
        label: group,
        ...(children && { colspan: getGroupColspan(children) }),
        ...rest,
      })
    }
    return items
  }

  if (columns) {
    for (const col of columns) {
      if (typeof col === 'object' && col.group) {
        const items = traverse(col)
        if (items) {
          for (const item of items) {
            const { deep, ...rest } = item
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

export const getSorterState = (column, sorterState) => {
  const match = sorterState && sorterState.find((s) => s.column === column)
  return match ? match.state : 0
}

export const getColumnValues = (items, column) => (items || []).map((item) => item[column])

export const getProps = (col) => (typeof col === 'object' && col._props ? col._props : {})

export const getHeaderStyle = (col, columnSorter) => {
  const style = {}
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

export const CSmartTableHead = ({
  as: Component = CTableHead,
  columnFilter,
  columnFilterState,
  columnSorter,
  columns = [],
  handleOnCustomFilterChange,
  handleFilterOnChange,
  handleFilterOnInput,
  handleSelectAllChecked,
  handleSort,
  items = [],
  selectable,
  selectAll,
  selectedAll,
  showGroups = true,
  sorterState = [],
  sortingIcon,
  sortingIconAscending,
  sortingIconDescending,
  ref,
  ...rest
}) => {
  const checkboxRef = useRef(null)
  const flatColumns = useMemo(() => flattenColumns(columns), [columns])
  const groupHeaders = useMemo(() => getGroupHeaders(columns), [columns])

  useEffect(() => {
    if (checkboxRef.current) {
      if (selectedAll === true) {
        checkboxRef.current.checked = true
        checkboxRef.current.indeterminate = false
      } else if (selectedAll === 'indeterminate') {
        checkboxRef.current.checked = false
        checkboxRef.current.indeterminate = true
      } else {
        checkboxRef.current.checked = false
        checkboxRef.current.indeterminate = false
      }
    }
  }, [selectedAll])

  const renderSortingIcon = (col) => {
    const key = getColumnKey(col)
    const state = getSorterState(key, sorterState)
    if (state === 0) {
      return <span className="opacity-25 float-end me-1">{sortingIcon}</span>
    }
    if (state === 'asc') {
      return <span className="float-end me-1">{sortingIconAscending}</span>
    }
    if (state === 'desc') {
      return <span className="float-end me-1">{sortingIconDescending}</span>
    }
    return null
  }

  return (
    <Component {...rest} ref={ref}>
      {showGroups &&
        groupHeaders &&
        groupHeaders.length > 0 &&
        groupHeaders.map((groupRow, rIdx) => (
          <CTableRow key={rIdx}>
            {selectable && <CTableHeaderCell />}
            {groupRow.map((header, cIdx) => (
              <CTableHeaderCell colSpan={header.colspan} {...getProps(header)} key={cIdx}>
                {header.label}
              </CTableHeaderCell>
            ))}
          </CTableRow>
        ))}
      <CTableRow>
        {selectable && (
          <CTableHeaderCell>
            {selectAll && (
              <CFormCheck
                checked={typeof selectedAll === 'boolean' && selectedAll}
                indeterminate={selectedAll === 'indeterminate'}
                onChange={() => handleSelectAllChecked?.()}
                ref={checkboxRef}
              />
            )}
          </CTableHeaderCell>
        )}
        {flatColumns.map((col, idx) => {
          const isColSortable =
            columnSorter &&
            (typeof col !== 'object' || col.sorter === undefined || col.sorter)
          const key = getColumnKey(col)

          return (
            <CTableHeaderCell
              {...getProps(col)}
              style={getHeaderStyle(col, columnSorter)}
              key={idx}
              {...(isColSortable && {
                onClick: () => handleSort?.(key, idx),
                onKeyDown: (e) => {
                  if (e.key === 'Enter') handleSort?.(key, idx)
                  if (e.key === 'ArrowUp') {
                    e.preventDefault()
                    handleSort?.(key, idx, 'asc')
                  }
                  if (e.key === 'ArrowDown') {
                    e.preventDefault()
                    handleSort?.(key, idx, 'desc')
                  }
                },
                tabIndex: 0,
              })}
            >
              <div className="d-inline">{getColumnLabel(col)}</div>
              {isColSortable && renderSortingIcon(col)}
            </CTableHeaderCell>
          )
        })}
      </CTableRow>
      {columnFilter && (
        <CTableRow>
          {selectable && <CTableHeaderCell />}
          {flatColumns.map((col, idx) => {
            const key = getColumnKey(col)
            const isFilterable =
              typeof col !== 'object' || col.filter === undefined || col.filter

            return (
              <CTableHeaderCell {...getProps(col)} key={idx}>
                {isFilterable ? (
                  typeof col !== 'string' && typeof col.filter === 'function' ? (
                    col.filter(
                      getColumnValues(items, key),
                      (val) => handleOnCustomFilterChange?.(key, val),
                      columnFilterState?.[key]
                    )
                  ) : (
                    <CFormInput
                      size="sm"
                      onInput={(e) => handleFilterOnInput?.(key, e.target.value)}
                      onChange={(e) => handleFilterOnChange?.(key, e.target.value)}
                      value={columnFilterState?.[key] ?? ''}
                      aria-label={`column name: '${getColumnLabel(col)}' filter input`}
                    />
                  )
                ) : (
                  ''
                )}
              </CTableHeaderCell>
            )
          })}
        </CTableRow>
      )}
    </Component>
  )
}

CSmartTableHead.propTypes = {
  as: PropTypes.elementType,
  columnFilter: PropTypes.oneOfType([PropTypes.bool, PropTypes.object]),
  columnFilterState: PropTypes.object,
  columnSorter: PropTypes.oneOfType([PropTypes.bool, PropTypes.object]),
  columns: PropTypes.arrayOf(PropTypes.oneOfType([PropTypes.any, PropTypes.string])).isRequired,
  handleOnCustomFilterChange: PropTypes.func,
  handleFilterOnChange: PropTypes.func,
  handleFilterOnInput: PropTypes.func,
  handleSelectAllChecked: PropTypes.func,
  handleSort: PropTypes.func,
  items: PropTypes.array,
  ref: PropTypes.any,
  selectable: PropTypes.bool,
  selectAll: PropTypes.oneOfType([PropTypes.bool, PropTypes.object]),
  selectedAll: PropTypes.oneOfType([PropTypes.bool, PropTypes.string]),
  showGroups: PropTypes.bool,
  sorterState: PropTypes.array,
  sortingIcon: PropTypes.node,
  sortingIconAscending: PropTypes.node,
  sortingIconDescending: PropTypes.node,
}

CSmartTableHead.displayName = 'CSmartTableHead'

export default CSmartTableHead
