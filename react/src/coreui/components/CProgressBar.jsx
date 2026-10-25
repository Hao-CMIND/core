import React, { useContext } from 'react'
import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'
import { colorPropType, roundedPropType } from '../utils/props.js'
import { CProgressContext } from './CProgress.jsx'

/**
 * CProgressBar component.
 * Source: vanilla/react_dist/components/CProgress.amGenii2.js
 */
export const CProgressBar = ({
  animated,
  children,
  className,
  color,
  ref,
  value = 0,
  variant,
  ...rest
}) => {
  const { stacked } = useContext(CProgressContext)

  return (
    <div
      ref={ref}
      className={classNames(
        'progress-bar',
        {
          [`bg-${color}`]: color,
          [`progress-bar-${variant}`]: variant,
          'progress-bar-animated': animated,
        },
        className
      )}
      {...(!stacked && { style: { width: `${value}%` } })}
      {...rest}
    >
      {children}
    </div>
  )
}

CProgressBar.propTypes = {
  animated: PropTypes.bool,
  children: PropTypes.node,
  className: PropTypes.string,
  color: PropTypes.oneOfType([colorPropType, roundedPropType]),
  value: PropTypes.number,
  variant: PropTypes.oneOf(['striped']),
}

CProgressBar.displayName = 'CProgressBar'
