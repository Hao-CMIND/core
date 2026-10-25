import React from 'react'
import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'
import { CProgressContext } from './CProgress.jsx'

/**
 * CProgressStacked component.
 */
export const CProgressStacked = ({
  children,
  className,
  ref,
  ...rest
}) => {
  return (
    <CProgressContext.Provider value={{ stacked: true }}>
      <div
        ref={ref}
        className={classNames('progress-stacked', className)}
        {...rest}
      >
        {children}
      </div>
    </CProgressContext.Provider>
  )
}

CProgressStacked.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
}

CProgressStacked.displayName = 'CProgressStacked'
