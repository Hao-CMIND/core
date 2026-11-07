import React from 'react'
import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'
import { colorPropType } from '../utils/props.js'

/**
 * CoreUI React Spinner Component (React 19 ref-as-prop).
 * Source: vanilla/react_dist/components/CSpinner.DwUkKZ_P.js
 */
export const CSpinner = ({
  as: Component = 'div',
  className,
  color,
  ref,
  size,
  variant = 'border',
  visuallyHiddenLabel = 'Loading...',
  ...rest
}) => {
  return (
    <Component
      className={classNames(
        `spinner-${variant}`,
        {
          [`spinner-${variant}-${size}`]: size,
          [`text-${color}`]: color,
        },
        className,
      )}
      role="status"
      {...rest}
      ref={ref}
    >
      <span className="visually-hidden">{visuallyHiddenLabel}</span>
    </Component>
  )
}

CSpinner.propTypes = {
  as: PropTypes.string,
  className: PropTypes.string,
  color: colorPropType,
  size: PropTypes.oneOf(['sm']),
  variant: PropTypes.oneOf(['border', 'grow']),
  visuallyHiddenLabel: PropTypes.string,
}

CSpinner.displayName = 'CSpinner'

export { CSpinner as Spinner }
export default CSpinner
