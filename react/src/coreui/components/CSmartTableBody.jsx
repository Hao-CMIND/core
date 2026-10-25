import React, { useMemo } from 'react'
import { CFormCheck } from './CFormCheck.jsx'
import { CTableBody } from './CTableBody.jsx'
import { CTableDataCell } from './CTableDataCell.jsx'
import { CTableRow } from './CTableRow.jsx'
import { flattenColumns, getColumnKey } from './CSmartTableHead.jsx'

export const ignoredProps = ['_cellProps', '_props', '_selectable', '_selected']

export const isItemInArray = (items, item, ignored = []) =>
  (items || []).some((target) => {
    let match = true
    for (const key in target) {
      if (!ignored.includes(key) && item[key] !== target[key]) {
        match = false
        break
      }
    }
    return match
  })

export const getColumnNameFromTarget = (target, columnNames, selectable) => {
  const td = target.closest('td')
  if (!td) return ''
  const tr = td.closest('tr')
  if (!tr) return ''
  let index = Array.from(tr.children).indexOf(td)
  if (selectable) --index
  return (columnNames && columnNames[index]) || ''
}

export const getCellProps = (col, item, key) => ({
  ...(typeof col === 'object' && col._colProps),
  ...item._cellProps?.all,
  ...item._cellProps?.[key],
})

export const getCellStyle = (col, item, key) => ({
  ...(typeof col === 'object' && col._colStyle),
  ...item._cellStyle?.all,
  ...item._cellStyle?.[key],
})

export const CSmartTableBody = ({
  clickableRows,
  columnNames = [],
  columns = [],
  currentItems = [],
  firstItemOnActivePageIndex = 0,
  noItemsLabel = 'No items found',
  onRowChecked,
  onRowClick,
  scopedColumns,
  selectable,
  selected = [],
  ref,
  ...rest
}) => {
  const totalColumnsCount = selectable ? columns.length + 1 : columns.length
  const flatColumns = useMemo(() => flattenColumns(columns), [columns])

  return (
    <CTableBody {...(clickableRows && { style: { cursor: 'pointer' } })} {...rest} ref={ref}>
      {currentItems.length > 0 ? (
        currentItems.map((item, idx) => (
          <React.Fragment key={idx}>
            <CTableRow
              {...(item._props && { ...item._props })}
              {...(clickableRows && { tabIndex: 0 })}
              onClick={(e) =>
                clickableRows &&
                onRowClick?.(
                  item,
                  idx + firstItemOnActivePageIndex,
                  getColumnNameFromTarget(e.target, columnNames, selectable),
                  e
                )
              }
            >
              {selectable && (
                <CTableDataCell>
                  <CFormCheck
                    checked={selected && isItemInArray(selected, item, ignoredProps)}
                    disabled={item._selectable === false}
                    onChange={(e) => {
                      const cleanItem = { ...item }
                      for (const prop of ignoredProps) delete cleanItem[prop]
                      onRowChecked?.(cleanItem, e.target.checked)
                    }}
                  />
                </CTableDataCell>
              )}
              {flatColumns.map((col, cIdx) => {
                const key = getColumnKey(col)
                if (scopedColumns && scopedColumns[key]) {
                  const content =
                    typeof scopedColumns[key] === 'function'
                      ? scopedColumns[key](item, idx + firstItemOnActivePageIndex)
                      : scopedColumns[key]
                  return <React.Fragment key={cIdx}>{content}</React.Fragment>
                }
                if (item[key] !== undefined) {
                  return (
                    <CTableDataCell
                      {...getCellProps(col, item, key)}
                      style={getCellStyle(col, item, key)}
                      key={cIdx}
                    >
                      {item[key]}
                    </CTableDataCell>
                  )
                }
                return null
              })}
            </CTableRow>
            {scopedColumns && scopedColumns.details && (
              <React.Fragment key={`details${idx}`}>
                <CTableRow>
                  <CTableDataCell
                    colSpan={totalColumnsCount}
                    className="p-0"
                    style={{ borderBottomWidth: 0 }}
                    tabIndex={-1}
                  />
                </CTableRow>
                <CTableRow className="p-0">
                  <CTableDataCell colSpan={totalColumnsCount} className="p-0" style={{ border: 0 }}>
                    {typeof scopedColumns.details === 'function'
                      ? scopedColumns.details(item, idx + firstItemOnActivePageIndex)
                      : scopedColumns.details}
                  </CTableDataCell>
                </CTableRow>
              </React.Fragment>
            )}
          </React.Fragment>
        ))
      ) : (
        <CTableRow>
          <CTableDataCell colSpan={totalColumnsCount}>{noItemsLabel}</CTableDataCell>
        </CTableRow>
      )}
    </CTableBody>
  )
}


CSmartTableBody.displayName = 'CSmartTableBody'

export default CSmartTableBody
