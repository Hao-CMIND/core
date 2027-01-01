import { useMemo, useRef } from 'react'
import PropTypes from 'prop-types'
import { CFormCheck } from './FormCheck.jsx'
import { CFormInput } from './FormInput.jsx'
import { CTableHead } from './TableHead.jsx'
import { CTableHeaderCell } from './TableHeaderCell.jsx'
import { CTableRow } from './TableRow.jsx'

export const getColumnKey = (col) => (typeof col === 'object' ? col.key : col)

const humanize = (str) =>
  str
    .replaceAll(/[-_.]/g, ' ')
    .replaceAll(/ +/g, ' ')
    .replaceAll(/([a-z0-9])([A-Z])/g, '$1 $2')
    .split(' ')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')

const getColumnLabel = (col) =>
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

const getGroupColspan = (columns) => {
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

const getGroupHeaders = (columns) => {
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

const getSorterState = (column, sorterState) => {
  const match = sorterState && sorterState.find((s) => s.column === column)
  return match ? match.state : 0
}

const getColumnValues = (items, column) => items.map((item) => item[column])

const getProps = (col) =>
  typeof col === 'object' && col._props ? col._props : {}

const getHeaderStyle = (col, columnSorter) => {
  const style = {}
  if (
    columnSorter &&
    (typeof col !== 'object' ||
      (typeof col === 'object' && (col.sorter === undefined || col.sorter)))
  ) {
    style.cursor = 'pointer'
  }
  if (typeof col === 'object' && col._style) {
    Object.assign(style, col._style)
  }
  return style
}

/**
 * CSmartTableHead component.
 * Source: vanilla/react_dist/components/CSmartTable.DiwgrJmU.js
 */
export const CSmartTableHead = ({
  as: Component = CTableHead,
  columnFilter,
  columnFilterState,
  columnSorter,
  columns,
  handleOnCustomFilterChange,
  handleFilterOnChange,
  handleFilterOnInput,
  handleSelectAllChecked,
  handleSort,
  items,
  selectable,
  selectAll,
  selectedAll,
  showGroups = true,
  sorterState,
  sortingIcon,
  sortingIconAscending,
  sortingIconDescending,
  ref,
  ...rest
}) => {
  const checkboxRef = useRef(null)
  const flatColumns = useMemo(() => flattenColumns(columns), [columns])
  const groupHeaders = useMemo(() => getGroupHeaders(columns), [columns])

  const renderSortingIcon = (col) => {
    if (getSorterState(getColumnKey(col), sorterState) === 0) {
      return <span className="opacity-25 float-end me-1">{sortingIcon}</span>
    }
    if (getSorterState(getColumnKey(col), sorterState) === 'asc') {
      return <span className="float-end me-1">{sortingIconAscending}</span>
    }
    if (getSorterState(getColumnKey(col), sorterState) === 'desc') {
      return <span className="float-end me-1">{sortingIconDescending}</span>
    }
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
              <CTableHeaderCell
                colSpan={header.colspan}
                {...getProps(header)}
                key={cIdx}
              >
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
                onChange={() => handleSelectAllChecked && handleSelectAllChecked()}
                ref={checkboxRef}
              />
            )}
          </CTableHeaderCell>
        )}
        {flatColumns.map((col, idx) => {
          const isColSortable =
            columnSorter &&
            (typeof col !== 'object' || col.sorter === undefined || col.sorter)

          return (
            <CTableHeaderCell
              {...getProps(col)}
              style={getHeaderStyle(col, columnSorter)}
              key={idx}
              {...(isColSortable && {
                onClick: () => handleSort && handleSort(getColumnKey(col), idx),
                onKeyDown: (e) => {
                  if (e.key === 'Enter' && handleSort) {
                    handleSort(getColumnKey(col), idx)
                  }
                  if (e.key === 'ArrowUp' && handleSort) {
                    e.preventDefault()
                    handleSort(getColumnKey(col), idx, 'asc')
                  }
                  if (e.key === 'ArrowDown' && handleSort) {
                    e.preventDefault()
                    handleSort(getColumnKey(col), idx, 'desc')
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
          {flatColumns.map((col, idx) => (
            <CTableHeaderCell {...getProps(col)} key={idx}>
              {typeof col !== 'object' || col.filter === undefined || col.filter ? (
                typeof col !== 'string' && typeof col.filter === 'function' ? (
                  col.filter(
                    getColumnValues(items, getColumnKey(col)),
                    (value) =>
                      handleOnCustomFilterChange &&
                      handleOnCustomFilterChange(getColumnKey(col), value),
                    columnFilterState && columnFilterState[getColumnKey(col)]
                      ? columnFilterState[getColumnKey(col)]
                      : undefined
                  )
                ) : (
                  <CFormInput
                    size="sm"
                    onInput={(e) =>
                      handleFilterOnInput &&
                      handleFilterOnInput(getColumnKey(col), e.target.value)
                    }
                    onChange={(e) =>
                      handleFilterOnChange &&
                      handleFilterOnChange(getColumnKey(col), e.target.value)
                    }
                    value={
                      columnFilterState && columnFilterState[getColumnKey(col)]
                        ? columnFilterState[getColumnKey(col)]
                        : ''
                    }
                    aria-label={`column name: '${getColumnLabel(col)}' filter input`}
                  />
                )
              ) : (
                ''
              )}
            </CTableHeaderCell>
          ))}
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
  children: PropTypes.node,
  columns: PropTypes.arrayOf(
    PropTypes.oneOfType([PropTypes.any, PropTypes.string])
  ).isRequired,
  handleOnCustomFilterChange: PropTypes.func,
  handleFilterOnChange: PropTypes.func,
  handleFilterOnInput: PropTypes.func,
  handleSelectAllChecked: PropTypes.func,
  handleSort: PropTypes.func,
  items: PropTypes.array,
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

export { CSmartTableHead as SmartTableHead }
export default CSmartTableHead
