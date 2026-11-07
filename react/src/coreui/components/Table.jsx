import { Fragment, useMemo } from 'react'
import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'
import { colorPropType } from '../utils/props.js'
import { CTableHead } from './TableHead.jsx'
import { CTableHeaderCell } from './TableHeaderCell.jsx'
import { CTableBody } from './TableBody.jsx'
import { CTableDataCell } from './TableDataCell.jsx'
import { CTableRow } from './TableRow.jsx'
import { CTableFoot } from './TableFoot.jsx'
import { CTableCaption } from './TableCaption.jsx'

const CTableResponsiveWrapper = ({ children, responsive, ...rest }) =>
  responsive ? (
    <div
      className={
        typeof responsive === 'boolean'
          ? 'table-responsive'
          : `table-responsive-${responsive}`
      }
      {...rest}
    >
      {children}
    </div>
  ) : (
    <Fragment>{children}</Fragment>
  )

CTableResponsiveWrapper.propTypes = {
  children: PropTypes.node,
  responsive: PropTypes.oneOfType([
    PropTypes.bool,
    PropTypes.oneOf(['sm', 'md', 'lg', 'xl', 'xxl']),
  ]),
}

CTableResponsiveWrapper.displayName = 'CTableResponsiveWrapper'

const formatHeaderLabel = (text) =>
  text
    .replaceAll(/[-_.]/g, ' ')
    .replaceAll(/ +/g, ' ')
    .replaceAll(/([a-z0-9])([A-Z])/g, '$1 $2')
    .split(' ')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')

const getHeaderLabel = (col) =>
  typeof col === 'object' ? col.label ?? formatHeaderLabel(col.key) : formatHeaderLabel(col)

const extractKeys = (items) =>
  Object.keys(items[0] || {}).filter((k) => k.charAt(0) !== '_')

const resolveColumnKeys = (columns, items) =>
  columns
    ? columns.map((col) => (typeof col === 'object' ? col.key : col))
    : items && extractKeys(items)

/**
 * CTable component.
 * Source: vanilla/react_dist/components/CTable.UUjUxz3b.js
 */
export const CTable = ({
  align,
  borderColor,
  bordered,
  borderless,
  caption,
  captionTop,
  children,
  className,
  color,
  columns,
  footer,
  hover,
  items,
  responsive,
  small,
  striped,
  stripedColumns,
  tableFootProps,
  tableHeadProps,
  ref,
  ...rest
}) => {
  const columnKeys = useMemo(
    () => resolveColumnKeys(columns, items),
    [columns, items]
  )

  return (
    <CTableResponsiveWrapper responsive={responsive}>
      <table
        className={classNames(
          'table',
          {
            [`align-${align}`]: align,
            [`border-${borderColor}`]: borderColor,
            'caption-top': captionTop || caption === 'top',
            'table-bordered': bordered,
            'table-borderless': borderless,
            [`table-${color}`]: color,
            'table-hover': hover,
            'table-sm': small,
            'table-striped': striped,
            'table-striped-columns': stripedColumns,
          },
          className
        )}
        ref={ref}
        {...rest}
      >
        {((caption && caption !== 'top') || captionTop) && (
          <CTableCaption>{caption || captionTop}</CTableCaption>
        )}
        {columns && (
          <CTableHead {...tableHeadProps}>
            <CTableRow>
              {columns.map((col, index) => (
                <CTableHeaderCell
                  {...(col._props && { ...col._props })}
                  {...(col._style && { style: { ...col._style } })}
                  key={index}
                >
                  {getHeaderLabel(col)}
                </CTableHeaderCell>
              ))}
            </CTableRow>
          </CTableHead>
        )}
        {items && (
          <CTableBody>
            {items.map((item, itemIndex) => (
              <CTableRow {...(item._props && { ...item._props })} key={itemIndex}>
                {columnKeys &&
                  columnKeys.map((key, keyIndex) =>
                    item[key] === undefined ? null : (
                      <CTableDataCell
                        {...(item._cellProps && {
                          ...(item._cellProps.all && { ...item._cellProps.all }),
                          ...(item._cellProps[key] && { ...item._cellProps[key] }),
                        })}
                        key={keyIndex}
                      >
                        {item[key]}
                      </CTableDataCell>
                    )
                  )}
              </CTableRow>
            ))}
          </CTableBody>
        )}
        {children}
        {footer && (
          <CTableFoot {...tableFootProps}>
            <CTableRow>
              {footer.map((footItem, index) => (
                <CTableDataCell
                  {...(typeof footItem === 'object' &&
                    footItem._props && { ...footItem._props })}
                  key={index}
                >
                  {typeof footItem === 'object' ? footItem.label : footItem}
                </CTableDataCell>
              ))}
            </CTableRow>
          </CTableFoot>
        )}
      </table>
    </CTableResponsiveWrapper>
  )
}

CTable.propTypes = {
  align: PropTypes.oneOf(['bottom', 'middle', 'top']),
  borderColor: PropTypes.string,
  bordered: PropTypes.bool,
  borderless: PropTypes.bool,
  caption: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.oneOf(['top']),
  ]),
  captionTop: PropTypes.string,
  children: PropTypes.node,
  className: PropTypes.string,
  color: colorPropType,
  columns: PropTypes.array,
  footer: PropTypes.array,
  hover: PropTypes.bool,
  items: PropTypes.array,
  responsive: PropTypes.oneOfType([
    PropTypes.bool,
    PropTypes.oneOf(['sm', 'md', 'lg', 'xl', 'xxl']),
  ]),
  small: PropTypes.bool,
  striped: PropTypes.bool,
  stripedColumns: PropTypes.bool,
  tableFootProps: PropTypes.shape({ ...CTableFoot.propTypes }),
  tableHeadProps: PropTypes.shape({ ...CTableHead.propTypes }),
}

CTable.displayName = 'CTable'

export {
  CTableHead,
  CTableHeaderCell,
  CTableBody,
  CTableDataCell,
  CTableRow,
  CTableFoot,
  CTableCaption,
}

export { CTable as Table }
export default CTable
