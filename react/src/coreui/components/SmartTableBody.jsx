import { Fragment, useMemo } from 'react'
import PropTypes from 'prop-types'
import { CFormCheck } from './FormCheck.jsx'
import { CTableBody } from './TableBody.jsx'
import { CTableDataCell } from './TableDataCell.jsx'
import { CTableRow } from './TableRow.jsx'
import { flattenColumns, getColumnKey } from './SmartTableHead.jsx'

export const ignoredProps = ['_cellProps', '_props', '_selectable', '_selected']

export const isItemInArray = (items, item, ignored = []) =>
  items.some((target) => {
    let match = true
    for (const key in target) {
      if (!ignored.includes(key) && item[key] !== target[key]) {
        match = false
        break
      }
    }
    return match
  })

const getColumnNameFromTarget = (target, columnNames, selectable) => {
  const td = target.closest('td')
  if (!td) return ''
  const tr = td.closest('tr')
  if (!tr) return ''
  let index = Array.from(tr.children).indexOf(td)
  if (selectable) --index
  return columnNames[index] || ''
}

const getCellProps = (col, item, key) => ({
  ...(typeof col === 'object' && col._colProps),
  ...item._cellProps?.all,
  ...item._cellProps?.[key],
})

const getCellStyle = (col, item, key) => ({
  ...(typeof col === 'object' && col._colStyle),
  ...item._cellStyle?.all,
  ...item._cellStyle?.[key],
})

/**
 * CSmartTableBody component.
 * Source: vanilla/react_dist/components/CSmartTable.DiwgrJmU.js
 */
export const CSmartTableBody = ({
  clickableRows,
  columnNames,
  columns,
  currentItems,
  firstItemOnActivePageIndex,
  noItemsLabel,
  onRowChecked,
  onRowClick,
  scopedColumns,
  selectable,
  selected,
  ref,
  ...rest
}) => {
  const totalColumnsCount = selectable ? columns.length + 1 : columns.length
  const flatColumns = useMemo(() => flattenColumns(columns), [columns])

  return (
    <CTableBody
      {...(clickableRows && { style: { cursor: 'pointer' } })}
      {...rest}
      ref={ref}
    >
      {currentItems.length > 0 ? (
        currentItems.map((item, idx) => (
          <Fragment key={idx}>
            <CTableRow
              {...(item._props && { ...item._props })}
              {...(clickableRows && { tabIndex: 0 })}
              onClick={(e) =>
                onRowClick &&
                onRowClick(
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
                      if (onRowChecked) onRowChecked(cleanItem, e.target.checked)
                    }}
                  />
                </CTableDataCell>
              )}
              {flatColumns.map((col, cIdx) => {
                const key = getColumnKey(col)
                // dist 以 cloneElement 注入 key（Legacy API，禁用）；改以帶 key 的 Fragment 包裹，不影響 DOM
                return (
                  (scopedColumns && scopedColumns[key] && (
                    <Fragment key={cIdx}>
                      {scopedColumns[key](item, idx + firstItemOnActivePageIndex)}
                    </Fragment>
                  )) ||
                  (item[key] !== undefined && (
                    <CTableDataCell
                      {...getCellProps(col, item, key)}
                      style={getCellStyle(col, item, key)}
                      key={cIdx}
                    >
                      {item[key]}
                    </CTableDataCell>
                  ))
                )
              })}
            </CTableRow>
            {scopedColumns && scopedColumns.details && (
              <>
                <CTableRow>
                  <CTableDataCell
                    colSpan={totalColumnsCount}
                    className="p-0"
                    style={{ borderBottomWidth: 0 }}
                    tabIndex={-1}
                  />
                </CTableRow>
                <CTableRow className="p-0" key={`details${idx}`}>
                  <CTableDataCell
                    colSpan={totalColumnsCount}
                    className="p-0"
                    style={{ border: 0 }}
                  >
                    {scopedColumns.details(item, idx + firstItemOnActivePageIndex)}
                  </CTableDataCell>
                </CTableRow>
              </>
            )}
          </Fragment>
        ))
      ) : (
        <CTableRow>
          <CTableDataCell colSpan={totalColumnsCount}>{noItemsLabel}</CTableDataCell>
        </CTableRow>
      )}
    </CTableBody>
  )
}

CSmartTableBody.propTypes = {
  clickableRows: PropTypes.bool,
  columns: PropTypes.array.isRequired,
  currentItems: PropTypes.array.isRequired,
  firstItemOnActivePageIndex: PropTypes.number.isRequired,
  noItemsLabel: PropTypes.oneOfType([PropTypes.string, PropTypes.node]),
  onRowChecked: PropTypes.func,
  onRowClick: PropTypes.func,
  columnNames: PropTypes.array.isRequired,
  scopedColumns: PropTypes.object,
  selectable: PropTypes.bool,
  selected: PropTypes.array,
}

CSmartTableBody.displayName = 'CSmartTableBody'

export { CSmartTableBody as SmartTableBody }
export default CSmartTableBody
